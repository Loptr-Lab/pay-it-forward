# PLAY IT FORWARD

An interactive, accessible music-fan adventure platform. **NOT A TOY is the proposed pilot test** for the PLAY IT FORWARD tour-companion/adventure format. The pilot is a concept only: artist participation, tour dates, venues, and permissions are not confirmed.

## Licensing

- **Code:** MIT License (see [LICENSE](./LICENSE)).
- **Project text and original adventure materials:** not automatically covered by the MIT license; all rights reserved unless a separate license is explicitly stated.
- **Artist names, music, photographs, logos, tour information, and third-party materials:** remain with their respective rights holders and are not licensed by this repository.

## Local development

- Node.js 20.9+
- `npm install`
- `npm run dev`

## Project principles

- Accessible, keyboard-first, screen-reader-friendly experiences
- Self-paced participation; no timers, pressure, or required purchases
- Remote participation and creative alternatives
- Privacy-conscious: no accounts or analytics in the initial MVP
- Official links only for music and tour information
- Preserve partner/artist permission boundaries

## Pilot test: NOT A TOY

The first proposed adventure pack tests the concept with a NOT A TOY tour companion: optional pre-show listening/discovery, city exploration prompts, show-day accessibility-aware choices, and post-show reflection/share prompts. No tour itinerary or official artist participation is represented.

## MVP

Landing page, adventure selector, sample city quest, music discovery prompts, and PLAY IT FORWARD event page.

## Status

Scaffold and initial prototype in progress. No official endorsement or integration is implied.

### Repairing Babel (Wolf’s Tavern prototype)

The existing Wolf’s Tavern sigil scene in *The Exit Is Still Open* contains one optional fiction-based Spanish exercise. It uses the same route and choices: translation is the default, guided practice questions how the wording changes, and Spanish immersion hides English until requested. The player can leave normally without answering. It has no score, personal inputs, audio, network calls, or persistence, and Spanish cues carry language tags. Browser coverage for keyboard opening, help, normal exit and re-entry lives in `scripts/test-exit-layout.cjs`. A native iPad VoiceOver session is still needed to verify pronunciation and controls.

Related review work: [Training PR #102](https://github.com/Loptr-Lab/training/pull/102).
