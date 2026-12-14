from app.agent.nodes import ExtractionInput, extract_node
from app.db import InMemoryRecorder


class MockModel:
    def complete(self, prompt: str) -> str:
        assert "<<<UNTRUSTED>>>" in prompt
        assert "<<<END>>>" in prompt
        return '{"title":"Backend Engineer","company":"Example","skills":["Python"],"responsibilities":["Build APIs"]}'


def test_extract_node_returns_typed_output_and_records_steps() -> None:
    recorder = InMemoryRecorder()

    output = extract_node(
        ExtractionInput(
            "11111111-1111-1111-1111-111111111111", "Python backend role with API work."
        ),
        MockModel(),
        recorder,
    )

    assert output.job.title == "Backend Engineer"
    assert output.job.skills == ["Python"]
    assert [step["status"] for step in recorder.steps] == ["started", "completed"]
