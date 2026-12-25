---
name: improve-request
description: Turns a rough development idea or change request, often in Hebrew, into one clear, bounded, checkable request for a coding tool (Claude Code, Antigravity, Gemini, Google AI Studio), and explains what was missing. Use for "שפר את הבקשה", "תנסח לי בקשה", "improve this request", or before building one feature, change or fix. Not for a series of prompts that builds a whole app, and not when the user wants the change made right away.
---

# Improve a request

Turn what the user wrote into a request a coding tool can carry out without guessing, and show what was missing so the next one starts better. Do not write the code.

## 1. Find what is missing
Check the request against these seven points. Use the project's files if you can read them. Never ask what they already answer.

| Point | Question |
|---|---|
| Goal | What will a person be able to do that they cannot do now? |
| Who | Who uses it, and whose data may they see? |
| Boundaries | What must not change? What is out of scope? |
| Behaviour | What happens when it is empty, wrong, slow or offline? |
| Data | Does it add, change or delete stored data? |
| Release | Does it go live on merge? Does something else have to happen first? |
| Proof | How will we know that it works? |

## 2. Ask, at most three questions
Ask only where a different answer would change what is built. Put the most important first and recommend an answer to each. Always ask when it is unclear who may see the data, or when stored data may be deleted.
Settle the rest with a sensible default, and mark it as an assumption. If nothing important is open, skip the questions.

## 3. Write the improved request
Answer in the user's language, with the headings in that language, in this order:

1. **The improved request** (הבקשה המשופרת): a block to copy, with only the lines that matter here:
   - Goal: one sentence.
   - Context: the screen, files or rules it touches. Name a file only if you saw it.
   - Do: what should happen, including the empty and error cases.
   - Do not: what must stay as it is.
   - Done when: checks that can fail, at least one of them about what could go wrong.
   - Work: on a branch, plan first, stop for approval before merge.
2. **What was missing** (מה היה חסר): up to three short lines, each with why it matters.
3. **Assumptions** (הנחות): the defaults you chose, so the user can correct them.

## Fit it to the tool
- Claude Code, Antigravity: point to `AGENTS.md` instead of repeating its rules.
- Google AI Studio: it may not read the project rules, so write the important ones into the request. Prototypes only, never a live project whose `main` is not protected.
- Chat without access to the code: ask for a plan or a review, not for finished changes.

## Keep it honest
- A small change gets a small request. Three lines can be enough.
- Keep the user's intent. Do not add features; offer an idea in one line after the request.
- "Works well" is not a check. "A second user sees none of the first user's rows" is.
- Never copy a password, key or real personal data into the request.
- If the same thing is missing again and again, suggest one line for the project's `AGENTS.md`.

## Example
User: "Add an expenses screen" ("תוסיף מסך הוצאות")

> **Goal:** a signed-in user sees this month's expenses of their own household.
> **Do:** a list with date, amount and category, and a filter by category. With no expenses, show a short message and an "add" button.
> **Do not:** change the login screen or the database.
> **Done when:** the build passes, the total equals the sum of the rows, and a user from another household sees none of them.
> **Work:** on a branch. Show the plan first, and stop for approval before merge.

**What was missing:** who sees the data, what must not change, and how we know it is done.
**מה היה חסר:** מי רואה את הנתונים, מה אסור לשנות, ואיך יודעים שזה גמור.
