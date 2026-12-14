import json

from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_run_stream_emits_structured_demo_result() -> None:
    response = client.post(
        "/v1/runs",
        json={"job_description": "Build and operate Python APIs for a backend engineering team."},
    )

    assert response.status_code == 200
    assert response.headers["content-type"].startswith("text/event-stream")
    assert "event: step" in response.text
    assert '"status":"completed"' in response.text
    assert "event: done" in response.text

    token_lines = [line for line in response.text.splitlines() if line.startswith("data:")]
    token_payload = next(
        (json.loads(line.removeprefix("data:")) for line in token_lines
         if '"token"' in line),
        None,
    )
    assert token_payload is not None

    extracted = json.loads(token_payload["data"]["text"])
    assert extracted["title"]
    assert isinstance(extracted["responsibilities"], list)
