# Reusable grayscale page layouts

During [discovery](../../skills/run-church-website-project/references/discovery.md), use the relevant copy templates below to prepare interview questions and check which sections the transcript supports. Use the examples to judge the level of detail.

Use a page layout after writing the page brief and mapping the copy to approved Church DNA. Populate it with real draft copy for a private review. Keep unresolved claims in the project’s open questions. The generated HTML is a review artifact and carries a no-index directive. Keep it in a private workspace.

## Core page pairs

Each core page should pair a **copy template** with a **grayscale layout**. The copy template gives the full useful answer sequence, discovery prompts, and sample wording. The layout shows how those answers work on mobile and desktop. The reference for each pair should cite live examples and identify the pattern being reused. Use the full pair to plan discovery, then populate the parts the church can substantiate.

| Page | Copy flow | What the layout should demonstrate | Pair status |
|---|---|---|---|
| **Home** | Identify the church → next gathering → first visit → relevant next steps | Instant recognition and action on a phone, with a path to details | [Copy template](home/copy-template.md) · [research](home/research-notes.md) |
| **Plan a Visit** | Invitation → when and where → arrival → worship → families and access → preview → questions | Schedule and directions before imagery, practical answers in visible sections, optional extensions | [Copy template](plan-a-visit/copy-template.md) · [research](plan-a-visit/research-notes.md) |
| **About** | Identity → mission in practice → beliefs or tradition → people and story where useful → next step | A short overview with clear routes to deeper material | [Copy template](about/copy-template.md) · [research](about/research-notes.md) |
| **Contact** | How to reach us → what we can help with → where to go and what happens next | A clear public contact route, with topic routing only when useful | [Copy template](contact/copy-template.md) · [research](contact/research-notes.md) |
| **Give** | Give online → ways to give → purpose → help | Visible provider action and concise support | [Copy template](give/copy-template.md) · [research](give/research-notes.md) |
| **Connect / Next Steps** | Find an option → understand who it’s for → see how to start | Peer next-step cards and a human fallback, modeled on FEC Harlan | [Copy template](connect/copy-template.md) · [research](connect/research-notes.md) |
| **Events** | Find what’s coming → check whether it fits → register or attend | Date and detail hierarchy with a working action | [Copy template](events/copy-template.md) · [research](events/research-notes.md) |
| **Watch / Listen** | Live or latest → replay → browse by message or series → subscribe if offered | Clear media formats and an off-air experience | [Copy template](watch/copy-template.md) · [research](watch/research-notes.md) |
| **Livestream** | Check the schedule → watch → catch up off-air → take a next step | Large player area with replay and participation cards | [Copy template](livestream/copy-template.md) · [research](livestream/research-notes.md) |

Home, Plan a Visit, About, and Contact are the first group. Treat the remaining pairs as common additions when the church can support the corresponding journey.

Read the [page-by-page assessment](page-assessment.md) for what the first drafts missed, examples that informed the revisions, and when to use the fuller content.

## Build and review the set

1. **Foundation pages:** Home, Plan a Visit, About, and Contact. Someone should be able to identify the church, plan a visit, understand its beliefs, and reach a person.
2. **Common additions:** Give, Connect, Events, Watch / Listen, and a dedicated Livestream when streaming is available. Add an example for each, with optional sections grounded in what a church can actually offer.
3. **Review the pages together:** Use the fictional Diakonos Church throughout. Check navigation and cross-page actions at phone and desktop sizes. Confirm the visual hierarchy survives when a church has fewer sections or omits the photo.

Each pair includes `copy-template.md`, `research-notes.md`, `example.json`, `layout.css`, and a renderer. Start from the filled copy, edit it in the church’s voice, and populate the corresponding JSON. For a single page, run `node templates/page-layouts/<page>/render.mjs draft.json /path/to/private-workspace/page.html`. The populated Diakonos example should show a finished page with realistic copy density and section depth. Give each section one job, and keep distinct subjects or decisions independently findable. For example, About gives the Church and baptism separate headings in its statement of faith and routes questions about taking a step separately. Use the [copy-length assessment](page-assessment.md#copy-length-and-the-finished-example) to calibrate the amount of copy by section. Populate the parts supported by approved information for the real church.

Build the linked example set into an empty directory and open `home.html`:

```sh
node templates/page-layouts/build-examples.mjs _site/diakonos
```

The shared preview shell provides navigation and grayscale tokens. Individual layouts define their own reading order and section structure. Apply an optional `themeStylesheet` to replace colors, fonts, or corner treatments. Use approved photographs for a real site. The generated previews are examples and review artifacts. External links, phone numbers, and email addresses in Diakonos are fictional placeholders.

## Plan a Visit

Start with the [fill-in copy template](plan-a-visit/copy-template.md) and consult its [real-site research notes](plan-a-visit/research-notes.md). Replace the example JSON after editing the filled draft.

```sh
cp templates/page-layouts/plan-a-visit/diakonos-exterior.webp /path/to/private-workspace/
node templates/page-layouts/plan-a-visit/render.mjs \
  templates/page-layouts/plan-a-visit/example.json \
  /path/to/private-workspace/visit-wireframe.html
```

Diakonos Church is fictional. The name draws on the Greek word for servant or minister, used of Phoebe in [Romans 16:1](https://www.biblegateway.com/passage/?search=Romans%2016%3A1&version=NET). The example includes a generated photo of an imaginary church. When starting a real project, copy the JSON into the private workspace, replace the sample with source-backed copy, and use approved church imagery or omit the image field. The renderer writes a new file and requires a fresh output path for each variant.

- **Keep the reading flow.** Lead with the invitation, schedule, and location. Put directions next to arrival information. Follow with what to expect, family and access details, and a route for questions as those answers are available. The photo follows the schedule in mobile reading order and can sit beside it on desktop.
- **Group related answers.** Use the example’s optional `groups` list to organize questions into a few visible bands. Each group has a heading and an `items` list. Three or more groups add on-page links directly after the schedule and before the photo in the mobile reading order. A short page can use the flat `details` list.
- **Fit the content to the church.** List one gathering simply. Group matching service times and explain relevant differences when there are several. Populate the details that help the visitor. Omit an optional media block or detail when it has no job.
- **Apply the brand.** Render again with the same content and an optional `themeStylesheet`. Override the `--visit-*` variables for typography, color, and corner treatment. Replace the image note with an approved image and useful alternative text. Add the approved logo and any further shape treatments in the implementation. Stylesheet and image paths resolve from the generated HTML. Recheck the reading order, visual hierarchy, contrast, and action placement in the branded version.

Use the layout as a handoff to the site builder. The platform’s shared navigation, footer, and production styling belong in the implementation.
