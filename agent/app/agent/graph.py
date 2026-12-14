from collections.abc import AsyncIterator

from langgraph.graph import END, StateGraph

from app.agent.nodes import ExtractionInput, ModelClient, extract_node
from app.agent.state import JobFitState
from app.db import StepRecorder


def build_graph(model: ModelClient, recorder: StepRecorder):
    graph = StateGraph(JobFitState)

    def extract(state: JobFitState) -> JobFitState:
        output = extract_node(
            ExtractionInput(state["run_id"], state["job_description"]),
            model,
            recorder,
        )
        return {**state, "extracted_json": output.job.model_dump_json()}

    graph.add_node("extract", extract)
    graph.set_entry_point("extract")
    graph.add_edge("extract", END)
    return graph.compile()


async def stream_graph(graph: object, state: JobFitState) -> AsyncIterator[tuple[str, str]]:
    if not hasattr(graph, "astream"):
        raise TypeError("compiled graph does not support streaming")

    async for event in graph.astream(state, stream_mode="updates"):
        yield "step", str(event)
