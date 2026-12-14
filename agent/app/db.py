import json
import uuid
from typing import Protocol

import psycopg


class StepRecorder(Protocol):
    def record_step(
        self,
        run_id: str,
        node_name: str,
        status: str,
        input_data: dict[str, object],
        output_data: dict[str, object] | None = None,
    ) -> None: ...


class PostgresRecorder:
    def __init__(self, database_url: str) -> None:
        self.database_url = database_url

    def record_step(
        self,
        run_id: str,
        node_name: str,
        status: str,
        input_data: dict[str, object],
        output_data: dict[str, object] | None = None,
    ) -> None:
        with psycopg.connect(self.database_url) as connection, connection.cursor() as cursor:
            cursor.execute(
                """
                    INSERT INTO runs (id, status)
                    VALUES (%s, %s)
                    ON CONFLICT (id) DO UPDATE SET status = EXCLUDED.status,
                                                  updated_at = NOW()
                """,
                (uuid.UUID(run_id), status),
            )
            cursor.execute(
                """
                    INSERT INTO run_steps
                        (run_id, node_name, status, input_json, output_json)
                    VALUES (%s, %s, %s, %s::jsonb, %s::jsonb)
                """,
                (
                    uuid.UUID(run_id),
                    node_name,
                    status,
                    json.dumps(input_data),
                    json.dumps(output_data) if output_data is not None else None,
                ),
            )


class InMemoryRecorder:
    def __init__(self) -> None:
        self.steps: list[dict[str, object]] = []

    def record_step(
        self,
        run_id: str,
        node_name: str,
        status: str,
        input_data: dict[str, object],
        output_data: dict[str, object] | None = None,
    ) -> None:
        self.steps.append(
            {
                "run_id": run_id,
                "node_name": node_name,
                "status": status,
                "input": input_data,
                "output": output_data,
            }
        )
