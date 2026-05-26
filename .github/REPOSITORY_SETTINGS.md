# ⚙️ Professional GitHub Repository Setup Guide

To set up this repository professionally and secure the codebase for open-source contributions, follow these configuration steps in your GitHub Repository settings page:

---

## 🔒 1. Main Branch Protection Rules

Branch protection rules prevent developers from accidentally pushing broken code directly to production or overriding the repository history.

### How to Configure:
1. Navigate to your repository on GitHub: `https://github.com/atiqisrak/ai-claude-pm`.
2. Click on the **Settings** tab in the top navigation bar.
3. In the left-hand sidebar, select **Branches** (under *Code and automation*).
4. Click the **Add branch protection rule** button.
5. In the **Branch name pattern** field, type: `main`.
6. Configure the following rules:
   - **Require a pull request before merging**: 
     - Check this box to force all changes through pull requests.
     - Check **Require approvals** and set *Required number of approvals before merging* to **1**.
     - Check **Dismiss stale pull request approvals when new commits are pushed** (prevents outdated reviews from passing).
   - **Require status checks to pass before merging**:
     - Check this box to ensure automated tests (like our Pull Request Lint action) pass before code is merged.
     - Search for and check `Lint Code` (once the GitHub action has run at least once).
   - **Require conversation resolution before merging**:
     - Check this box to ensure all review comments are resolved before merging.
   - **Block force pushes**:
     - Check this box to prevent developers from overriding history on the `main` branch.
   - **Require linear history**:
     - Check this box if you want to enforce merge commits or squashing to keep the git history clean.
7. Click the **Create** button at the bottom of the page.

---

## 🛠️ 2. GitHub Repository Rulesets (Modern Alternative)

GitHub Rulesets are a modern, flexible way to manage branch protection across multiple branches. If you prefer rulesets over traditional branch protection:

1. Under **Settings** -> **Rules** (in the sidebar), select **Rulesets**.
2. Click **New ruleset** -> **New branch ruleset**.
3. Name the ruleset: `main branch protection`.
4. Set **Enforcement status** to **Active**.
5. Under **Target branches**, click *Add target* -> *Include default branch* (or specify `main`).
6. Under **Rules**:
   - Check **Restrict deletions** (prevents deleting the main branch).
   - Check **Restrict updates** (select *Block force pushes*).
   - Check **Require a pull request before merging** (Require approvals = 1).
   - Check **Require status checks to pass** (add your workflows).

---

## 🛡️ 3. Code Security & Analysis Configurations

Enable automatic monitoring of security flaws, exposed credentials, and dependencies.

1. Navigate to **Settings** -> **Code security and analysis** (in the sidebar).
2. Configure the following features:
   - **Dependabot alerts**: Click **Enable** (notifies you of vulnerable npm dependencies if added in the future).
   - **Dependabot security updates**: Click **Enable** (automatically creates PRs to fix vulnerable dependencies).
   - **Secret scanning**: Click **Enable** (scans commits for accidentally committed credentials, API keys, or certificates).
   - **Secret scanning - Push protection**: Click **Enable** (prevents pushing commits containing secrets to GitHub in the first place).

---

## 🤖 4. Automated Actions Setup

We have set up an automated lint workflow in `.github/workflows/lint.yml` that triggers on all pull requests targeting the `main` branch.
This check checks for syntax errors in your HTML, CSS, and JS files. If the check fails, the Pull Request cannot be merged if "Require status checks to pass before merging" is enabled.
