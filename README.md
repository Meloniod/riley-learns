# Riley Learns

Riley Learns is an open-access, game-first digital literacy playground for ages **5–14**. Anyone can explore without registering. Learners can choose quick standalone games or guided journeys that connect related skills. All in the name of learning and fun.

## Learning modes
- **Games:** choose any available activity and play immediately.
- **Journeys:** follow a curated route through related activities, with progress through the route shown along the way.
- **Optional progress:** anonymous visitors can play freely. The current starter saves progress locally in the browser. Optional UUID + username + password profiles for cross-device goal tracking are a separate authentication milestone; never store raw passwords in browser storage.

## Curriculum
- Typing: key recognition, words, sentences, accuracy and fluency.
- Computer basics: hardware, software, devices, files and folders.
- Digital creativity: creating and organising digital work.
- Online safety: privacy, passwords, respectful behaviour and scam awareness.
- Media literacy: facts, opinions and checking information.
- AI & coding: AI limitations, verification, patterns, sequencing and algorithms.

## Journeys
1. Keyboard Confidence
2. Computer Explorer
3. Safe & Smart Online
4. Digital Detective
5. Logic Lab

Age bands are starting points, not limits on ability. The first release provides a starter mission bank; add more reviewed content and adaptive placement in later iterations.

## Technical foundation
Next.js 15, React 19, TypeScript and Tailwind CSS 4. Progress is stored locally and no account, personal data or backend is required to play.

## Run locally
```bash
npm install
npm run dev
```

## Privacy baseline
No registration wall, no child's email or location required, and no public profiles or social features. Local progress stays in the browser on the current device. Cloud profiles require a separate backend/auth setup with secure password handling, row-level access controls, deletion and recovery flows, and child-appropriate privacy review.
