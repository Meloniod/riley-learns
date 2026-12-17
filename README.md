# Riley Learns

A game-first digital literacy adventure for learners aged **5–14**. Riley is a friendly fox guide who helps learners build confidence through short missions, practice and discovery.

## Product direction
- **Audience:** Ages 5–14, with adaptable bands: 5–7, 8–10 and 11–14.
- **Experience:** Mostly games and adventures, with short explanations and supportive feedback.
- **Learning principle:** Accuracy and understanding before speed. Encourage retries; never shame mistakes.
- **First release:** Responsive browser experience with local progress storage. No account or backend required.

## Curriculum map
| Trail | What learners practise |
|---|---|
| Typing | Key recognition, letter and word practice, sentence copying, accuracy and later fluency |
| Computer basics | Hardware, software, input/output devices, operating systems, files and folders |
| Digital creativity | Creating and organising documents, presentations and simple digital projects |
| Online safety | Personal information, trusted adults, passwords, respectful behaviour, suspicious messages and scams |
| Media literacy | Facts vs opinions, source checking, advertising, misinformation and manipulated media |
| AI & coding | AI capabilities and limitations, verification, patterns, sequencing, algorithms and debugging |

## Learning progression
1. **Little Explorers (5–7):** recognise devices and keys, match computer parts, follow simple sequences and practise safe-sharing basics.
2. **Curious Creators (8–10):** type words and sentences, organise files, understand privacy, evaluate simple claims and build logical instructions.
3. **Digital Trailblazers (11–14):** improve typing fluency, troubleshoot, assess sources, recognise scams, understand AI limitations and reason about algorithms.

Age bands are starting points, not assumptions about ability. Add placement missions and per-skill progression in the next iteration.

## Activity formats
- **Typing missions:** copy a prompt and receive character and accuracy feedback. Speed should only become a goal after accuracy is consistent.
- **Pick the answer:** scenario-based multiple choice with explanations after submission.
- **Match the pairs:** tap-to-match device parts, concepts and definitions.

## Current foundation
- Next.js 15, React 19, TypeScript and Tailwind CSS 4.
- Responsive adventure dashboard with six skill trails.
- Age-band filtering and 12 starter missions.
- Playable typing, quiz and matching activities.
- Stars, badges, completed missions and best typing accuracy.
- Progress stored in the browser using localStorage.

## Run locally
Install dependencies with npm install, then run npm run dev. Open http://localhost:3000.

## Next milestones
1. Add a placement quest and per-skill adaptive difficulty.
2. Expand each trail into a sequenced bank of reviewed activities.
3. Add richer typing metrics (correct characters, errors, consistency and optional WPM).
4. Add audio instructions, keyboard navigation and accessibility testing.
5. Add parent/teacher profiles and cloud sync only when needed, with child privacy and consent designed in from the start.

## Child-safety and privacy
The starter app does not request a child's name, email, location or other personal information. Progress stays in the current browser. Any future accounts, analytics, sharing or social features require a child-appropriate privacy review and adult controls.
