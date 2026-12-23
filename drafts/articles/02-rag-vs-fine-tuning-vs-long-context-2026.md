# RAG vs Fine-Tuning vs Long Context: How to Choose in 2026

> Last verified: December 23, 2026. Service availability, context-window limits, and pricing change often; the exact verified values and official sources live in this draft's fact-audit register.

![Diagram comparing RAG, fine-tuning, and long context as three ways to improve model answers.](drafts/assets/images/content-growth/02-context-strategies.svg)

When a model gives a weak answer, there are three common reflexes: put more documents in the prompt, put the documents in a retrieval system, or train the model on your data. In 2026 there is a fourth option that gets marketed as a shortcut: use a model with a very large context window and paste everything in.

Each option solves a different problem. RAG fixes **missing or changing knowledge**. Fine-tuning fixes **behavior and format**. Long context fixes **"the model needs to see this whole document right now"**. Mixing them up produces expensive systems that still give wrong answers.

## Key Takeaways

- **RAG** fixes missing or changing knowledge; **fine-tuning** fixes behavior and format; **long context** handles a whole document in one request.
- Prompt caching reduces cost and latency for a repeated prefix, but cached tokens still occupy the context window.
- Fine-tuning sample counts are empirical guidance, not a universal technical threshold; the right number depends on the task and your evaluation.
- Start with prompting and evaluation, add retrieval when facts are missing, use long context for small corpora, and fine-tune only for behavior.

## Table of Contents

