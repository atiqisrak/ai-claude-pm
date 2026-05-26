# 🚀 ai-claude-pm (v0.2.0)

[![GitHub Repository](https://img.shields.io/badge/GitHub-ai--claude--pm-181717?style=for-the-badge&logo=github)](https://github.com/atiqisrak/ai-claude-pm)
[![Portfolio](https://img.shields.io/badge/Portfolio-atiqisrak.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://atiqisrak.vercel.app/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://github.com/atiqisrak/ai-claude-pm/blob/main/LICENSE)
[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-Donate-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://www.buymeacoffee.com/atiqisrak)

`ai-claude-pm` is a premium, interactive Bento-styled PM Skills Cheatsheet designed to help Product Managers instantly activate advanced frameworks and slash command workflows within Claude or other Large Language Models (LLMs). 

Built as a lightweight, lightning-fast static web app, this tool acts as a copy-to-clipboard repository of structured PM skills, methodologies (e.g., JTBD, RICE, OKRs, Shape Up, PLG, A/B Testing), and compound workflows.

---

## ✨ Features

- **⚡ Instant Copy-to-Clipboard**: Click any skill card to copy its prompt command immediately. Card action indicators flash to confirm copying.
- **🔍 Real-Time Fuzzy Search**: Find skills, use cases, authors, or tags instantly as you type. Keywords are highlighted in real-time.
- **🎨 Bento Grid Layout**: Premium, responsive dashboard layout featuring a sleek design system with 3D tilting card effects.
- **🌙 Dynamic Dark Theme**: Toggle between Light and Dark mode seamlessly. Theme state is saved in the browser (`localStorage`).
- **📱 Fully Responsive**: Optimized for desktop, tablet, and mobile viewing with a collapsible sidebar and responsive grids.
- **🔄 Slash Commands**: Pre-packaged compound workflows that chain multiple frameworks together (e.g. `/write-prd`, `/validate-idea`, `/competitive-intel`).

---

## 🛠️ Tech Stack

- **Core Structure**: Semantic HTML5.
- **Aesthetics & Styling**: Vanilla CSS3 using custom properties (design tokens), flexbox, grid, glassmorphic navigations, parallax orbs, and interactive micro-animations.
- **Logic & Functionality**: Vanilla ES6+ JavaScript. No third-party frameworks, libraries, or dependencies required.
- **Typography & Icons**: [Urbanist](https://fonts.google.com/specimen/Urbanist) Google Font & [Phosphor Icons](https://phosphoricons.com/).

---

## 📂 Repository Structure

The project code is separated into dedicated files to ensure clean separation of concerns and maintainability:

```text
ai-claude-pm/
├── index.html          # Entrypoint HTML containing layout & DOM structure
├── style.css           # Styling rules, design tokens, light/dark themes, and media queries
├── script.js           # Interactive logic, copy utilities, search filtering, and the skills dataset
├── README.md           # Repository documentation & roadmap
├── LICENSE             # MIT License
└── CONTRIBUTING.md     # Contribution guidelines & schema definitions
```

---

## 🚀 Quick Start / Local Running

Since `ai-claude-pm` is built entirely on native web standards, you can run it locally without installing any node modules or dependencies.

### Option 1: Just Double Click
Open the root directory and double click [index.html](file:///Users/atiqisrak/myspace/Web_Projects/ai-claude-pm/index.html) to run the app directly in your browser.

### Option 2: Run a Simple Local Server
To run with a local server environment (recommended for local development):

**Using Python:**
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000` in your web browser.

**Using Node (npx):**
```bash
npx serve .
```
Then open `http://localhost:3000` in your web browser.

---

## 🔮 Future Improvements & Web Service Roadmap

We plan to scale this cheatsheet into a more powerful, interactive web service. Here are the planned improvements:

### 1. 🛠️ Custom Prompt & Skill Builder
- Allow PMs to add, edit, or delete skills directly from the user interface.
- Provide a form to input Title, Category, Author, Description, and Prompt, which will generate a custom card.
- Save custom skills in the user's browser via `localStorage` or sync them to an external database.

### 2. 💬 In-App AI Chat Integration (Claude API)
- Embed an inline chat sandbox powered by the Anthropic Claude API.
- Allow users to click a card to load the framework prompt and immediately start chatting with Claude in a side drawer, removing the need to copy-paste.

### 3. 📤 Export, Share, and Sync Templates
- Allow exporting custom skill sets as JSON config files or Markdown cheatsheet documents.
- Generate shareable links (e.g., `ai-claude-pm/share/custom-set-id`) to share curated prompt sets with product teams or engineering departments.

### 4. 📴 Progressive Web App (PWA) & Offline Support
- Add a Service Worker to cache all pages, styles, fonts, and script bundles.
- Make the cheatsheet installable on desktop and mobile home screens for fast, offline access when traveling or working with limited internet connection.

### 5. 📊 Copy Analytics & Recommendations
- Track copy events locally to identify the user's most frequently used prompts.
- Recommend popular frameworks in a dynamic "Most Used" or "Trending" bento grid.

### 6. 🧠 Dynamic Search Indexing & Synonyms
- Expand the search indexer using a lightweight search algorithm (e.g., MiniSearch or custom fuzzy matching).
- Enable semantic lookup and search synonyms (e.g., searching for "agile" will automatically surface "Shape Up" or "Scrum").

---

## 💖 Support & Sponsorship

If you find `ai-claude-pm` useful for your product management workflow, please consider buying me a coffee! Your support helps keep this tool updated with new frameworks and slash commands.

<a href="https://www.buymeacoffee.com/atiqisrak" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" style="height: 60px !important;width: 217px !important;" ></a>

---

## 🙏 Credits & Acknowledgments

This platform's structured product management prompt skills and slash commands are based on the excellent work from the open-source [pmprompt/claude-plugin-product-management](https://github.com/pmprompt/claude-plugin-product-management) repository. We are grateful to the creators for their contributions to the PM community!

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](file:///Users/atiqisrak/myspace/Web_Projects/ai-claude-pm/LICENSE) file for details.
