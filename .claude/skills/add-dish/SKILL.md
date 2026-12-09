---
name: add-dish
description: Add a dish to the Christmas menu in src/data/menu.json, with an English name and a short, warm Japanese description. Use when Avi says /add-dish or asks to add a dish to the menu.
argument-hint: "[dish name] [course]"
---

# Add a dish

Add one dish to `src/data/menu.json`. Touch no other file.

## 1. Get the details
From the arguments or the request, find:
- **Dish name** in English (required)
- **Course**, matching a course `name` in menu.json (e.g. Starters, Mains, Desserts)
- Anything Avi said about it: ingredients, where it's from, vegetarian, etc.

If the name or the course is missing or unclear, ask one short question and wait.
If the course doesn't exist yet, ask before creating it (it needs a name, a Japanese name `jp`,
and optionally an `icon`, which must be one of `momo`, `roast`, `cake`).

## 2. Write the Japanese description
- 1–2 sentences, under about 40 characters each
- Warm and polite (です/ます), like a host talking to a guest at the table
- Say what it is plus one inviting detail (how it's made, how to eat it, why it's special)
- No emoji, no hype words (最高, 絶品)
- Example: `ネパールの蒸し餃子です。トマトとごまのアチャールをつけてどうぞ。`

## 3. Optional fields (only if they fit)
- `jp`: the dish name in Japanese so guests can read it, usually katakana (`Fried Chicken` → `フライドチキン`). Add it to every dish.
- Drinks get no `description`, only `name` and `jp` (keep `jp` short: the Drinks course uses `layout: "table"`, a two-column list).
- `tag`: a short Japanese label, e.g. `ベジ`, `ネパール`, `ピリ辛`
- `highlight: true`: the mustard marker. Use for at most one dish per course,
  and only if Avi calls it a signature or favorite dish.

## 4. Edit menu.json
- Append the dish to the end of the course's `dishes` array, unless Avi says where
- Give it an `id`: the English name in lowercase kebab-case (`Chicken Momo` → `chicken-momo`).
  It must be unique, and never change it later: guests' saved hearts are keyed by it.
- Keep the existing 2-space formatting and field order: `id`, `name`, `jp`, `description`, `tag`, `highlight`
- Don't add a dish whose name is already in the menu. Point out the duplicate instead.

## 5. Check and report
- Run `npm run build` (source nvm first: `source ~/.nvm/nvm.sh`) to catch JSON or type errors
- Show Avi only the added lines, plus the Japanese description with a short English gloss
  so he can check the tone
- Don't commit. Avi commits himself.
