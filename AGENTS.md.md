# AGENTS.md — Spanish Writing Coach

## 1. Project Overview

This project is a Spanish writing practice web application for Korean-speaking learners.

Users read a Korean sentence and write the equivalent sentence in Spanish.

The application then provides two clearly separated types of AI feedback:

1. Grammar Correction
2. Natural Spanish

The primary product goal is language learning, not simple translation.

Before implementing or modifying features, read `PRD.md`.

`PRD.md` defines the product requirements and expected user experience.

---

# 2. Core Product Principle

The most important rule in this project is:

**Grammar correction and natural-expression improvement must always remain separate concepts.**

Never merge them into a single correction result.

A grammatically correct sentence must not be presented as incorrect simply because another expression sounds more natural.

Example:

User:

`Cuando era niño, iba al parque todos los días.`

This sentence is grammatically correct.

Do NOT mark it wrong because:

`De niño, solía ir al parque todos los días.`

may sound more idiomatic in some contexts.

Instead:

Grammar:

`Cuando era niño, iba al parque todos los días.`

Status:

No grammatical error.

Natural alternative:

`De niño, solía ir al parque todos los días.`

---

# 3. Target Users

The target users are Korean-speaking Spanish learners at:

- A1
- A2
- B1
- B2

Feedback explanations should be written in Korean.

Spanish examples and corrections should remain in Spanish.

---

# 4. MVP Philosophy

Keep the first version simple.

Do not introduce unnecessary architecture or features.

Prioritize:

1. reliability
2. clarity
3. maintainability
4. learning usefulness

Avoid premature optimization.

Do not implement features listed as future features in `PRD.md` unless explicitly requested.

---

# 5. Technology Stack

Use:

- React
- TypeScript
- Vite

Prefer simple React architecture.

Do not introduce additional frameworks unless there is a clear technical reason.

Before installing a new dependency, determine whether the feature can reasonably be implemented with the existing stack.

Avoid unnecessary dependencies.

---

# 6. Project Structure

Prefer a clear structure such as:

```text id="8df6c1"
src/
├── components/
├── pages/
├── data/
├── services/
├── types/
├── utils/
├── styles/
├── App.tsx
└── main.tsx
```

Responsibilities:

### components

Reusable UI components.

### pages

Main application screens.

### data

Writing questions and static learning data.

### services

API communication.

### types

Shared TypeScript types.

### utils

Small reusable utility functions.

### styles

Global styles and design tokens.

Do not create deeply nested directories unless necessary.

---

# 7. Question Data

Writing questions should initially be stored locally.

Each question should contain at least:

```ts id="32cf09"
interface WritingQuestion {
  id: number;
  level: "A1" | "A2" | "B1" | "B2";
  category: string;
  korean: string;
  reference: string;
  grammar: string[];
}
```

The `reference` value is a reference answer.

It must NEVER be treated as the only valid Spanish answer.

---

# 8. AI Feedback Structure

For the MVP, keep the AI feedback structure minimal.

Use:

```ts id="d87590"
interface WritingFeedback {
  grammarCorrection: string;
  grammarExplanation: string;
  naturalVersion: string;
  naturalExplanation: string;
}
```

Do not introduce complex nested correction structures unless required by a later feature.

---

# 9. Grammar Correction Rules

Grammar correction must:

- preserve the user's intended meaning
- preserve the user's vocabulary when possible
- preserve sentence structure when possible
- correct actual grammatical errors
- correct spelling and accent errors when necessary

Possible grammar issues include:

- verb conjugation
- tense
- gender agreement
- number agreement
- articles
- prepositions
- pronouns
- word order
- subjunctive usage
- spelling
- accent marks

Do not rewrite stylistically correct sentences during grammar correction.

If there is no grammatical error, return the original sentence.

The explanation should clearly state that the sentence is grammatically correct.

---

# 10. Natural Spanish Rules

Natural Spanish is separate from grammar correction.

Its purpose is to suggest how a native Spanish speaker might naturally express the same meaning.

Natural Spanish may improve:

- word choice
- collocations
- idiomatic expressions
- sentence flow
- common native phrasing
- unnecessary literal translation from Korean

Natural Spanish must preserve the original meaning.

Do not make the sentence unnecessarily advanced.

Take the learner's CEFR level into account.

---

# 11. Explanation Rules

Every meaningful correction should have an explanation.

Explanations should:

- be written in Korean
- be concise
- explain why the change was made
- distinguish grammar errors from stylistic improvements

Avoid vague explanations such as:

"이 표현이 더 좋습니다."

Prefer:

"`cada semana`처럼 과거에 반복되던 습관을 나타내는 문맥에서는 단순과거보다 불완료과거를 사용하는 것이 적절합니다."

---

# 12. AI Response Format

The AI service should return structured data.

Expected MVP response:

```json id="9f3d51"
{
  "grammarCorrection": "...",
  "grammarExplanation": "...",
  "naturalVersion": "...",
  "naturalExplanation": "..."
}
```

