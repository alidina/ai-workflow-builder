# AI Workflow Builder

AI Workflow Builder is a practical, privacy-friendly front-end tool that helps non-technical professionals turn a repetitive workplace task into a structured AI-supported workflow plan.

## Why it was built

Many people use AI for one-off tasks, but the bigger opportunity is improving repeated manual work. This tool helps visitors think through where AI can support a workflow, where humans should stay in control, and what privacy or data safeguards are needed.

It was designed for visitors on aneeshalidina.com and as a demonstration of applied AI workflow thinking for interviews.

## Features

- Browser-only workflow planning tool
- No AI API, backend, analytics, tracking or data storage
- Form-based workflow assessment for non-technical users
- Suitability score: Low, Medium or High
- Tailored guidance based on task frequency, tools, data risk, approval needs and team role
- Recommended prompt examples with copy buttons
- Human review and privacy checklist
- Five-stage automation maturity pathway
- Print / Save as PDF button
- Reset button
- Responsive, accessible, keyboard-friendly design
- Safe display of user input using browser DOM methods rather than raw HTML injection
- WordPress Custom HTML version included

## How to use locally

Open `index.html` directly in a browser.

You can also serve the folder with any simple local web server, but that is optional because the project uses only static HTML, CSS and JavaScript.

## How to publish with GitHub Pages

1. Create a new GitHub repository.
2. Upload the contents of the `ai-workflow-builder` folder.
3. In the repository, go to **Settings**.
4. Open **Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select the branch that contains `index.html`, usually `main`.
7. Select the root folder and save.
8. GitHub will provide a public Pages URL after deployment.

## How to add it to WordPress

1. Open `wordpress-custom-html-version.html`.
2. Copy the full contents of the file.
3. In WordPress, add a **Custom HTML** block to the target page.
4. Paste the copied code into the block.
5. Preview the page and publish when ready.

The WordPress version uses the wrapper ID `#ai-workflow-builder` so its CSS is scoped to the tool and should not affect the rest of the site.

## Privacy note

AI Workflow Builder runs entirely in the browser. It does not use an AI API, does not send form entries anywhere, does not store user data, does not use cookies, and does not include tracking, analytics or external scripts.

Users should still avoid entering confidential, personal or sensitive information into any public webpage unless they are comfortable doing so. The tool is educational and does not replace workplace policy, legal advice, data protection review or human judgement.

## Limitations of version 1

- The tool uses rule-based guidance rather than real AI generation.
- It does not save or export editable project files.
- It does not connect to workplace systems.
- It cannot verify a user's organisational policies.
- The suitability score is a simple planning aid, not a formal risk assessment.

## Possible future improvements

- Add downloadable text or Markdown export.
- Add optional local-only browser storage controlled by the user.
- Add more detailed role-specific workflow examples.
- Add industry-specific privacy guidance.
- Add a visual workflow map.
- Add more advanced scoring and branching questions.
- Add translations and localisation.
