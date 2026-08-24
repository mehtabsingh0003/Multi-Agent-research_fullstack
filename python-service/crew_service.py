import os
from dotenv import load_dotenv

from crewai import Agent, Task, Crew, Process, LLM
from crewai_tools import SerperDevTool

# Temporary workaround for CrewAI + Mistral cache_breakpoint issue
import crewai.llms.cache as crewai_cache
crewai_cache.mark_cache_breakpoint = lambda message: message

load_dotenv()

mistral_llm = LLM(
    model="mistral/mistral-large-latest",
    api_key=os.getenv("MISTRAL_API_KEY"),
)

search_tool = SerperDevTool()


def build_crew(topic: str) -> Crew:
    researcher = Agent(
        role="Senior Market Researcher",
        goal=f"Find accurate, up-to-date information about {topic}",
        backstory=(
            "You are an experienced analyst who is meticulous about sourcing "
            "facts and always double-checks data before reporting it."
        ),
        tools=[search_tool],
        llm=mistral_llm,
        verbose=True,
        allow_delegation=False,
    )

    writer = Agent(
        role="Technical Content Writer",
        goal="Turn research findings into a clear, engaging article",
        backstory=(
            "You are a skilled writer who explains complex topics simply, "
            "without losing technical accuracy."
        ),
        llm=mistral_llm,
        verbose=True,
        allow_delegation=False,
    )

    editor = Agent(
        role="Managing Editor",
        goal="Ensure the final article is polished, accurate, and well-structured",
        backstory="You have 15 years of experience editing technology publications.",
        llm=mistral_llm,
        verbose=True,
        allow_delegation=False,
    )

    research_task = Task(
        description=f"Research the latest trends in {topic}. Gather 5 key facts.",
        expected_output=f"A bullet list of 5 well-sourced facts about {topic}.",
        agent=researcher,
    )

    writing_task = Task(
        description=f"Using the research, write a 400-word article about {topic}.",
        expected_output="A well-structured 400-word article.",
        agent=writer,
        context=[research_task],
    )

    editing_task = Task(
        description="Proofread and polish the article for clarity, accuracy, grammar, and professional tone.",
        expected_output="A final, publish-ready article.",
        agent=editor,
        context=[writing_task],
    )

    return Crew(
        agents=[researcher, writer, editor],
        tasks=[research_task, writing_task, editing_task],
        process=Process.sequential,
        verbose=True,
    )


def run_research(topic: str) -> str:
    """Kicks off the crew synchronously and returns the final article text."""
    crew = build_crew(topic)
    result = crew.kickoff(inputs={"topic": topic})
    return str(result)
