# Nyayshakti Charitable Trust

The files of https://nyayshakti.org, the website of Nyayshakti Charitable Trust, Delhi.

Where rights change lives.

## What is finalised stays

A new update may add or correct. It may never take away a page, a line, a picture, a film or a decision that was approved earlier.

Before every change goes live, run `node .github/keep/keep.js`. It compares the website with the last approved version and with the list of decisions in `.github/keep/finalised.json`. If it says STOP, do not publish. A line may go only when Adv. Anuj Kumar Dhaka has said yes to it, and then it is written in `.github/keep/allowed.json` with the date. When he approves a new version, run `node .github/keep/keep.js --approve` and commit `approved.txt`.

GitHub runs the same check after every change and marks it with a red cross if something finalised is missing.

## What updates by itself

Twice every morning, at about 6:40 and 9:55 India time, GitHub reads the public pages of the 12 Delhi district courts and refreshes `data/courts.json`: changes of judge and room, new lists of video links, judges on leave (names and dates only) and the newest rosters. The last report is in `.github/courts/report.md`.

The same job opens the official links on the pages for advocates and notes the day each one last answered (`data/links.json`). Links that need a look are listed in `.github/courts/links.md`.

New notices are read from the Supreme Court, the Delhi High Court, the district courts, NALSA, DSLSA and the Bar Council of Delhi (`data/notices.json`; what was new and what was left out is in `.github/courts/notices.md`). `data/added.json` is kept by hand: Bar Council of India items, Hindi titles, and items to hold back.

## Search

Every page has a Search button (`search.js`). It looks through `data/search.json`, which `.github/courts/search.js` makes from the pages themselves each time the court job runs, so new pages and new words are found without extra work. A new page needs the button in its header (`data-search`) and the `/search.js` script, like the other pages. The everyday words that lead to each page are the list `K` in `.github/courts/search.js`. Only words from that list are counted, never names or anything else.

To read the courts at any other time, open Actions, choose "Read the court pages", and press Run workflow.

Contact: Nyayshaktiforall@gmail.com
