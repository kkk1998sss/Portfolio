from typing import TypedDict


class JobFitState(TypedDict):
    run_id: str
    job_description: str
    extracted_json: str
