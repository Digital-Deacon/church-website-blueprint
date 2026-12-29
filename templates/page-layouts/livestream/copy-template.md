# Livestream copy template

Use this page for the act of watching a scheduled gathering. Link to it from Watch / Listen, where people can also browse the media library. The [FEC Harlan livestream](https://fecharlan.org/stream) gives the player the main area and keeps replay and participation options beside it.

## Opening and player

### [Watch worship live / Join us live]

> **[Day] at [time] [time zone]**  
> Join [the specific gathering that streams] from wherever you are.

**[Embedded player]** → [approved provider embed or native platform player]

**[Open the livestream on provider name]** → [stable stream destination, if available]

Confirm which gathering streams, the time zone, whether the provider offers a native player or approved embed, and where viewers should go if the player fails. If the church has provider playback only, place the direct action in the primary area. Use a verified live status if the platform supplies it. Between gatherings, keep the schedule and replay route visible.

## When the stream is off-air

### [Livestream is between services / No broadcast scheduled]

> [State what can be played now, such as: You can catch up on our most recent Sunday gathering.]

**[Watch the latest full service]** → [current recording]

For churches with an archive, offer **[Browse full service replays]** and **[Browse sermon videos]** beside the player. Keep the external livestream link available when the viewer needs another way to open the broadcast.

Use the actual format names. A single maintained replay link can be enough. Ask who maintains it and where a viewer should go if the latest replay has yet to be posted.

## Next steps card

### Take a next step

> [One sentence inviting online viewers to ask for prayer, connect, or join in person.]

- **[Request prayer]** → [monitored prayer route]
- **[Give]** → [Give page]
- **[Find your next step]** → [Next Steps page]
- **[Plan a visit]** → [first-visit guide]

Keep confirmed routes only. Use the approved prayer process and an action label that describes the destination.

## Review before launch

Check playback and the backup destination during a stream and between gatherings. Confirm whether the player stays useful off-air, where recordings appear, and who can update the schedule if it changes. Test the page on a phone, including keyboard access to the player and the actions beside it.

The [Diakonos example](example.json) uses a fictional provider link. To preview a verified embed, set `stream.embedUrl` to its HTTPS embed URL and give it a meaningful `stream.playerTitle`. Without an embed, the wireframe starts with the provider link. Set `stream.state` to `off-air` only when the example or implementation represents that state. The explicit off-air state takes precedence over an embed. Use a verified replay or archive as the main action when available. With neither, show the schedule and a real provider or help link without promising a recording. Provide `stream.link` for direct playback or `stream.recovery` for a verified help route when an embed is unavailable. Use a label such as “Find the latest full service” when the destination requires another click to play. On a platform with its own player, use the platform’s player in the same layout slot.

## Finished wireframe

Show an off-air screen in review so everyone can see what a viewer encounters between broadcasts. Keep its status accurate in production and give the off-air information one place near the player.