- [Key Takeaways](#key-takeaways)
- [The three levers, in plain terms](#the-three-levers-in-plain-terms)
- [What changed at OpenAI: service lifecycles, not techniques](#what-changed-at-openai-service-lifecycles-not-techniques)
- [RAG vs long context: the real trade-off](#rag-vs-long-context-the-real-trade-off)
- [When fine-tuning is the right answer](#when-fine-tuning-is-the-right-answer)
- [A decision matrix](#a-decision-matrix)
- [A practical rollout order](#a-practical-rollout-order)
- [Scenario: Answering questions across 400 contracts](#scenario-answering-questions-across-400-contracts)
- [Frequently asked questions](#frequently-asked-questions)
- [Related Guides](#related-guides)

## The three levers, in plain terms

**Retrieval-augmented generation (RAG)** retrieves a small set of relevant chunks from a store (often a vector database such as [pgvector](https://github.com/pgvector/pgvector), Qdrant, or Pinecone) and inserts them into the prompt. RAG does not update the model's weights from the retrieved text; the model reads the passages it is given. That makes updates cheaper than retraining and citations possible, at the cost of building chunking, embedding, ranking, and access-control pipelines. RAG is a retrieval pattern, not a permission system: access control has to be enforced by your application and retrieval layer before anything enters the prompt.

**Fine-tuning** changes weights by training on examples. It is a technique, not a product: you can fine-tune an open-weight model locally, on a cloud training service, or through a provider API. It is good at teaching style, output structure, domain vocabulary, and narrow task patterns. It is a poor way to store facts that change, because every update means another training run and another artifact to evaluate.

**Long context** simply gives the model more tokens to read in one request. Modern models advertise very large windows, and providers document how those windows behave. Anthropic's [context-window documentation](https://platform.claude.com/docs/en/build-with-claude/context-windows) notes that cached prompt prefixes still occupy the context window — caching changes what you pay for those tokens, not whether they count. A large window is capacity, not relevance.

## What changed at OpenAI: service lifecycles, not techniques

OpenAI's [Deprecations page](https://developers.openai.com/api/docs/deprecations) records a staged shutdown of its **self-serve fine-tuning service**: organizations that had never run a fine-tuning job could not create one after May 7, 2026; organizations that had not run inference on a fine-tuned model in the previous 60 days could not create training jobs after July 2, 2026; and the self-serve fine-tuning API and the Fine-tuning tab in the platform dashboard shut down on December 15, 2026. Existing fine-tuned models remain usable for inference until their base model is retired.

The same page records that the **hosted Evals API and dashboard shut down on November 30, 2026**, along with Datasets, the prompt optimizer, and Agent Builder. OpenAI's [migration guide](https://developers.openai.com/api/docs/guides/evals) recommends Promptfoo for evaluation workflows.

Read those entries carefully. The fine-tuning *technique* and the evaluation *method* are unaffected; one vendor's hosted workflow is. Teams that need weight updates can use open-weight models, managed training platforms, or another provider. Teams that need evaluation can run Promptfoo, LangSmith, Braintrust, or a small test harness in their own repository.

## RAG vs long context: the real trade-off

| Question | RAG | Long context |
| --- | --- | --- |
| Where does knowledge live? | External store, retrieved per request | Inside the prompt |
| Freshness | Update the store; no retraining | Re-send the current documents |
| Cost pattern | Pay for retrieved chunks | Pay for every token in the window, every call |
| Citations | Natural — you know which chunks were used | Possible, but the model must point at the right passage |
| Access control | Must be enforced by the application and retrieval layer before chunks are returned | Not provided by the model; whatever is in the prompt is visible to it |
| Failure mode | Retrieval misses the relevant chunk | "Lost in the middle": relevant facts get ignored in a long prompt |

Long context is the simpler choice when the corpus is small, stable, and fits comfortably: a contract, a spec, a codebase slice, a meeting transcript. RAG wins when the corpus is large, changes often, or has per-user permissions. In practice, many production systems combine them: retrieve a candidate set, then let a long-context model read those candidates plus the conversation.

Prompt caching sits underneath both. If you repeatedly send the same system prompt, tool definitions, or reference document, caching reduces cost and latency for that prefix. Anthropic's [prompt-caching documentation](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) describes explicit cache breakpoints and a prefix order of tools, then system, then messages; OpenAI documents automatic and explicit [caching modes](https://platform.openai.com/docs/guides/prompt-caching). Neither increases the size of the window.

## When fine-tuning is the right answer

Fine-tuning earns its cost when all of the following are true:

1. You have enough high-quality, representative examples to demonstrate the behavior. Narrow, well-defined tasks can sometimes work with dozens to a few hundred examples, while broader tasks usually need more. Treat any specific count as empirical guidance from your evaluation, not a hard technical threshold.
2. The problem is **behavioral** — tone, schema adherence, classification boundaries, a narrow reasoning pattern.
3. Prompting and few-shot examples have plateaued.
4. You can evaluate the fine-tuned model against a fixed test set, and you can afford to re-run that evaluation whenever the base model changes.
5. You have a plan for the base model's lifecycle, because a fine-tuned artifact dies with its base model.

It is the wrong answer for "the model should know our latest prices" or "the model should answer from our wiki". Those are retrieval problems.

## A decision matrix

| Situation | First choice | Second choice | Avoid |
| --- | --- | --- | --- |
| Answers must reflect current or private documents | RAG | RAG plus long context | Fine-tuning |
| One long document must be read end to end | Long context | Chunked RAG | Fine-tuning |
| Output must follow a strict schema | Structured outputs plus prompting | Fine-tuning | RAG |
| Consistent brand voice across thousands of outputs | Prompting plus examples | Fine-tuning | Long context |
| Large corpus with per-user permissions | RAG with application-enforced ACL filtering | Hybrid search, with permissions enforced at retrieval | Pasting everything |
| Cost per request must be minimized on a fixed prefix | Prompt caching | Smaller model | Larger window |

## A practical rollout order

1. **Start with prompting and structured outputs.** Measure a baseline on a practical set of representative cases (30–50 is a rule of thumb, not a statistical guarantee).
2. **Add retrieval** if the baseline fails because the model lacks facts. Evaluate retrieval separately from generation — a wrong answer is often a retrieval miss, not a model failure.
3. **Add long context** where documents are small enough and the task needs the whole thing. Watch cost and latency, and test with the document placed at different positions.
4. **Consider fine-tuning** only after prompting, retrieval, and evaluation are stable, and only for behavior.
5. **Keep evaluation in your own repository** so a provider retirement cannot take your test suite with it.

## Scenario: Answering questions across 400 contracts

A legal team has 400 contracts and wants answers across them. Questions about one contract fit long context; cross-contract search needs RAG with access controls; consistent clause extraction can later justify fine-tuning if prompting and retrieval plateau.

## Frequently asked questions

### Is fine-tuning still possible after OpenAI shut down self-serve fine-tuning?

Yes. OpenAI retired its hosted self-serve fine-tuning API and dashboard on December 15, 2026, but fine-tuning as a technique remains available through open-weight models, managed training platforms, and other providers. Existing fine-tuned models stay usable until their base model is retired.

### Does a large context window make RAG unnecessary?

Not for large, changing, or permissioned corpora. Long context is simpler for a single document that fits in the window, but you pay for every token on every call. For permissioned data, neither RAG nor long context grants access control by itself: you still need authentication, per-user ACL filtering before retrieval or prompt assembly, and logging. RAG can make that filtering easier to centralize, but it is not a substitute for a permission system.

### Does prompt caching increase the context window?

No. Anthropic's documentation states that cached prompt prefixes still occupy the context window. Caching changes what you pay for those tokens and how fast they are processed, not how many tokens the model can hold.

## Related Guides

- local AI vs cloud AI — planned companion guide, publishes with this series (`/guides/local-ai-vs-cloud-ai-2026/`).
- how to choose an AI model — planned companion guide, publishes with this series (`/guides/how-to-choose-an-ai-model/`).
- agents vs chatbots vs workflow automation — planned companion guide, publishes with this series (`/guides/agents-vs-chatbots-vs-workflow-automation/`).
- analyze Excel and CSV files with AI safely — planned companion guide, publishes with this series (`/guides/analyze-excel-csv-files-with-ai-safely/`).
- [best long-context AI models](/reviews/best-ai-models-long-context-2026/) — existing ToolStep guide.
- [AI file upload privacy](/guides/ai-file-upload-privacy/) — existing ToolStep guide.
- [best open-weight AI models](/reviews/best-open-weight-ai-models-coding-2026/) — existing ToolStep guide.

## Sources and References

- OpenAI, [Deprecations](https://developers.openai.com/api/docs/deprecations)
- OpenAI, [Migrate from OpenAI Evals](https://developers.openai.com/api/docs/guides/evals)
- Anthropic, [Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)
- Anthropic, [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)
- OpenAI, [Prompt caching](https://platform.openai.com/docs/guides/prompt-caching)
- pgvector project, [pgvector](https://github.com/pgvector/pgvector)