Validate the AI response before displaying it.

Do not assume that every AI response is correctly formatted.

Handle invalid or incomplete responses gracefully.

---

# 13. OpenAI API Security

Never expose the OpenAI API key in frontend code.

Never:

- hardcode API keys
- commit API keys
- place secrets in public files
- expose keys through Vite client environment variables

API calls requiring secret keys must be handled server-side.

Use environment variables for secrets.

Ensure secret files are included in `.gitignore`.

---

# 14. UI Principles

The interface should feel like a focused learning tool.

Prioritize:

- readability
- clear hierarchy
- low cognitive load
- obvious primary actions
- mobile-friendly layout

The writing question should be the visual focus of the practice screen.

The user should immediately understand:

1. what sentence to translate
2. where to write
3. how to submit
4. what the feedback means

---

# 15. Feedback UI

Grammar Correction and Natural Spanish must be visually separated.

Recommended structure:

```text id="728ea0"
My Answer

↓

Grammar Correction
- corrected sentence
- explanation

↓

Natural Spanish
- natural version
- explanation
```

Never display both corrections in a way that makes them appear to have the same meaning.

Grammar Correction means:

**What needs to be corrected**

Natural Spanish means:

**How it could sound more natural**

---

# 16. Error Handling

The application must handle:

- empty input
- API request failure
- malformed AI response
- network errors
- unavailable questions

Do not show raw technical error messages to users.

Provide understandable Korean messages.

Example:

`첨삭 결과를 불러오지 못했습니다. 잠시 후 다시 시도해주세요.`

---

# 17. Loading State

AI feedback may take several seconds.

Always provide a visible loading state after submission.

Prevent repeated submissions while a request is processing.

---

# 18. Accessibility

Use semantic HTML where practical.

Form controls should have appropriate labels.

Buttons should be keyboard accessible.

Maintain readable font sizes and sufficient contrast.

Do not communicate important information through color alone.

---

# 19. Responsive Design

The application should work on:

- desktop
- tablet
- mobile browser

Design mobile-first where practical.

Avoid fixed widths that break on small screens.

---

# 20. Code Quality

Use TypeScript types consistently.

Prefer:

- small components
- descriptive names
- simple functions
- reusable UI components where appropriate

Avoid:

- giant components
- unnecessary abstractions
- duplicated logic
- excessive comments explaining obvious code

Comments should explain why something exists when the reason is not obvious.

---

# 21. Change Discipline

When implementing a requested feature:

1. Read the relevant PRD requirement.
2. Inspect the existing implementation.
3. Make the smallest reasonable change.
4. Preserve existing working functionality.
5. Test the affected flow.
6. Report what changed.

Do not rewrite unrelated parts of the application without a clear reason.

---

# 22. Git Workflow

Keep commits focused.

Prefer one logical feature or fix per commit.

Example commit messages:

```text id="73be83"
feat: add level selection
feat: add writing practice screen
feat: add grammar feedback UI
feat: connect AI feedback API
fix: handle empty writing submissions
```

Do not commit:

- API keys
- `.env` files containing secrets
- generated dependency folders
- unnecessary local files

---

# 23. Development Order

Unless explicitly instructed otherwise, build the MVP in this order:

### Phase 1
Project setup

### Phase 2
Global styles and layout

### Phase 3
Level selection

### Phase 4
Category selection

### Phase 5
Local writing question data

### Phase 6
Writing practice screen

### Phase 7
Mock feedback

Implement the feedback UI using temporary local mock data before connecting the AI API.

### Phase 8
AI API integration

Replace mock feedback with real server-side AI feedback.

### Phase 9
Error and loading states

### Phase 10
Responsive and accessibility review

---

# 24. Testing Priority

The most important user flow to test is:

```text id="01bbf2"
Select Level
→
Select Category
→
View Korean Sentence
→
Write Spanish
→
Submit
→
Receive Grammar Feedback
→
Receive Natural Spanish Feedback
→
Read Explanation
→
Next Question
```

This flow must work before implementing secondary features.

---

# 25. Definition of Done

A feature is complete when:

- it matches the relevant PRD requirement
- it works without obvious runtime errors
- TypeScript does not report relevant errors
- the UI works on common desktop and mobile widths
- loading and error states are considered where relevant
- existing core functionality still works

---

# 26. Do Not Implement Without Request

Do not add the following during the initial MVP unless explicitly requested:

- authentication
- payment
- subscriptions
- rankings
- social features
- complex databases
- native mobile apps
- speech recognition
- pronunciation scoring
- gamification systems
- AI-generated questions
- advanced analytics
- complex state-management libraries

Focus on the core writing-learning experience first.

---

# 27. Final Product Rule

When there is a conflict between making the application more technically sophisticated and making the learning experience clearer, prefer the clearer learning experience.

The product exists to help users understand:

**What was actually wrong with my Spanish?**

and separately:

**How would this normally be expressed more naturally in Spanish?**