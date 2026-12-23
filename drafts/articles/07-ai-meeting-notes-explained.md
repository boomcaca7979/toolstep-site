# AI Meeting Notes Explained: Transcript, Summary, Action Items, and Privacy

> Last verified: December 23, 2026. Product features, plan limits, and privacy terms change often; the exact verified values and official sources live in this draft's fact-audit register.

![Diagram showing meeting notes as three layers: transcript, summary, and action items.](drafts/assets/images/content-growth/07-meeting-notes-layers.svg)

"AI meeting notes" is three products sold as one: a **transcript**, a **summary**, and a list of **action items**. They have different accuracy profiles, different storage needs, and different privacy exposure. Teams that conflate them either over-trust a summary or under-use a searchable transcript.

This guide explains what each layer does, compares the main approaches (built into the meeting platform vs a dedicated notetaker), and gives a privacy checklist before you turn any of it on.

## Key Takeaways

- Transcript, summary, and action items are different layers with different accuracy profiles.
- Summaries can drop negation, invent tasks, or assign the wrong owner; verify against the transcript.
- Native meeting features inherit platform permissions; dedicated notetakers add their own storage and data path.
- Check consent, retention, training use, and deletion before enabling AI notes.

## Table of Contents

- [Key Takeaways](#key-takeaways)
- [The three layers](#the-three-layers)
- [How the main approaches differ](#how-the-main-approaches-differ)
- [What summaries get wrong](#what-summaries-get-wrong)
- [Action items: useful, but verify](#action-items-useful-but-verify)
- [Privacy and consent: the part that decides adoption](#privacy-and-consent-the-part-that-decides-adoption)
- [A buying checklist](#a-buying-checklist)
- [Scenario: Choosing which meetings get AI notes](#scenario-choosing-which-meetings-get-ai-notes)
- [Frequently asked questions](#frequently-asked-questions)
- [Related Guides](#related-guides)

## The three layers

| Layer | What it is | Accuracy profile | Main use |
| --- | --- | --- | --- |
| Transcript | Word-for-word speech-to-text with speaker labels | High for clear audio, weaker with accents, crosstalk, jargon | Record, search, compliance, quoting |
| Summary | A condensed recap of topics and decisions | Fluent but can omit or blur details | Skim a meeting you missed |
| Action items | Tasks with an owner and optionally a due date | Depends on explicit commitment language | Follow-up and task creation |

Zoom's own [product page](https://www.zoom.com/en/products/ai-assistant/features/ai-note-taking/meeting-summary) makes the distinction explicitly: a transcript is a word-for-word record with speaker labels and timestamps, a summary is a structured recap of decisions, action items, and next steps, and AI notes are personal notes enriched with transcript context. [Otter](https://otter.ai/) markets live transcription, summaries, and automatic action-item capture; [Granola](https://www.granola.ai/) emphasizes notes built from your own jottings plus meeting context; [Microsoft Teams Recap](https://support.microsoft.com/teams/meetings/use-intelligent-recap-microsoft-teams-meetings-without-transcription) combines recording, transcript, shared files, notes, and AI summaries depending on what was recorded.

## How the main approaches differ

**Built into the meeting platform.** Zoom, Google Meet, and Microsoft Teams all offer native AI features. Zoom's [Meeting Summary](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0058013) is available on eligible paid Zoom Workplace plans, is started by the host, and uses speech-to-text data to generate the summary. Microsoft's [Teams intelligent recap](https://support.microsoft.com/teams/meetings/use-intelligent-recap-microsoft-teams-meetings-without-transcription) can generate an AI summary from meeting audio without a full transcript, but only under specific conditions: it requires a Microsoft 365 Copilot add-on license and IT admin policies that enable it, and it applies to scheduled meetings rather than instant meetings. The organizer starts Copilot or intelligent recap; organizers, co-organizers, and presenters can toggle it during the meeting, participants see a banner when it is turned on or off, and the summary covers only the part of the meeting captured while the feature was enabled. The summary becomes available to attendees with Copilot licenses after the meeting ends. The advantage is convenience and existing permissions; the limitation is that the feature set depends on your license, plan, and admin settings.

**Dedicated notetaker.** Products such as Otter, Fireflies, and Granola join or capture the meeting and produce transcripts, summaries, and action items across platforms. There are two capture models:

- **Bot-based:** a participant account joins the call. Works across many platforms that permit meeting bots, is visible to participants as a participant, and is often subject to host consent settings.
- **Local capture:** software records your computer's audio without a bot joining. Granola advertises this approach and supports macOS, Windows, iOS, and Android; Otter also offers a desktop app for bot-free recording. It captures only the audio your device can hear — which may include other sounds in the room — and may not be visible to remote participants as a bot. Whether the app shows a recording indicator, and whether the platform shows a local recording notice, depends on the product and settings, so the notice and consent burden falls on you.

**Hybrid:** a platform-native transcript plus a third-party summary. Common in enterprises that already have retention and compliance controls in the meeting platform.

## What summaries get wrong

Summaries are generated from transcripts, so they inherit transcription errors and add their own failure modes:

1. **Missing negation.** "We are not shipping Friday" can become "shipping Friday" in a compressed recap.
2. **Invented action items.** A discussion of a possible task can be recorded as an assigned task.
3. **Wrong owner.** Speaker diarization errors assign the commitment to the wrong person.
4. **Lost nuance.** Caveats, dissents, and conditions are the first things a summary drops.
5. **Pronoun and name errors.** Zoom's own documentation notes that if participants do not set pronouns, the model's chosen pronouns may be used.

Treat a summary as an index into the transcript, not as the record. For decisions with legal or financial weight, the transcript (or the minutes approved by a human) is the source of truth.

## Action items: useful, but verify

Automatic action items are the feature teams actually want. They work best when the commitment is explicit: "I'll send the contract by Thursday." They work poorly when the task is implied, conditional, or spread across several speakers.

A practical workflow:

1. Let the tool draft action items.
2. Review them in the meeting or within an hour, while context is fresh.
3. Assign an owner and a due date in your task system, not in the meeting tool.
4. Link back to the transcript timestamp for anything non-trivial.

## Privacy and consent: the part that decides adoption

Meeting notes create a new record of conversations that previously left no trace. Before enabling them, answer these questions.

**Consent and policy.** Recording and transcription laws vary by jurisdiction, and internal policy may require notice or consent. Zoom's Meeting Summary is started by the host and participants see when AI features are active. In Teams, the organizer starts Copilot or intelligent recap, organizers, co-organizers, and presenters can toggle it, and participants receive a banner notification when it is turned on or off; attendees cannot turn it off themselves. Bot-based notetakers are visible as a participant, which is a form of notice. Local-capture tools may not appear as a participant to remote attendees and may not trigger the meeting platform's recording indicator, so you must provide notice and obtain any required consent yourself.

**Where the data goes.** Platform-native features generally store summaries and transcripts within the platform's workspace and retention controls. Third-party notetakers store data in their own cloud. Ask:

- Is the content used to train models? Zoom documents that AI features may use third-party models and provides account-level controls; Granola states it is SOC 2 Type II certified and GDPR-committed, and private by default. Check each vendor's current terms and privacy whitepaper.
- How long are transcripts and summaries retained, and can retention be set?
- Who in the organization can search them?
- Can a participant request deletion?

**Retention and deletion.** Microsoft documents that the Teams AI summary is stored as a read-only Word document in the organizer's OneDrive in a "Meetings" folder, that IT administrators can set how long it expires after, and that deleting the summary in Teams or OneDrive is permanent and syncs between the two. Zoom lets hosts and account owners access and manage meeting summaries. Know where the off switch is before an incident.

**Sensitive meetings.** HR, legal, clinical, and security incident calls should default to AI notes off, or to a local-capture tool with a clear policy, unless the platform offers the controls your compliance team requires.

## A buying checklist

| Question | Why it matters |
| --- | --- |
| Does it work with our meeting platform(s)? | Bot-based tools cover everything; native tools depend on plan |
| Is transcription accurate on our accents and jargon? | Test with a real meeting, not a demo |
| Are summaries editable and linkable to timestamps? | Review workflow depends on it |
| Can we disable training and set retention? | Compliance requirement |
| Can participants see when it is recording? | Consent and trust |
| Does it push action items to our task system? | Otherwise the output dies in an inbox |
| What does it cost at our seat count and volume? | Plan caps vary widely; check current pricing |

## Scenario: Choosing which meetings get AI notes

A product team enables native summaries for internal standups but turns AI notes off for HR and customer calls. Action items are copied into the task tracker with transcript timestamps, and summaries are treated as an index rather than the official record.

## Frequently asked questions

### Is an AI meeting summary accurate enough to use as the official record?

No. Summaries are generated from transcripts or meeting audio, inherit transcription or audio-capture errors, and can drop negation, nuance, and conditions. Treat a summary as an index into the transcript, and keep the transcript or approved minutes as the record for decisions with legal or financial weight.

### What is the difference between a meeting bot and local capture?

A meeting bot joins the call as a participant, which works across many platforms that allow bots and gives visible notice. Local capture records your computer's audio without joining, which may be less visible to remote participants, captures only what your device can hear, and puts the notice and consent burden on you.

### Do AI meeting tools train on my meetings?

It depends on the vendor and plan. Some offer contractual no-training terms and retention controls, and some document third-party model use. Check the current privacy terms and trust page for the specific product and plan you enable.

## Related Guides

- evaluate an AI tool before paying — planned companion guide, publishes with this series (`/guides/how-to-evaluate-an-ai-tool-before-paying/`).
- analyze Excel and CSV files with AI safely — planned companion guide, publishes with this series (`/guides/analyze-excel-csv-files-with-ai-safely/`).
- AI writing tool vs grammar checker vs chatbot — planned companion guide, publishes with this series (`/guides/ai-writing-tool-vs-grammar-checker-vs-chatbot/`).
- [Zoom vs Google Meet](/reviews/zoom-vs-google-meet/) — existing ToolStep guide.
- [Slack vs Teams](/reviews/slack-vs-teams/) — existing ToolStep guide.
- [best note-taking apps](/best/best-note-taking-app/) — existing ToolStep guide.
- [Notion vs Confluence](/reviews/notion-vs-confluence/) — existing ToolStep guide.

## Sources and References

- Zoom, [Using Meeting Summary with AI](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0058013)
- Zoom, [AI meeting summary](https://www.zoom.com/en/products/ai-assistant/features/ai-note-taking/meeting-summary)
- Microsoft Support, [Use intelligent recap in Microsoft Teams meetings without transcription](https://support.microsoft.com/teams/meetings/use-intelligent-recap-microsoft-teams-meetings-without-transcription)
- Otter, [Otter.ai](https://otter.ai/)
- Granola, [Granola](https://www.granola.ai/)
