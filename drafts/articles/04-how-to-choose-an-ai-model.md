# How to Choose an AI Model in 2026

> Last verified: December 23, 2026. Model line-ups, prices, and plan limits change often; the exact verified values and official sources live in this draft's fact-audit register.

![Six-step flow for choosing an AI model from task classification to a small bake-off.](drafts/assets/images/content-growth/04-model-selection.svg)

Model names change every few months, benchmark leaderboards reshuffle weekly, and every provider claims the best model. The good news is that model selection is a repeatable process, not a matter of taste. Start from the task, define what "good enough" means, then filter candidates on capability, context, cost, latency, licence, and data policy.

This guide gives a practical selection process you can run in an afternoon, with the traps that cause teams to overpay or get locked in.

## Key Takeaways

- Classify the task before comparing model names or benchmark scores.
- Define "good enough" on 30–50 real examples and measure cost per acceptable answer.
- Filter candidates on context, cost shape, rate limits, licence, and data policy.
- Neither a subscription nor an API is inherently cheaper; compare them at your real monthly volume, including actual input and output tokens, retries, seat fees, overage, and engineering time.

## Table of Contents

- [Key Takeaways](#key-takeaways)
- [Step 1: Classify the task before looking at any model](#step-1-classify-the-task-before-looking-at-any-model)
- [Step 2: Define "good enough" with your own examples](#step-2-define-good-enough-with-your-own-examples)
- [Step 3: Compare the candidate set](#step-3-compare-the-candidate-set)
- [Step 4: Check the five constraints that eliminate candidates](#step-4-check-the-five-constraints-that-eliminate-candidates)
- [Step 5: Run a small bake-off](#step-5-run-a-small-bake-off)
- [Step 6: Plan for change](#step-6-plan-for-change)
- [A quick decision table](#a-quick-decision-table)
- [Scenario: Choosing a model for 600 product descriptions a month](#scenario-choosing-a-model-for-600-product-descriptions-a-month)
- [Frequently asked questions](#frequently-asked-questions)
- [Related Guides](#related-guides)

## Step 1: Classify the task before looking at any model

Write down what the model must do in one sentence, then tag it:

- **Drafting or summarizing** — quality and tone matter more than raw reasoning.
- **Extraction or classification** — schema adherence and consistency matter most; smaller, cheaper models often win.
- **Reasoning and planning** — multi-step problems, code, math; frontier models still lead.
- **Long-document analysis** — context window and cost per document dominate.
- **Tool use and agents** — reliability of function calling and instruction following under long contexts.
- **Multimodal** — image, audio, or video input/output requirements narrow the field quickly.

If a task can be split, split it. A cheap model that classifies and a stronger model that handles the hard 20% is usually cheaper and more reliable than one large model doing everything.

## Step 2: Define "good enough" with your own examples

Collect 30–50 real inputs with expected outputs; treat that count as a practical starting sample, not a statistical guarantee. Score candidates blind: correct, acceptable with edits, or wrong. A model that wins a public benchmark but fails on your data is not the right model.

Two practical rules:

1. **Measure cost per acceptable answer**, not cost per token. A cheap model that needs three retries can cost more than a strong model that succeeds once.
2. **Test failure modes**, not just averages. Look for refusals, format breaks, hallucinated citations, and drift on long inputs.

## Step 3: Compare the candidate set

The current market is organized around a few model families and access routes:

| Route | Examples | Typical trade-off |
| --- | --- | --- |
| Frontier API models | OpenAI, Anthropic, Google Gemini, xAI Grok | Highest capability, per-token cost, rate limits |
| Subscription assistants | ChatGPT, Claude, Gemini, Grok plans | Flat monthly fee, usage caps, consumer features |
| Open-weight models | Llama, Qwen, Mistral, DeepSeek families | Self-hosted, licence conditions, hardware cost |
| Specialized models | Small classifiers, embedding models, image models | Cheap and fast for one job |

Providers publish model overviews and pricing pages; check them on the day you decide, because line-ups and rates move. For example, Anthropic's [model overview](https://platform.claude.com/docs/en/about-claude/models/overview) lists its current model families and context limits; OpenAI's [API pricing page](https://platform.openai.com/docs/pricing) lists per-token rates and cached-input discounts; Google's [Gemini pricing page](https://ai.google.dev/gemini-api/docs/pricing) lists paid-tier rates and free-tier limits; Grok's [pricing page](https://grok.com/pricing) lists consumer plans and notes that third-party models may be billed separately.

## Step 4: Check the five constraints that eliminate candidates

**Context window.** Not just the maximum, but how quality holds up at length. A model that advertises a huge window may still lose accuracy in the middle of a long prompt. Match the window to the real document size plus conversation history, and remember that [cached prompt prefixes still occupy the window](https://platform.claude.com/docs/en/build-with-claude/context-windows).

**Cost shape.** Neither a subscription nor an API is inherently cheaper; the answer depends on your actual usage, seats, caps, and overage. Per-token pricing rewards short prompts and punishes retries and agent loops; batch discounts and prompt caching lower the bill for predictable workloads. Subscription plans have a fixed fee and usage caps, which can be cheaper when one person's usage fits inside the cap, but the effective cost rises when you add seats or hit limits. API keys have no seat fee but require you to build around them and to budget for retries. Compare them with your own numbers using the method below.

**Rate limits.** Throughput limits are published per tier. A model that is perfect on quality but throttles at your peak volume is not usable without a queue or a fallback. Check requests per minute, tokens per minute, and concurrency.

**Licence and terms.** Open weights are not automatically open source. Apache 2.0 and MIT are permissive; community licences add user thresholds, naming rules, and use restrictions. Hosted APIs have usage policies that can restrict certain applications.

**Data policy.** Who can see the prompts, how long they are retained, whether they are used for training, and where they are processed. For regulated data, this is often the deciding constraint, and it is the one most likely to be misread from a marketing page.

### Comparing subscription and API cost with your own usage

Do not rely on a blanket rule that subscriptions are for individuals and APIs are for scale. Calculate both with your own numbers:

1. Estimate monthly completed tasks, **actual input and output tokens per task** (from provider logs, not from the length of the prompt you typed), and the average number of **attempts per accepted output**, including retries, regenerations, and failed calls.
2. **Subscription total** = seats × monthly plan fee + expected overage or extra-usage charges + add-ons + review and operations time. Include seats for occasional reviewers and admins, not just daily users.
3. **API total** = (actual input tokens × input rate + actual output tokens × output rate) × attempts × monthly tasks + tool-call or retry overhead + engineering and operations time. API pricing has no seat fee, but you pay for the integration, monitoring, and prompt/evaluation maintenance.
4. Add one-off costs such as migration, security review, and training, then amortize them over the expected contract period.
5. Divide each total by the number of **accepted** answers per month — not raw requests. Failed attempts and outputs that need rework still cost money.
6. Re-run the arithmetic at low, expected, and peak volume. A plan that is cheaper at low volume can lose at peak; an API that is cheaper at high volume can lose when engineering time is included.

Use current official pricing pages and your own usage logs; do not assume either model is universally cheaper. [OpenAI API pricing](https://platform.openai.com/docs/pricing) · [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing) · [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing) · [Grok pricing](https://grok.com/pricing)

## Step 5: Run a small bake-off

Pick two or three candidates, not ten. Run the same evaluation set through each, with the same prompts, temperature, and tool definitions. Record:

- pass rate on your 30–50 cases
- median and p95 latency
- cost per acceptable answer
- failure types (refusal, format, hallucination, truncation)
- operational friction (rate limits, SDK quality, regional availability)

Choose the cheapest model that clears your quality bar with margin. Keep the runner-up configured as a fallback.

## Step 6: Plan for change

Model line-ups are not stable. OpenAI's [Deprecations page](https://developers.openai.com/api/docs/deprecations) is a reminder that even popular endpoints and hosted tools get retired on published schedules; OpenAI's self-serve fine-tuning API and dashboard shut down on December 15, 2026, and the hosted Evals API and Agent Builder retired on November 30, 2026.

Design for replacement:

- Keep prompts, evaluation cases, and tool schemas in your own repository.
- Put a provider abstraction behind your application so switching is a configuration change.
- Re-run your evaluation set whenever a model version changes.
- Track cost and latency per model per route so you can move traffic deliberately.

## A quick decision table

| If your priority is… | Start with… |
| --- | --- |
| Best reasoning and coding | A frontier API model, benchmarked on your tasks |
| Lowest cost at high volume | A smaller or open-weight model plus routing |
| Data never leaving your infrastructure | A local open-weight model |
| Predictable capped spend for one person with steady volume inside a plan's cap | A subscription assistant plan, checked against API cost at your volume |
| Strict output format | A model with structured-output support, plus validation |
| Long documents | A large-context model, tested for middle-of-prompt recall |

## Scenario: Choosing a model for 600 product descriptions a month

A two-person startup drafts 600 product descriptions a month. It calculates subscription seats plus expected overage against API token cost at that volume, then runs a 40-example bake-off before choosing a cheaper model with a stronger fallback.

## Frequently asked questions

### Should I choose the most capable model available?

Usually not by default. Choose the cheapest model that clears your quality bar on your own evaluation set with some margin, and keep a stronger model as a fallback. Capability you do not need is cost and latency you pay on every request.

### Is a subscription plan or an API cheaper?

Neither is universally cheaper. Calculate both with your own monthly volume and logs. Subscription total = seats × plan fee + expected overage + add-ons + operations time. API total = (actual input tokens × input rate + actual output tokens × output rate) × average attempts × monthly tasks + engineering and operations time; include retries and regenerations. Divide each by accepted answers per month and re-run at low, expected, and peak volume using current official pricing pages.

### How often should I re-evaluate a model choice?

Whenever a model version changes, a provider changes pricing or rate limits, or your task mix shifts. Keep prompts and evaluation cases in your own repository so re-running the comparison is a routine job rather than a project.

## Related Guides

- agents vs chatbots vs workflow automation — planned companion guide, publishes with this series (`/guides/agents-vs-chatbots-vs-workflow-automation/`).
- RAG vs fine-tuning vs long context — planned companion guide, publishes with this series (`/guides/rag-vs-fine-tuning-vs-long-context-2026/`).
- local AI vs cloud AI — planned companion guide, publishes with this series (`/guides/local-ai-vs-cloud-ai-2026/`).
- evaluate an AI tool before paying — planned companion guide, publishes with this series (`/guides/how-to-evaluate-an-ai-tool-before-paying/`).
- [best AI assistants](/reviews/best-ai-assistants-2026/) — existing ToolStep guide.
- [Claude vs ChatGPT](/reviews/claude-vs-chatgpt/) — existing ToolStep guide.
- [ChatGPT vs Gemini](/reviews/chatgpt-vs-gemini/) — existing ToolStep guide.
- [best long-context models](/reviews/best-ai-models-long-context-2026/) — existing ToolStep guide.

## Sources and References

- Anthropic, [Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- OpenAI, [API pricing](https://platform.openai.com/docs/pricing)
- Anthropic, [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- Google, [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing)
- Grok, [Pricing](https://grok.com/pricing)
- OpenAI, [Deprecations](https://developers.openai.com/api/docs/deprecations)
- Anthropic, [Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)
