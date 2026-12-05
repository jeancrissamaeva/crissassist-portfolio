# CrissAssist — Technical & Digital Operations Portfolio

> **Thoughtful support. Exceptional execution.**  
> `Support • Automate • Build`

A clean, responsive portfolio and interactive service showcase for **CrissAssist**, a Technical and Digital Operations Virtual Assistant practice focused on workflow automation, technical support, and modern web solutions.

---

## Key Features

- **Editorial Studio Hero**: Asymmetric split layout featuring the CrissAssist CA emblem, availability status, value proposition, and supported partner strip over a subtle architectural grid.
- **Interactive Operations Console (`criss-assist-ops.exe`)**: Live sample task queue where visitors can toggle task states (`Done` / `In Progress`), queue additional operations tasks, and view real-time reclaimed time and efficiency metrics.
- **Service Pillars**: Detailed breakdowns of **Technical Support**, **Workflow Automation**, and **Website Development**, linked directly to pre-select the corresponding interest in the inquiry form.
- **4-Stage Collaboration Timeline**: Interactive `01 Discover`, `02 Plan`, `03 Execute`, and `04 Review` workflow with stage-specific deliverables and cadence details.
- **Filterable Toolchain**: Categorized platform expertise across Development, Automation & Data, Collaboration, Technical Operations, Environments, and AI-Assisted workflows.
- **3-Step Client-Fit Assessment Quiz**: Guided questionnaire that recommends an ideal CrissAssist engagement tier and pre-fills the contact form.
- **Light, Dark & System Themes**: Accessible dual-theme styling aligned with the CrissAssist Brand Board (`#426B8C`, `#A8C2D7`, `#26394B`) and typography (`Manrope`, `Inter`, `IBM Plex Mono`).

---

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite (`base: './'` for seamless GitHub Pages subpath hosting)
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Deployment**: GitHub Actions + GitHub Pages (`./dist`)

---

## Local Development

### Prerequisites

- Node.js `20+` (Node `22` recommended)
- npm `10+`

### Setup & Run

```bash
# 1. Install dependencies
npm install --legacy-peer-deps

# 2. Start local dev server on port 3000
npm run dev

# 3. Run TypeScript type checks
npm run lint

# 4. Build production bundle into ./dist
npm run build

# 5. Preview the production build locally
npm run preview
```

---

## Deploying to GitHub Pages

This repository includes a pre-configured GitHub Actions workflow at `.github/workflows/deploy.yml` that installs dependencies with `npm install --legacy-peer-deps`, type-checks, builds the Vite bundle into `./dist`, and deploys automatically to GitHub Pages.

### One-Time Repository Setup

1. Push this repository to GitHub with `main` as the default branch.
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Push a commit to `main` (or click **Actions → Deploy CrissAssist Portfolio to GitHub Pages → Run workflow**).
5. Once the `build` and `deploy` jobs finish, your live site URL will appear in the workflow summary and under **Settings → Pages**.

---

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Pages build & deploy workflow
├── public/
│   ├── .nojekyll                  # Prevents Jekyll processing on GitHub Pages
│   └── assets/aistudio/           # Brand logo and background assets
├── src/
│   ├── components/                # Modular UI sections & navigation
│   ├── data/portfolioData.ts      # Structured services, toolchain & quiz logic
│   ├── App.tsx                    # Root layout, theme state & scroll-spy
│   ├── index.css                  # Tailwind v4 tokens & architectural grid styles
│   └── main.tsx                   # React entry point
├── index.html                     # Document metadata & Google Fonts
├── package.json
└── vite.config.ts                 # Configured with base: './' for GitHub Pages
```

---

## Brand Identity

| Element | Specification |
| --- | --- |
| Primary Steel Blue | `#426B8C` |
| Soft Sky Blue | `#A8C2D7` |
| Deep Slate Navy | `#26394B` |
| Headings | `Manrope` |
| Body Copy | `Inter` |
| Mono Accents | `IBM Plex Mono` |

---

## License

MIT / Portfolio Showcase — © CrissAssist.
