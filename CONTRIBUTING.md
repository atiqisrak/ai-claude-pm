# Contributing to ai-claude-pm

First off, thank you for taking the time to contribute to `ai-claude-pm`! We welcome contributions to expand our PM skills library, add new slash commands, and improve the user interface.

Please follow these guidelines to make the contribution process smooth and effective.

---

## How Can I Contribute?

### 1. Adding New PM Skills
If you have a framework or prompt that you find yourself copying frequently into Claude, you can add it to the `SKILLS` array inside `script.js`.

To add a new skill, append a new object to the `SKILLS` array using the following schema:

```javascript
{
  id: 'unique-skill-id',        // lowercase-dashed-string
  name: 'skill-name',          // The label visible on the card (usually matching the ID)
  cat: 'core',                 // Category: 'core', 'strategy', 'growth', 'research', or 'people'
  icon: 'ph-file-text',        // Phosphor icon class (e.g. ph-target, ph-flask, ph-users)
  copy: 'Use the unique-skill-id skill', // The exact prompt or command copied to the clipboard
  desc: 'Detailed description...', // 1-2 sentence description of what the skill does
  when: 'Condition 1 · Condition 2', // Bullets separated by middle dots (·) outlining when to use it
  author: 'Author Name',       // Original author/framework creator (e.g., Teresa Torres)
  tags: ['tag1', 'tag2']       // Array of tags for live search indexing
}
```

### 2. Adding New Slash Commands
Slash commands represent compound workflows that chain multiple skills together. Add these to the `COMMANDS` array in `script.js`:

```javascript
{
  id: 'command-name',          // lowercase-dashed-string (exclude the '/')
  name: '/command-name',       // Command name with a slash prefix (e.g., /write-prd)
  icon: 'ph-file-plus',        // Phosphor icon class
  copy: '/command-name ',      // The exact text copied to the clipboard (include trailing space)
  desc: 'Workflow description...', // Description of the compound workflow
  chains: 'skill-1 + skill-2', // Which skills this command combines
  example: '/command-name example input', // Example usage string
  tags: ['tag1', 'tag2']       // Search index tags
}
```

### 3. Improving UI/UX or Logic
We want to keep the application lightweight, fast, and beautiful:
- **HTML**: Keep it semantic and structured. Avoid nested containers where possible.
- **CSS**: Write styles in `style.css`. Use CSS custom properties (design tokens) at the `:root` level for spacing, sizing, shadows, and colors to preserve light/dark theme consistency. Avoid ad-hoc values.
- **JS**: Keep scripts native and clean. Do not add external framework dependencies (like jQuery or Lodash). Use modern ES6+ paradigms.

---

## Pull Request Checklist

Before submitting a Pull Request, please ensure:
1. Your code runs locally without syntax errors.
2. New cards render correctly in both **Light and Dark themes**.
3. Search filtering matches your new card's name, description, and tags.
4. Clicking your card successfully copies the prompt command to the clipboard.
5. The responsive layout is not broken.
