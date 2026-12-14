import json
from typing import Protocol

from app.agent.prompts import EXTRACT_V1
from app.db import StepRecorder
from app.models import ExtractedJob


class ModelClient(Protocol):
    def complete(self, prompt: str) -> str: ...


class ExtractionInput:
    def __init__(self, run_id: str, job_description: str) -> None:
        self.run_id = run_id
        self.job_description = job_description


class ExtractionOutput:
    def __init__(self, job: ExtractedJob) -> None:
        self.job = job


def extract_node(
    input_data: ExtractionInput,
    model: ModelClient,
    recorder: StepRecorder,
) -> ExtractionOutput:
    prompt = EXTRACT_V1.format(job_description=input_data.job_description)
    recorder.record_step(
        input_data.run_id,
        "extract",
        "started",
        {"job_description_length": len(input_data.job_description)},
    )

    try:
        raw = model.complete(prompt)
        parsed = json.loads(raw)
        job = ExtractedJob.model_validate(parsed)
    except (json.JSONDecodeError, ValueError, TypeError) as exc:
        recorder.record_step(
            input_data.run_id,
            "extract",
            "failed",
            {"job_description_length": len(input_data.job_description)},
            {"code": "invalid_model_output", "message": str(exc)},
        )
        raise

    recorder.record_step(
        input_data.run_id,
        "extract",
        "completed",
        {"job_description_length": len(input_data.job_description)},
        job.model_dump(),
    )
    return ExtractionOutput(job)
