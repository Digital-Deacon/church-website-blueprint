# Plan a Visit copy observations

This is a spot check of public visitor pages. It records observable page patterns and approximate wording lengths. It does not measure attendance or show that one ordering performs best.

Counts below cover the answer body as displayed in the web extraction, excluding headings, button labels, navigation, and footer. They count whitespace-delimited words, so treat them as approximate. The FEC Harlan page had repeated blocks in the extraction; each selected answer is counted once.

| Site | Observed sequence or approach | Selected answer lengths |
|---|---|---|
| [Calvary Chapel Northside](https://www.ccnorthside.com/plan-your-visit) | Schedule and location, then FAQs and arrival steps. | Arrival 34 words; worship duration and flow 28; clothing 35; kids and pre-registration 77 across two paragraphs. |
| [Salem Lutheran](https://salem4u.com/new-here/) | Welcome and practical Sunday cues, then common questions. | Service experience 58; parking 30; children 31; clothing 27. |
| [Kearney First United Methodist](https://www.kearneyfirstumc.org/visit) | Service choices near the top, then common questions. | Dress 12; service expectations 44; modern versus traditional comparison 72 total; nursery 21. |
| [Cedarcrest](https://cedarcrestchurch.com/visit/) | Invitation and expectations, then FAQ answers by visitor need. | Clothing 30; typical worship 18; kids 24; youth 41. |
| [Church of the Open Door](https://opendoor.tv/plan-your-visit/) | Newcomer welcome and location choice, with practical FAQs. | Clothing 24; typical worship 49; kids 33; youth 38; giving explanation 78. |
| [Shepherd of the Hills](https://sothlansing.org/visit) | Gathering choices, then sections for worship and family logistics. | Worship 33; children and quiet-room options 41. |
| [Fresh Encounter Church Harlan](https://fecharlan.org/visit) | A summary of the worship experience alongside a Sunday timeline and location details. | Worship and atmosphere 77; Sunday timeline about 35 words, including time labels. |
| [Vriesland Church](https://www.vrieslandchurch.org/about-us) | The About page houses the visit information, followed by beliefs. | Service format and duration about 36; dress 24; parking and access 42; nursery and dismissal 63. |
| [Hope Church](https://www.hopechurchsc.org/what-to-expect) | Time and address, attire, arrival, kids, service flow, directions and contact. | Dress about 23; café orientation 15; kids and check-in 41; service sequence and duration 72. |

A short entry point can also hand the visitor off to a fuller answer. [First Baptist New Orleans](https://www.fbno.org/) uses a roughly 32-word homepage visit introduction with a separate visit action. Keep that kind of handoff distinct from a complete visit destination when comparing length.

## Coverage added in the second pass

| Copy block | What the example made concrete |
|---|---|
| Sunday timeline and age-specific transitions | FEC Harlan separates the start of family worship from children’s dismissal and service end. It describes nursery ages separately from the children who start with their families, and explains the option to stay together. [FEC Harlan Visit](https://fecharlan.org/visit) |
| Participation and what happens afterward | FEC Harlan and Hope address concerns about being singled out. First Church Evanston explains what to do during the offering and communion, then gives a specific place to meet someone after worship. [FEC Harlan Visit](https://fecharlan.org/visit) · [Hope What to Expect](https://www.hopechurchsc.org/what-to-expect) · [First Church Evanston Plan a Visit](https://faithatfirst.org/welcome/plan-a-visit/) |
| Travel beyond the main parking lot | Evanston names nearby transit stops, parking alternatives, an accessible entrance, and a drop-off lane. Northside names which service has ASL interpretation. [First Church Evanston Plan a Visit](https://faithatfirst.org/welcome/plan-a-visit/) · [Northside Plan Your Visit](https://www.ccnorthside.com/plan-your-visit) |
| Temporary arrivals and quiet spaces | Shepherd of the Hills places a temporary construction notice near its visit information and gives specific arrival landmarks and a location for its quiet room. [Shepherd of the Hills Visit](https://sothlansing.org/visit) |
| Family pre-registration | Northside explains that pre-registration can speed check-in alongside physical directions to the check-in desk. Cedarcrest adds an optional arrival notification and explains the visit experience separately. [Northside Plan Your Visit](https://www.ccnorthside.com/plan-your-visit) · [Cedarcrest Plan Your Visit](https://cedarcrestchurch.com/visit/) |

## Patterns to carry into the generic copy

- Make timing and location easy to find. Real sites move supporting details between sections and FAQs, so choose the order that helps a first-time visitor act.
- Short, concrete answers are common. Keep directions, clothing, and a simple family answer brief. Give more room to comparing services, kids’ check-in, and participation instructions when the process warrants it.
- Keep alternatives in the template. Families together, nursery or kids’ programs, and multiple services need different wording. Only include the version the church confirms.
- Use the [fill-in copy template](copy-template.md) to compose the page. Use the [first-visit checklist](../../../playbook/05-page-planning.md#first-visit-questions-to-answer) to verify whether answers serve the visitor.

## How those observations inform the wireframe

- **Make the visit decision prominent.** Northside puts service times, accessibility for a specific gathering, and the address ahead of its FAQ. The template puts the invitation, schedule, and directions together before the longer answers. [Northside](https://www.ccnorthside.com/plan-your-visit)
- **Group information by when people need it.** Salem groups practical arrival tips before its common questions. FEC Harlan combines schedule and parking guidance and gives family logistics a dedicated section. The template uses a split opening and then bands for arrival, worship and children, and before or after the visit. [Salem](https://salem4u.com/new-here/) · [FEC Harlan](https://fecharlan.org/visit)
- **Give images a job.** FEC Harlan uses a parking map to help orient visitors. The grayscale template reserves one optional image slot for recognition or wayfinding. A church can use a photo, map, or leave the slot out. [FEC Harlan](https://fecharlan.org/visit)

### Responsive layout check

Rendered spot checks at 390 and 1280 CSS pixels informed these choices. Placement varies with the viewport, content, and loading state. These observations describe hierarchy and do not establish visitor outcomes.

| Example | What the layout does | What to borrow |
|---|---|---|
| [Shepherd of the Hills](https://sothlansing.org/visit) | Places gathering choices and Directions near the top at both widths, with a fuller schedule below. | Put the facts and primary action high enough that someone can act before reading the rest. |
| [FEC Harlan](https://fecharlan.org/visit) | Offers early jumps to What to Expect and Kids & Family. The fuller schedule comes after welcome and experience sections. | Use jump links on a longer page. Put the schedule and directions before those links so they stay easy to reach. |
| [Northside](https://www.ccnorthside.com/plan-your-visit) | Leads with an expansive welcome, then times and location. Its later arrival modules show the first stop and kids check-in. | Borrow the concrete arrival grouping. Keep the schedule in the opening layout instead of beneath a full-height welcome. |
| [Salem](https://salem4u.com/new-here/) | Places a short arrival walkthrough before its common questions. | Lead the detailed content with arrival instructions. Use FAQs for secondary detail. |
| [Cedarcrest](https://cedarcrestchurch.com/visit/) and [Open Door](https://opendoor.tv/plan-your-visit/) | Give the optional visit notification meaningful placement. Open Door also guides visitors toward a campus choice. | Add a campus chooser when the details genuinely differ. Keep any notification form secondary to finding the time and directions. |
