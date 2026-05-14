import type { CaseStudy } from "@/data/types";

export const caseStudies: CaseStudy[] = [
  {
    slug: "planera",
    title: "Planera",
    tagline: "Inspectable Analytics Copilot",
    summary:
      "I built Planera as an analytics workspace where planning, SQL generation, validation, and execution stay visible enough for a human to trust the answer.",
    year: 2026,
    githubUrl: "https://github.com/Ay2012/planera",
    metrics: [
      { label: "Trust Surface", value: "Traceable query path" },
      { label: "Risk Control", value: "Validation before answer" }
    ],
    tech: ["NL-to-SQL", "Validation Pipelines", "LLM Orchestration", "Execution Tracing"],
    featured: true,
    sections: [
      {
        title: "The Problem Worth Solving",
        kind: "prose",
        paragraphs: [
          "Analytics teams live between two bad options: either someone writes every query by hand and the workflow stays slow, or an AI tool hides the work behind a polished answer and forces users to trust a black box.",
          "What I wanted to solve was not just query generation. I wanted a system that could shorten time-to-insight without removing the operator's ability to inspect what happened, understand where the answer came from, and step in when the model was wrong."
        ]
      },
      {
        title: "Why a Simpler Version Breaks",
        kind: "prose",
        paragraphs: [
          "A basic NL-to-SQL demo looks convincing right up until the schema gets messy, the business logic has exceptions, or the user asks a question that requires changing grain, joining the right tables, and preserving the correct filters. At that point, plausible SQL is not the same thing as correct SQL.",
          "In production, users need more than an answer box. They need validation signals, recovery paths, and enough visibility to tell whether a failure came from the prompt, the schema, or the model's assumptions. Without that, a single hallucination is enough to make the whole surface feel unsafe."
        ]
      },
      {
        title: "How I Framed the System",
        kind: "prose",
        paragraphs: [
          "I did not frame Planera as a chatbot. I framed it as an inspectable analytics workspace where every query is a controlled system interaction with visible state transitions.",
          "That changed the design philosophy. Instead of trying to expose private model reasoning, I focused on exposing the operational trail: what the system believed the question was, how it planned the work, what SQL it produced, what validations passed or failed, and how the final answer was synthesized."
        ]
      },
      {
        title: "Core Architecture",
        kind: "cards",
        items: [
          {
            title: "Planner",
            description:
              "Translates the user question into a structured intent, identifies the tables and metrics involved, and turns an open-ended request into a constrained execution plan."
          },
          {
            title: "SQL Generation Engine",
            description:
              "Produces candidate SQL from the planner output, keeping the generation step tied to explicit schema context instead of free-form guessing."
          },
          {
            title: "Validation Layer",
            description:
              "Checks syntax, schema compatibility, and result-shape expectations before the answer is allowed to inherit model confidence it has not earned."
          },
          {
            title: "Execution Engine",
            description:
              "Runs validated queries, captures failures with enough context to debug them, and keeps query execution separate from narrative synthesis."
          },
          {
            title: "Synthesis",
            description:
              "Turns validated outputs into a readable response while preserving the trace between the user's question, the query, and the result."
          },
          {
            title: "Persistence",
            description:
              "Stores the query thread, execution trace, and validation results so the workflow remains inspectable across retries, reviews, and follow-up analysis."
          }
        ]
      },
      {
        title: "Critical Flow",
        kind: "steps",
        items: [
          {
            title: "Data upload",
            description:
              "The user connects or uploads structured data, and the system builds enough schema awareness to ground future planning and SQL generation."
          },
          {
            title: "User query",
            description:
              "A natural-language question arrives with all the ambiguity that makes analytics hard in the first place: fuzzy intent, shorthand business language, and implicit constraints."
          },
          {
            title: "System planning",
            description:
              "Planera turns that request into a scoped task, identifies the likely tables and metrics, and prepares the query-generation step with explicit structure."
          },
          {
            title: "SQL execution",
            description:
              "The generated SQL is executed only after it passes the relevant checks, so the system does not confuse confident prose with a valid analytic result."
          },
          {
            title: "Validation",
            description:
              "Execution results are inspected for mismatches, empty outputs, and other signals that the query technically ran but semantically missed the user's intent."
          },
          {
            title: "Traced response",
            description:
              "The final answer returns with the supporting trail intact, so the user can inspect the generated SQL, review validation signals, and recover quickly if the system drifted."
          }
        ]
      },
      {
        title: "The Decisions That Shaped the Build",
        kind: "cards",
        items: [
          {
            title: "Make planning visible",
            description:
              "I treated the system plan as a first-class artifact because hidden intent resolution is where trust usually starts to erode."
          },
          {
            title: "Validate before summarizing",
            description:
              "I separated answer generation from answer permission. The model can propose SQL, but it does not get to narrate success until the data path has earned it."
          },
          {
            title: "Persist the full interaction trail",
            description:
              "Storing query attempts, validation outcomes, and execution traces makes recovery and iteration much faster than forcing users to restart from scratch."
          },
          {
            title: "Optimize for operator recovery",
            description:
              "When the system fails, the user should be one step away from understanding why, not three layers away behind hidden orchestration."
          }
        ]
      },
      {
        title: "Failure Modes and Tradeoffs",
        kind: "cards",
        items: [
          {
            title: "Hallucinated SQL can still look credible",
            description:
              "The hardest failures are not syntax errors. They are plausible queries that run cleanly and return the wrong business answer with enough confidence to mislead the user."
          },
          {
            title: "Schema mismatches break otherwise good plans",
            description:
              "Even strong intent modeling falls apart when table names, metric definitions, or join assumptions drift away from what the generator thinks is true."
          },
          {
            title: "Hidden reasoning creates trust debt",
            description:
              "If the user cannot inspect the operational path, the system turns every surprise into a credibility problem. That is why I exposed artifacts instead of asking for blind trust."
          },
          {
            title: "Validation adds friction, but it is worth it",
            description:
              "Every validation layer introduces latency and implementation overhead, but removing those checks would save milliseconds at the cost of long-term trust."
          }
        ]
      },
      {
        title: "What Changed",
        kind: "prose",
        paragraphs: [
          "The biggest shift was not that the system answered faster. It was that the interaction became safer to trust. Users could see the generated SQL, inspect validation signals, and understand the boundary between model assistance and verified execution.",
          "That changes adoption dynamics. Instead of treating analytics AI like a novelty, Planera makes it easier to use the system as a controlled workspace where visibility, recovery, and confidence are built into the product."
        ]
      },
      {
        title: "What I'd Improve Next",
        kind: "cards",
        items: [
          {
            title: "Schema-aware memory",
            description:
              "I would push more durable understanding of business definitions, common joins, and prior query patterns into the planning layer so the system gets better at repeat analysis."
          },
          {
            title: "Stronger repair loops",
            description:
              "The next step is better guided recovery when validation fails, especially around automated query repair and clearer explanations of what changed between attempts."
          },
          {
            title: "Deeper evaluation coverage",
            description:
              "I would expand the evaluation harness to stress ambiguous prompts, schema drift, and edge-case metric definitions so trust does not depend on only the happy path."
          }
        ]
      }
    ]
  },
  {
    slug: "contour",
    title: "Contour",
    tagline: "Sprint Planning Copilot",
    summary:
      "I built Contour as a planning copilot that turns vague sprint goals into scoped work, priority signals, and assignment recommendations grounded in how a team actually operates.",
    year: 2026,
    githubUrl: "https://github.com/saranshkr/contour",
    metrics: [
      { label: "Planning Output", value: "Goal-to-work conversion" },
      { label: "Assignment Logic", value: "Skill and capacity aware" }
    ],
    tech: ["Planning Systems", "Task Decomposition", "Prioritization", "Assignment Logic"],
    featured: true,
    sections: [
      {
        title: "The Problem Worth Solving",
        kind: "prose",
        paragraphs: [
          "Sprint planning sounds simple until a team actually tries to translate high-level goals into concrete work. That process is usually manual, fuzzy, and heavily dependent on whoever happens to be best at turning ambiguity into a usable plan.",
          "The business problem is consistency. Teams need a way to break down goals into scoped tasks and ownership suggestions without rebuilding the planning logic from scratch every sprint."
        ]
      },
      {
        title: "Why a Simpler Version Breaks",
        kind: "prose",
        paragraphs: [
          "A generic task generator can produce a long list of plausible work items, but that is not the same thing as a plan. Real planning depends on the shape of the team, current workload, expected dependencies, and the difference between a backlog item and something that is actually sprint-ready.",
          "If the system ignores those constraints, it creates polished output that still fails operationally. Tasks come out at the wrong level of granularity, ownership recommendations feel arbitrary, and the team stops trusting the suggestions."
        ]
      },
      {
        title: "How I Framed the System",
        kind: "prose",
        paragraphs: [
          "I framed Contour as a planning copilot, not an autonomous planner. Its job is to convert intent into structure and make allocation logic explicit enough that a team can review, adjust, and adopt it.",
          "That meant the core product was not text generation. The core product was structured allocation logic: decompose the goal, prioritize the work, match it against real team context, and return a plan that looks like something an engineering lead would actually refine."
        ]
      },
      {
        title: "Core Architecture",
        kind: "cards",
        items: [
          {
            title: "Input Parsing",
            description:
              "Normalizes sprint goals, backlog context, and planning constraints so the system is working from structured intent rather than raw prose alone."
          },
          {
            title: "Decomposition Engine",
            description:
              "Breaks high-level goals into actionable work items while preserving scope boundaries, sequencing, and the difference between discovery work and execution work."
          },
          {
            title: "Prioritization Module",
            description:
              "Assigns ordering and urgency so the plan reflects what matters most instead of returning a flat list with no operational hierarchy."
          },
          {
            title: "Skill-Matching Logic",
            description:
              "Maps scoped tasks to team capability, current workload, and fit so assignment suggestions feel grounded in how the team actually works."
          },
          {
            title: "Backlog Integration",
            description:
              "Pushes the structured output into a backlog-ready shape so the system closes the gap between planning insight and execution setup."
          }
        ]
      },
      {
        title: "Critical Flow",
        kind: "steps",
        items: [
          {
            title: "Sprint goals enter the system",
            description:
              "The planning flow starts with high-level outcomes, not fully formed tickets, because that is where most real sprint ambiguity lives."
          },
          {
            title: "Team context grounds the plan",
            description:
              "Contour folds in skill coverage, current workload, and practical constraints so decomposition does not happen in a vacuum."
          },
          {
            title: "A decomposed task list is generated",
            description:
              "The system converts the goal into scoped work items with clearer boundaries, dependencies, and priority signals."
          },
          {
            title: "Scoped assignments are proposed",
            description:
              "Assignment logic recommends ownership based on fit and capacity, producing a draft sprint plan that a lead can review instead of rewrite."
          }
        ]
      },
      {
        title: "The Decisions That Shaped the Build",
        kind: "cards",
        items: [
          {
            title: "Separate decomposition from assignment",
            description:
              "I kept those concerns distinct so the system could first decide what the work is before it decides who should own it."
          },
          {
            title: "Keep constraints explicit",
            description:
              "Skill fit, capacity, and planning quality are not optional details. They are the difference between an impressive demo and a usable planner."
          },
          {
            title: "Return recommendations, not commands",
            description:
              "The system is strongest when it helps a team reason faster, not when it pretends assignment logic should replace human judgment."
          },
          {
            title: "Produce backlog-shaped output",
            description:
              "I wanted the result to be easy to operationalize, so the output needed to look like work that could move directly into team workflows."
          }
        ]
      },
      {
        title: "Failure Modes and Tradeoffs",
        kind: "cards",
        items: [
          {
            title: "Decomposition granularity is easy to get wrong",
            description:
              "If the tasks are too coarse, the plan stays fuzzy. If they are too fine, the output becomes noisy and harder to execute than the original goal."
          },
          {
            title: "Workload estimation is inherently imperfect",
            description:
              "Even with strong team context, capacity is a moving target. Planning logic can narrow uncertainty, but it cannot remove it."
          },
          {
            title: "Automated assignments can lose trust quickly",
            description:
              "The moment ownership suggestions feel detached from team reality, the model stops being a copilot and starts feeling like an unhelpful scheduler."
          },
          {
            title: "Constraint quality determines output quality",
            description:
              "If the team context is stale or incomplete, the system can still produce coherent plans that are wrong in the exact ways that matter most."
          }
        ]
      },
      {
        title: "What Changed",
        kind: "prose",
        paragraphs: [
          "Contour makes sprint planning feel less like a blank page and more like a structured editing task. Teams start with a decomposed draft, clearer priorities, and assignment suggestions that already account for who can realistically take what on.",
          "The practical outcome is better planning structure with less breakdown overhead. Instead of spending most of the session turning goals into work, the team can spend more of it refining tradeoffs and committing to execution."
        ]
      },
      {
        title: "What I'd Improve Next",
        kind: "cards",
        items: [
          {
            title: "Historical effort calibration",
            description:
              "I would connect the planner to prior sprint outcomes so workload estimation gets grounded in how the team actually delivered, not just how the work was described."
          },
          {
            title: "Scenario comparison",
            description:
              "The next version should let teams compare multiple planning strategies, such as speed-first versus risk-first, before they lock in a sprint shape."
          },
          {
            title: "Closed-loop feedback",
            description:
              "I want the system to learn from post-sprint adjustments, scope creep, and reassignment patterns so the planner improves from real team behavior over time."
          }
        ]
      }
    ]
  },
  {
    slug: "efficient-diffusion",
    title: "Prompt-Adaptive Diffusion Inference Optimizer",
    cardTitle: "Prompt-Adaptive Diffusion Optimizer",
    tagline: "Model-Agnostic Adaptive Inference",
    summary:
      "I built a model-agnostic adaptive inference framework that cuts Stable Diffusion v1.5 latency without training or fine-tuning. It combines local LLM prompt complexity estimation with latent-convergence early stopping, reducing average runtime from 70.84s to 39.17s while preserving CLIP alignment.",
    year: 2026,
    githubUrl: "https://github.com/Ay2012/adaptive-diffusion-inference",
    metrics: [
      { label: "Latency Reduction", value: "70.84s -> 39.17s" },
      { label: "CLIP Alignment", value: "0.6556 adaptive vs 0.6565 baseline" }
    ],
    tech: ["Python", "PyTorch", "Hugging Face Diffusers", "Ollama", "CLIP", "Streamlit"],
    featured: true,
    sections: [
      {
        title: "The Problem Worth Solving",
        kind: "prose",
        paragraphs: [
          "Text-to-image systems are often bounded less by model quality than by runtime. Stable Diffusion v1.5 can produce strong outputs, but long denoising schedules push latency high enough to become a product constraint.",
          "The challenge was to remove redundant inference work without retraining, fine-tuning, or locking the solution to a single model internals hack. The system had to stay practical, inspectable, and quality-aware at runtime."
        ]
      },
      {
        title: "How I Framed the System",
        kind: "prose",
        paragraphs: [
          "I treated the problem as adaptive inference rather than static step pruning. Instead of assigning one denoising budget to every prompt, the framework estimates prompt complexity locally and allocates steps where the request is likely to need them.",
          "That scheduling layer is paired with latent-convergence early stopping so the pipeline can terminate once additional denoising stops producing meaningful change. The result is a model-agnostic control loop that reduces latency without training or fine-tuning."
        ]
      },
      {
        title: "Core Architecture",
        kind: "cards",
        items: [
          {
            title: "Prompt complexity estimation",
            description:
              "A local LLM scores prompt complexity in real time so the scheduler can distinguish simple generations from prompts that need a larger denoising budget."
          },
          {
            title: "Adaptive denoising allocation",
            description:
              "The runtime controller maps prompt complexity to an inference schedule instead of applying one fixed step count to every request."
          },
          {
            title: "Latent-convergence stopping",
            description:
              "A convergence check monitors latent updates during sampling and exits early once additional steps stop producing meaningful progress."
          },
          {
            title: "Benchmarking harness",
            description:
              "The evaluation loop compares adaptive runs against a fixed SD v1.5 baseline using runtime and CLIP alignment so latency claims stay tied to output quality."
          },
          {
            title: "Streamlit comparison UI",
            description:
              "An interactive interface exposes baseline and adaptive outputs side by side for fast inspection, prompt testing, and operator-facing demos."
          }
        ]
      },
      {
        title: "Key Results",
        kind: "cards",
        items: [
          {
            title: "44% lower latency",
            description:
              "Across the benchmark set, the adaptive pipeline reduced average generation time from 70.84 seconds to 39.17 seconds."
          },
          {
            title: "Alignment stayed effectively flat",
            description:
              "CLIP alignment remained near-identical at 0.6556 for the adaptive pipeline versus 0.6565 for the fixed baseline."
          },
          {
            title: "No retraining path required",
            description:
              "The latency gains came from runtime control alone, which keeps the framework easy to port and cheaper to evaluate than training-heavy alternatives."
          },
          {
            title: "Operator-friendly testing surface",
            description:
              "The Streamlit app made it easy to compare prompts, inspect outputs, and validate whether the scheduler was pruning compute in the right places."
          }
        ]
      },
      {
        title: "Limits and Next Steps",
        kind: "cards",
        items: [
          {
            title: "Broaden model coverage",
            description:
              "The framework is model-agnostic by design, but the current validation is centered on Stable Diffusion v1.5. The next step is benchmarking the controller on newer diffusion backbones."
          },
          {
            title: "Stress more prompt regimes",
            description:
              "I want broader coverage across composition-heavy, style-sensitive, and edge-case prompts to measure where adaptive scheduling remains conservative enough."
          },
          {
            title: "Tighten stopping heuristics",
            description:
              "There is room to refine the latent-convergence signal so the controller exits earlier on easy prompts without clipping detail on harder generations."
          }
        ]
      }
    ]
  }
];
