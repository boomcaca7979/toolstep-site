# How to Choose an AI Image Generator

> Last verified: December 23, 2026. Model names, plan prices, usage limits, and commercial-use terms change often; the exact verified values and official sources live in this draft's fact-audit register.

![Five criteria for choosing an AI image generator: control, commercial rights, privacy, pricing, and workflow fit.](drafts/assets/images/content-growth/10-image-generator-criteria.svg)

AI image generators have converged on quality. The differences that matter for a purchase are control, licensing, privacy, workflow fit, and how the tool is priced when you use it every day. This guide gives a selection process that starts from the output you need and the rights you require, not from a demo gallery.

## Key Takeaways

- Start with the job: concept, marketing, illustration, editing, or API generation.
- Test prompt adherence, text rendering, editing, and consistency on real briefs.
- Commercial rights differ by model, plan, and contract; Firefly includes Adobe-native models and third-party partner models, and Adobe's statements about its own models are vendor claims to verify in the applicable terms.
- Price cost per usable image, including retries and overage.

## Table of Contents

- [Key Takeaways](#key-takeaways)
- [Start with the job](#start-with-the-job)
- [The current landscape in one table](#the-current-landscape-in-one-table)
- [Criterion 1: control and editing](#criterion-1-control-and-editing)
- [Criterion 2: commercial rights](#criterion-2-commercial-rights)
- [Criterion 3: privacy and confidentiality](#criterion-3-privacy-and-confidentiality)
- [Criterion 4: pricing model](#criterion-4-pricing-model)
- [Criterion 5: workflow fit](#criterion-5-workflow-fit)
- [A 30-minute test](#a-30-minute-test)
- [Scenario: Testing image generators on five client briefs](#scenario-testing-image-generators-on-five-client-briefs)
- [Frequently asked questions](#frequently-asked-questions)
- [Related Guides](#related-guides)

## Start with the job

Different jobs need different tools:

- **Concept and mood boards** — speed and variety matter more than precision.
- **Marketing and product visuals** — brand consistency, text rendering, and commercial rights matter.
- **Illustration and character work** — style control, reference images, and consistency across a set.
- **Photo editing and inpainting** — editing an existing image without changing the rest.
- **Programmatic generation** — an API that returns images your product can store and serve.

Write down the job, the output size, and how many images per week you expect. That determines the pricing tier and whether you need an API at all.

## The current landscape in one table

| Tool | Typical strength | Access | Commercial terms to check |
| --- | --- | --- | --- |
| OpenAI GPT Image models | Prompt adherence, editing, text in images, API | ChatGPT plans and OpenAI API | OpenAI terms and usage policies |
| Midjourney | Aesthetic quality, style exploration, community | Subscription plans, web and Discord | Plan-tier commercial terms and public visibility |
| Adobe Firefly (Adobe models and partner models) | Adobe's own models plus third-party partner models in one app | Firefly web app, Creative Cloud plans | Model-specific commercial-use terms; check whether the selected model is an Adobe Firefly model or a partner model |
| Google Gemini image models | Multimodal generation inside Gemini | Gemini app and Gemini API | Google terms and SynthID watermarking |

Model names change frequently. OpenAI's image generation guide currently documents GPT Image models such as `gpt-image-2.5-sunburst` and `gpt-image-2.5-flare`, with `gpt-image-2.6-sunburst` and `gpt-image-2.6-flare` for newer detail and iteration work, exposed through the Image API and the Responses API. Always check the current model list on the provider's documentation before building a workflow around a model name.

## Criterion 1: control and editing

Generators differ most in how precisely they follow instructions and how well they edit.

- **Text rendering** matters for posters, packaging, and UI mockups. Test a prompt with a short phrase and check spelling.
- **Inpainting and outpainting** let you change part of an image. Check whether the tool preserves the rest of the image or regenerates it.
- **Reference images** guide style and composition. Check how many references are allowed and whether they leak into the output.
- **Consistency** across a set of images is still hard. Tools with character or style references do better; test with three images of the same subject.

OpenAI's [image generation guide](https://developers.openai.com/api/docs/guides/image-generation) describes two API paths: the Image API for direct generation and edits, and the Responses API for conversational, multi-turn image generation where the model can decide whether to generate a new image or edit one from context. It also notes that using GPT Image models may require API organization verification.

## Criterion 2: commercial rights

This is where cheap tools become expensive. Check, in the terms for the specific plan:

1. **Who owns the output** — the user, the platform, or shared rights.
2. **Whether commercial use is allowed** on your plan.
3. **Revenue thresholds** — some plans require a higher tier for companies above a revenue line. Midjourney's plan documentation states that companies with more than 1 million USD in gross revenue per year must use the Pro or Mega plan, and that subscribers can generally use their images commercially.
4. **Public visibility** — whether your generations are shown publicly by default and whether a private mode exists. Midjourney's Stealth Mode is limited to its Pro and Mega plans.
5. **Training-data provenance and indemnity** — Adobe states in its own Firefly FAQ (a vendor claim, not independently verified here) that its own Firefly models are trained on licensed and public-domain content and that it does not train Firefly models on subscribers' personal content. However, the Firefly app also offers third-party partner models; Adobe's own [Firefly page](https://www.adobe.com/products/firefly.html) says the app includes Adobe models plus partner models from providers such as Google, OpenAI, ElevenLabs, Luma AI, and Runway. Commercial-use statements, indemnity, and data handling can differ by model and plan. For a partner model, separately check: whether commercial use is permitted, whether supplemental indemnity applies, how the partner processes and retains data, and whether prompts and input files are transmitted to the partner provider. Check which model generated the image and read the terms that apply to that model and plan; do not assume that a "Firefly" label means every model in the app has identical terms.
6. **Watermarking** — some providers embed provenance signals. Check whether outputs carry Content Credentials or SynthID, and whether that matters for your channel.

Adobe's [partner-model documentation](https://helpx.adobe.com/firefly/web/work-with-enterprise-features/creative-production/partner-models-in-firefly-creative-production-for-enterprise.html) also notes that partner-model availability varies by organization and region, that prompts and input files may be shared with the partner model provider to produce the output, and that not every partner model is covered by the same supplemental indemnity. Treat a partner model as a separate vendor for privacy and licensing review.

Get the answer in writing from the terms, not from a marketing FAQ. If your use is regulated (advertising, health, finance), have legal review the terms before launch.

## Criterion 3: privacy and confidentiality

Unpublished product shots, client work, and campaign concepts are sensitive. Ask:

- Are prompts and uploads used for training? Can you turn it off?
- Are generations public by default? Can you make them private?
- How long are prompts and images retained?
- Is there an enterprise plan with data controls?
- For a partner model, are prompts and input files sent to that partner, and what are the partner's training, retention, and deletion terms?
- Which exact model generated the image, and which plan and contract terms apply to that model?

If the answer is "public by default, private on the top tier", price the top tier in before you commit.

## Criterion 4: pricing model

Three common shapes:

- **Subscription with compute quota** — a monthly fee plus a pool of fast generation time or credits. Predictable, but overage costs can surprise you.
- **Per-image or per-token API** — pay for what you generate. Best for products and automation; costs scale with volume and retries.
- **Seat-based with generation limits** — bundled into a broader creative suite.

Midjourney's [plan documentation](https://docs.midjourney.com/hc/en-us/articles/27870484040333-Comparing-Midjourney-Plans), for example, lists four subscription tiers (Basic, Standard, Pro, Mega) that differ in fast GPU time, relax-mode access, concurrent jobs, and private mode, with extra GPU time purchasable by the hour. OpenAI's [API pricing](https://platform.openai.com/docs/pricing) lists image generation per-token rates alongside text models.

Estimate cost per **usable** image, not per generated image. If you generate four candidates to get one usable result, your effective cost is four times the sticker price.

## Criterion 5: workflow fit

- Does it integrate with the tools where the images will be used (design apps, CMS, ad platforms)?
- Can you export at the resolution and format you need, with or without a watermark?
- Does it support batch generation or an API for repetitive tasks?
- Is there a team workspace with shared brand assets and permissions?

## A 30-minute test

1. Take five real briefs from your work (5 minutes).
2. Generate three candidates per brief in each candidate tool (10 minutes).
3. Score: prompt adherence, text accuracy, editability, and how many attempts until usable (5 minutes).
4. Read the commercial-use and privacy terms for the plan you would buy (5 minutes).
5. Price the plan that covers your real weekly volume, including overage (5 minutes).

Pick the tool that clears your quality bar at the lowest cost per usable image with acceptable terms. Keep a second tool for cases where the first fails.

## Scenario: Testing image generators on five client briefs

An agency tests two generators on five client briefs, checks whether the selected Firefly model is Adobe-native or a partner model, and prices the plan that covers its weekly usable-image volume before committing.

## Frequently asked questions

### Which AI image generator is best for commercial work?

It depends on the specific model, plan, and contract. Adobe states in its FAQ that its own Firefly models are trained on licensed and public-domain content and are commercially safe; that is a vendor statement, not an independent legal guarantee. Midjourney allows commercial use under its plan terms but requires Pro or Mega for companies above its stated revenue threshold. Firefly also offers third-party partner models, whose commercial-use, indemnity, prompt-transmission, and data-processing terms can differ from Adobe-native models. Check which model generated the image and read the terms for that model and plan.

### Are Midjourney images private?

By default, Midjourney images and videos may appear in its public Explore feed. Stealth Mode, which keeps images and videos private, is limited to the Pro and Mega plans according to Midjourney's plan documentation.

### Can I use AI-generated images without copyright problems?

Commercial-use terms are not the same as copyright ownership, and copyright rules for AI outputs vary by country. The safe approach is to check the provider's terms, avoid prompts that imitate specific brands or living artists, keep your prompts and generation records, and get legal advice for high-value campaigns.

## Related Guides

- evaluate an AI tool before paying — planned companion guide, publishes with this series (`/guides/how-to-evaluate-an-ai-tool-before-paying/`).
- AI writing tool vs grammar checker vs chatbot — planned companion guide, publishes with this series (`/guides/ai-writing-tool-vs-grammar-checker-vs-chatbot/`).
- how to choose an AI model — planned companion guide, publishes with this series (`/guides/how-to-choose-an-ai-model/`).
- [Midjourney vs DALL-E 3](/reviews/midjourney-vs-dalle3/) — existing ToolStep guide.
- [Midjourney vs Stable Diffusion](/reviews/midjourney-vs-stable-diffusion/) — existing ToolStep guide.
- [Claude AI watermark](/guides/claude-ai-watermark/) — existing ToolStep guide.
- [Canva vs Figma](/reviews/canva-vs-figma/) — existing ToolStep guide.

## Sources and References

- OpenAI, [Image generation](https://developers.openai.com/api/docs/guides/image-generation)
- OpenAI, [API pricing](https://platform.openai.com/docs/pricing)
- Midjourney, [Comparing Midjourney Plans](https://docs.midjourney.com/hc/en-us/articles/27870484040333-Comparing-Midjourney-Plans)
- Adobe, [Adobe Firefly FAQ](https://helpx.adobe.com/firefly/faq.html)
