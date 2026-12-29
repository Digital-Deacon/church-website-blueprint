# Delegated execution and review

Use this procedure for substantive discovery, Church DNA, strategy, copy, layout, build, and launch work. The coordinating agent owns dependencies, integration, shared records, and handoff. A human can perform any role using the same inputs and completion test.

## Run the loop

1. **Assign execution.** Give each worker one job, the exact inputs and permitted sources, an output it owns, and the standards below that apply. Parallelize independent sources or pages with separate output paths. Run dependent work in order. Keep shared records and final integration with the coordinator.
2. **Assign independent review.** Start a fresh, read-only subagent for the first review of each substantive deliverable or coherent batch. Give it the candidate artifact, the rubric, and access to the authoritative sources and decisions. Give it the version to review without the author's self-assessment. The reviewer must inspect the original evidence or rendered result where the check depends on it. For a fresh transcript extraction, give the fact finder just its assigned source and generic extraction instructions. Keep prior drafts out of that initial context.
3. **Revise and recheck.** Send each actionable finding to the worker that owns the change. Have a reviewer independently check the revised artifact against the outstanding findings and the affected criteria. Use a fresh review assignment and include the prior findings, what changed, and the exact revision. Each correction returns to the independent review gate. A passing result applies to that revision and is required before the deliverable advances. The reviewer can use a deterministic check to verify a simple correction.
4. **Finalize.** Integrate the reviewed artifact, run integration checks, update existing project records, and prepare the next handoff. Assign a separate finalization subagent when integration, staging, or release warrants it. Use the coordinator for a straightforward private handoff. An agent's passing review clears the Blueprint checks. Record church approvals only from an authorized person and publish only within the approved scope and explicit authorization.

Label missing evidence, a decision, or an approval as a dependency, with an owner if known. Continue unrelated work. A reviewer may return **Pass**, **Revise**, or **Blocked** for each applicable criterion. Advance the deliverable only when all applicable checks pass. A blocked result holds the affected deliverable until the dependency is resolved. Then return it to the gate. Repeat while feedback can be acted on. If a finding recurs, diagnose its cause and clarify the evidence or criterion before another pass. Check links, source identifiers, builds, and similar observable requirements with tools where available.

Use a direct check for routine edits that do not alter the substance. If delegation is unavailable, run the same roles in sequence and disclose that the review used the same agent. Keep these assignments and reports in the private workspace. Reuse existing artifacts rather than creating mandatory per-stage files.

## Assign roles and completion checks

| Work | Execution and ownership | Independent review |
|---|---|---|
| Source intake and extraction | A **fact finder** reads each assigned original and produces source-located claims and context. Assign separate workers for separate transcripts when possible. The **project coordinator** reconciles overlaps and routes church facts, website goals, decisions, questions, and tasks to their respective records. | Check the original against the extraction for material omissions, qualifiers, speaker/time accuracy, status, privacy, and correct destination. Compare overlapping sources for conflicts and check that proposed future capabilities stay distinguishable from current facts. |
| Church DNA | A **DNA writer** works from the reviewed evidence, original sources, and topic map. Write each subject in the church's voice and link related notes. | Check against the [DNA guidance](content-and-design.md#dna-documents). Verify full relevant detail, cohesive direct prose, topic boundaries, precise citations, and brief separate review notes. Check that unclear claims retain their uncertainty. |
| Strategy and web copy | A **strategist or page writer** uses approved facts, launch scope, and the page template. Own each page brief and copy draft. | Check that the main visitor task is answerable, facts and limitations match approved DNA, action labels match destinations, and copy sounds like the church at a useful level of detail. Check public permissions and the website's actual scope. |
| Wireframe | A **layout designer** uses the page brief, representative copy, and grayscale template. Own the reading order, placement, and responsive layout. | Inspect the render at phone and desktop sizes. Check the hierarchy, action prominence, useful copy density, and whether the layout still works with optional sections absent. |
| Brand and build | A **builder** uses the reviewed wireframe, approved brand and copy, and platform constraints. Own the branded implementation. | Walk the intended tasks on the rendered site. Check implementation fidelity, keyboard focus, accessibility, working destinations, and unavailable states. Run build and local-link checks where available. |
| Staging and launch | A **finalizer** uses the passed artifacts, recorded approvals, launch plan, and authorized access. | Verify the integrated staging site against scope and test the actual routes, forms, media, and ownership handoff. Record evidence and ask for any remaining human approval. Verify production after authorized publication. |

## Give each worker a short brief

Use the current session model by default, including GPT-6.2 Sol when it is selected. Keep the core criteria model-independent. Give the worker the actual paths and the applicable sections of the skill rather than a full conversation or a copy of the entire playbook.

```text
Role and task: [one job for one source, subject, or artifact]
Inputs: [exact source paths, applicable decisions, and relevant Blueprint references]
Output: [owned file or review report, revision under review, and handoff]
Done when: [observable required checks, and what to do if evidence is missing]
Boundaries: [allowed tools or edits, privacy, and approval constraints]
```

A reviewer returns the criterion, result, file and location, supporting evidence, and the smallest adequate correction or unresolved dependency. Use the same criteria for writing and review. Keep findings distinct from preferences that do not affect completion.

For Church History, make a source-first pass for pastoral succession. Check the relevant original histories, interviews, biographies, and archived pages for mentions of pastors and transitions, including passing references outside the main history discussion. Compare what the sources support with the extraction and the history note. Return **Revise** if a supported pastor or transition is missing, or if the draft turns an approximate date or an informal milestone into a formal tenure date. Partial chronology can pass when the draft preserves what is known and records consequential uncertainty separately.

## Evaluate and adjust the workflow

When changing the workflow, compare the single-agent baseline and delegated loop on the same authorized source material with the same model. Use fresh contexts and keep earlier outputs out of the execution briefs. Before the run, mark the expected ledger entries, DNA details, destinations, and approval boundaries by hand. Include easily missed material beyond launch scope, such as a former pastor mentioned in a biography or an interview on another topic, and score whether it reaches Church History.

Score each expected result as pass or fail. Track missed detail, unsupported claims, routing mistakes, review misses, revision rounds, and elapsed time. Use tools for verifiable checks and compare voice and completeness judgments with a human-reviewed reference. Keep the cases and expected results fixed while adjusting one role brief, rubric, or model setting. Record model, settings, and revision so the team can rerun the same comparison after a change.

## References

- The evaluator–optimizer pattern applies independent evaluation and revision when criteria are clear. [Anthropic, Building effective agents](https://www.anthropic.com/research/building-effective-agents)
- Codex guidance describes specialized subagents and bounded assignments. [OpenAI, Subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents)
- GPT-6.2 prompting guidance provides model-specific starting points, and model optimization guidance recommends testing on representative inputs. [OpenAI, Using GPT-6.2](https://developers.openai.com/api/docs/guides/latest-model) · [OpenAI, Model optimization](https://developers.openai.com/api/docs/guides/model-optimization)
