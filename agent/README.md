# JobFit Agent

Python 3.12 FastAPI + LangGraph service for JobFit.

## Development

```powershell
& .\.venv\Scripts\python.exe -m pip install -e ".\agent[dev]"
& .\.venv\Scripts\python.exe -m uvicorn app.main:app --app-dir agent --reload
```

Set `DATABASE_URL` for Postgres persistence and `JOBFIT_CORS_ORIGINS` for allowed web origins.

Provider modes:

- `JOBFIT_PROVIDER=demo` uses deterministic local extraction and requires no API key.
- `JOBFIT_PROVIDER=openai` enables an OpenAI-compatible API.
- Set `JOBFIT_OPENAI_API_KEY` to the provider key server-side.
- Optionally set `JOBFIT_OPENAI_BASE_URL` (default `https://api.openai.com/v1`) and `JOBFIT_OPENAI_MODEL` (default `gpt-4o-mini`).

Never place the provider key in `REACT_APP_*` variables or browser code.
