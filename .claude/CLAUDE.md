# Rules for every change to nyayshakti.org

1. Ask Adv. Anuj Kumar Dhaka everything before a change goes live. Only the daily court data may refresh by itself, under the rules he has set.
2. A new update must never remove or undo what was finalised earlier. Add to it; do not replace it.
3. Start from the newest files: `git pull --ff-only origin main`. Never publish from an older copy or an old build folder.
4. Before every push run `node .github/keep/keep.js`. If it says STOP, do not push. Put the lost thing back, or ask him.
5. A line may go only after his yes. Then write it in `.github/keep/allowed.json` with the page, the first words, the date and why.
6. When he finalises something new, add it to `.github/keep/finalised.json`, and after the push run `node .github/keep/keep.js --approve` and commit `approved.txt`.
7. This repository is public. No client names or case details, no private papers, no passwords, and no photo in which a child can be recognised.
8. He alone checks the law. New legal words wait for his yes.
