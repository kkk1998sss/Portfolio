from typing import Literal

from pydantic import BaseModel, Field


class RunRequest(BaseModel):
    job_description: str = Field(min_length=20, max_length=50_000)


class ExtractedJob(BaseModel):
    title: str | None = None
    company: str | None = None
    skills: list[str] = Field(default_factory=list)
    responsibilities: list[str] = Field(default_factory=list)


class ErrorResponse(BaseModel):
    code: str
    message: str


class StreamEvent(BaseModel):
    event: Literal["step", "token", "done", "error"]
    data: dict[str, str]
