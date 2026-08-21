# DESIGN.md — Spanish Writing Coach

## 1. Design Goal

Spanish Writing Coach should feel like a focused learning workspace rather than a game or a generic chatbot.

The interface should make the following learning flow immediately understandable:

**한국어 문장 확인 → 스페인어 작문 → 문법 교정 확인 → 자연스러운 표현 확인 → 이유 학습**

The design must clearly separate:

1. the user's original answer
2. grammar correction
3. natural Spanish improvement

The user should never confuse “wrong grammar” with “a more natural alternative.”

---

# 2. Overall Visual Direction

The visual style should be:

- clean
- modern
- calm
- educational
- minimal
- friendly but not childish

Avoid excessive gamification.

Do not use:

- cartoon mascots
- flashy gradients
- excessive animations
- excessive badges
- strong game-like UI
- cluttered dashboards

The product should feel closer to a modern language-learning notebook or writing assistant.

---

# 3. Design Keywords

Use the following keywords as the visual direction:

- Study-focused
- Calm
- Clear
- Spacious
- Modern
- Minimal
- Trustworthy
- Friendly

---

# 4. Layout Philosophy

Use generous spacing and a centered content layout.

Desktop content width:

```text
max-width: 900px ~ 1000px
```

Practice screens should not stretch across the entire monitor.

Recommended page structure:

```text
Header

Main Content
 ├─ Progress / Context
 ├─ Main Card
 └─ Action Area

Footer or minimal bottom spacing
```

Mobile layout should use nearly full width with safe horizontal padding.

Recommended mobile padding:

```text
16px ~ 20px
```

---

# 5. Global Navigation

For MVP, keep the header minimal.

Recommended structure:

```text
Spanish Writing Coach

                              학습 시작
```

or:

```text
Spanish Writing Coach
```

No complex navigation is required for MVP.

Do not add:

- profile menu
- notifications
- ranking
- community
- payment links

unless requested later.

---

# 6. Home Page

## Goal

Explain the product in a few seconds and move the user into practice quickly.

Recommended layout:

```text
Spanish Writing Coach

한국어를 보고
직접 스페인어로 써보세요.

문법 오류와
더 자연스러운 표현을
따로 알려드립니다.

[ 작문 연습 시작하기 ]
```

Below the hero section, briefly explain the process.

Recommended three-step section:

```text
1. 직접 작문

한국어 문장을 보고
스페인어로 작성합니다.

2. 문법 확인

실제 문법 오류만
따로 확인합니다.

3. 자연스러운 표현

현지에서 더 자연스럽게
사용하는 표현을 배웁니다.
```

Keep this section concise.

---

# 7. Level Selection Screen

The user selects:

- A1
- A2
- B1
- B2

Use large clickable cards.

Example:

```text
내 레벨을 선택하세요

┌──────────┐
│    A1    │
│ 기초 문장 │
└──────────┘

┌──────────┐
│    A2    │
│ 일상 표현 │
└──────────┘

┌──────────┐
│    B1    │
│ 의견·경험 │
└──────────┘

┌──────────┐
│    B2    │
│ 복합 표현 │
└──────────┘
```

Desktop:

2-column or 4-column layout.

Mobile:

2-column layout.

Selected state should be clearly visible.

Do not rely on color alone.

Also use:

- border
- check icon
- background change

---

# 8. Category Selection Screen

Recommended categories:

- 일상생활
- 여행
- 학교 / 공부
- 직장
- 가족
- 친구 / 인간관계
- 음식
- 쇼핑
- 취미
- 건강
- 문화
- 의견 표현

Use compact category buttons or cards.

Example:

```text
어떤 주제로 연습할까요?

[ 여행 ]       [ 일상생활 ]
[ 음식 ]       [ 쇼핑 ]
[ 학교 ]       [ 직장 ]
[ 가족 ]       [ 문화 ]
```

The user should be able to return to level selection.

---

# 9. Writing Practice Screen

This is the most important screen in the product.

Recommended hierarchy:

```text
A2 · 일상생활

문장 3

다음 문장을 스페인어로 작성하세요.

┌──────────────────────────────┐
│                              │
│ 어렸을 때 나는 매주           │
│ 할머니와 시장에 갔다.         │
│                              │
└──────────────────────────────┘

[ 힌트 보기 ]

스페인어로 작성하세요

┌──────────────────────────────┐
│                              │
│ 사용자 입력                    │
│                              │
└──────────────────────────────┘

[ 첨삭 받기 ]
```

The Korean sentence must be visually dominant.

---

# 10. Korean Prompt Card

The Korean sentence should appear inside a distinct card.

Use:

- large readable font
- generous padding
- strong contrast
- minimal decoration

Recommended font size:

Desktop:

```text
24px ~ 28px
```

Mobile:

```text
20px ~ 24px
```

Do not place too many elements inside the prompt card.

---

# 11. Writing Input

Use a textarea rather than a single-line input.

Recommended minimum height:

```text
140px ~ 180px
```

The textarea should feel like a writing workspace.

Placeholder example:

```text
여기에 스페인어 문장을 작성하세요.
```

The placeholder should disappear when typing.

Do not display the reference answer before submission.

---

# 12. Hint Interaction

The hint should be optional.

Recommended default state:

```text
[ 힌트 보기 ]
```

When opened:

```text
힌트

단어
시장 → mercado

문법
과거에 반복되던 행동을 표현하는 시제를 생각해보세요.
```

Do not reveal the full answer.

Hints can appear in a collapsible section.

Avoid modal dialogs for simple hints.

---

# 13. Submit Button

The primary action should be visually clear.

Label:

```text
첨삭 받기
```

Use one strong primary button style throughout the product.

The button should be disabled when:

- textarea is empty
- submission is already processing

---

# 14. Loading State

After submission, immediately show a loading state.

Example:

```text
작성한 문장을 분석하고 있어요...
```

A subtle spinner or animated indicator may be used.

Avoid playful loading messages.

Do not allow repeated submissions while loading.

---

# 15. Feedback Screen

The feedback screen is the core differentiator of this product.

Recommended layout:

```text
내가 작성한 문장

[Original Answer Card]


① 문법 교정

[Grammar Card]


② 자연스러운 표현

[Natural Spanish Card]


[ 참고 답안 보기 ]

[ 다음 문제 ]
```

The two correction sections must be clearly separated visually.

---

# 16. Original Answer Card

Display the user's answer first.

Example:

```text
내가 작성한 문장

Cuando era niño, fui al mercado
con mi abuela cada semana.
```

Use a neutral card style.

Do not use warning or error colors here.

---

# 17. Grammar Correction Card

This card represents actual grammatical accuracy.

Header:

```text
① 문법 교정
```

Optional secondary text:

```text
실제 문법 오류만 확인합니다.
```

Structure:

```text
① 문법 교정

Cuando era niño, iba al mercado
con mi abuela cada semana.

수정 이유

fui → iba

과거에 반복적으로 이루어진 행동을 나타내므로
이 문맥에서는 불완료과거를 사용하는 것이 적절합니다.
```

If the sentence has no grammatical error:

```text
① 문법 교정

✓ 문법적으로 올바른 문장입니다.

Cuando era niño, iba al parque todos los días.
```

Never rewrite the sentence merely to create feedback.

---

# 18. Natural Spanish Card

Header:

```text
② 더 자연스러운 스페인어
```

Optional secondary text:

```text
실제 사용되는 자연스러운 표현을 확인합니다.
```

Example:

```text
② 더 자연스러운 스페인어

De niño, iba todas las semanas
al mercado con mi abuela.

표현 설명

Cuando era niño → De niño

둘 다 올바르지만 어린 시절을 간결하게 말할 때
De niño를 자연스럽게 사용할 수 있습니다.
```

The natural version must never visually imply that the original version was wrong.

---

# 19. Visual Difference Between Grammar and Natural Feedback

Do not differentiate the two cards only through color.

Also use:

- different icons
- different headings
- different subtitles
- clear numbering

Recommended semantics:

Grammar:

```text
✓ Accuracy
```

Natural Spanish:

```text
✦ Expression
```

Possible Korean labels:

```text
정확성
```

and

```text
표현
```

Avoid aggressive red error styling unless a serious validation error occurs.

Language learning mistakes should feel informative rather than punitive.

---

# 20. Highlighting Changes

When possible, highlight only the changed expression.

Example:

```text
fui → iba
```

or:

```text
Cuando era niño
↓
De niño
```

Do not highlight entire paragraphs if only one word changed.

For MVP, simple text highlighting is sufficient.

Complex diff libraries are not required.

---

# 21. Reference Answer

The reference answer should remain secondary.

Do not position it above AI feedback.

Recommended interaction:

```text
[ 참고 답안 보기 ]
```

Expanded:

```text
참고 답안

De niño, iba todas las semanas al mercado con mi abuela.

이 문장만이 유일한 정답은 아닙니다.
```

This note is important.

---

# 22. Next Question Action

After reviewing feedback, the user should have an obvious way to continue.

Primary button:

```text
다음 문제
```

Optional secondary action:

```text
다시 작성하기
```

For MVP, `다음 문제` is sufficient.

---

# 23. Progress Information

Use lightweight progress information.

Example:

```text
A2 · 여행

3 / 10
```

Do not build complex progress dashboards in MVP.

A thin progress bar may be used.

---

# 24. Color System

Use a restrained palette.

Recommended concept:

### Primary
Used for main actions and selected states.

A calm blue, indigo, teal, or similar academic tone.

### Neutral
Used for:

- text
- borders
- backgrounds
- cards

### Grammar Accent
A subtle distinct accent.

### Natural Spanish Accent
A second subtle accent.

Do not use highly saturated colors.

Do not use more than a few primary accent colors.

---

# 25. Background

Use a light neutral background rather than pure white everywhere.

Example concept:

```text
Page Background
#F7F8FA-like tone
```

Cards may use white.

Do not hardcode this exact color unless it fits the implemented palette.

The goal is visual separation between:

- page
- learning cards
- writing area

---

# 26. Typography

Prioritize Korean and Latin character readability.

Recommended system:

```text
font-family:
Pretendard,
Inter,
system-ui,
sans-serif
```

If external fonts complicate the project, use system fonts.

Typography hierarchy:

### Page title
32–40px desktop

### Section heading
22–28px

### Korean prompt
20–28px

### Spanish answer
18–22px

### Body explanation
15–17px

### Metadata
13–14px

Do not use extremely small text.

---

# 27. Spacing

Use a consistent spacing system.

Recommended scale:

```text
4
8
12
16
24
32
48
64
```

Do not use arbitrary spacing values throughout the interface.

Cards should generally use:

```text
20px ~ 32px padding
```

depending on screen size.

---

# 28. Border Radius

Use moderate rounded corners.

Recommended:

```text
12px ~ 18px
```

Avoid extremely round pill-shaped cards.

Buttons may use slightly smaller or similar radius.

---

# 29. Shadows

Use subtle shadows only when needed.

Cards should rely primarily on:

- background
- border
- spacing

Avoid heavy floating shadows.

---

# 30. Icons

Icons should be minimal.

Potential uses:

- check
- lightbulb
- arrow
- edit
- sparkle

Do not decorate every label with an icon.

Icons should help communicate meaning.

---

# 31. Animation

Animations should be subtle.

Allowed examples:

- card fade-in
- hint expansion
- button hover
- loading spinner

Avoid:

- bouncing elements
- confetti
- excessive page transitions
- distracting motion

---

# 32. Responsive Behavior

## Desktop

Use centered content.

Feedback cards may remain vertically stacked.

Do not place Grammar and Natural Spanish side-by-side if it reduces readability.

Vertical comparison is preferred.

## Tablet

Maintain the same hierarchy with reduced margins.

## Mobile

Use:

```text
single-column layout
```

Full-width cards.

Maintain comfortable touch targets.

Buttons should generally be at least:

```text
44px
```

high.

---

# 33. Accessibility

Ensure:

- readable contrast
- keyboard-accessible buttons
- visible focus states
- labels connected to textareas
- semantic headings
- sufficient touch target sizes

Do not communicate:

"wrong"

and

"correct"

using only red and green.

Also use text labels and icons.

---

# 34. Empty and Error States

## Empty Writing Input

Do not show an aggressive warning.

Example:

```text
스페인어 문장을 먼저 작성해주세요.
```

## API Error

Example:

```text
첨삭 결과를 불러오지 못했습니다.

잠시 후 다시 시도해주세요.
```

Button:

```text
다시 시도
```

## No Questions

Example:

```text
선택한 조건에 맞는 문제가 아직 없습니다.
```

---

# 35. Example Full Practice Flow

```text
A2 · 일상생활                     3 / 10


다음 문장을 스페인어로 작성하세요.

┌────────────────────────────────────┐
│                                    │
│ 어렸을 때 나는 매주 할머니와        │
│ 시장에 갔다.                       │
│                                    │
└────────────────────────────────────┘

[ 힌트 보기 ]


스페인어로 작성하세요.

┌────────────────────────────────────┐
│ Cuando era niño, fui al mercado    │
│ con mi abuela cada semana.         │
│                                    │
└────────────────────────────────────┘


              [ 첨삭 받기 ]
```

After submission:

```text
내가 작성한 문장

Cuando era niño, fui al mercado
con mi abuela cada semana.


① 문법 교정
실제 문법 오류를 확인합니다.

Cuando era niño, iba al mercado
con mi abuela cada semana.

fui → iba

과거에 반복적으로 이루어진 습관을 나타내므로
불완료과거를 사용하는 것이 적절합니다.


② 더 자연스러운 스페인어
실제 사용되는 자연스러운 표현입니다.

De niño, iba todas las semanas
al mercado con mi abuela.

Cuando era niño → De niño

둘 다 올바르지만 어린 시절을 간결하게 말할 때
De niño를 자연스럽게 사용할 수 있습니다.


[ 참고 답안 보기 ]

[ 다음 문제 ]
```

---

# 36. MVP Screen List

Implement only the following main screens initially.

### 1. Home

### 2. Level Selection

### 3. Category Selection

### 4. Writing Practice

### 5. Feedback

Feedback may exist within the Writing Practice page rather than as a separate route.

Avoid unnecessary routing complexity.

---

# 37. Component Suggestions

Recommended reusable components:

```text
AppHeader

LevelCard
CategoryCard

PromptCard
WritingTextarea

HintPanel

OriginalAnswerCard
GrammarFeedbackCard
NaturalFeedbackCard

PrimaryButton
SecondaryButton

ProgressIndicator
LoadingState
ErrorMessage
```

Do not create components for every small text element.

---

# 38. Design Tokens

Consider centralizing basic design values.

Example:

```text
colors
spacing
radius
typography
contentWidth
```

Use CSS variables or a simple TypeScript/CSS token approach.

Do not introduce a complex design system library for the MVP.

---

# 39. Design Consistency Rule

Before introducing a new visual pattern, reuse an existing one if possible.

For example:

All primary buttons should share:

- shape
- size logic
- font weight
- hover state

All learning cards should share:

- radius
- padding
- border style

Consistency is more important than visual variety.

---

# 40. Final UX Principle

The user should be able to answer these three questions immediately when looking at the feedback screen:

### 1.
내 문장에서 실제로 틀린 부분은 무엇인가?

### 2.
왜 틀렸는가?

### 3.
틀리지는 않았지만 더 자연스럽게 말하려면 어떻게 표현할 수 있는가?

If the interface does not make these three answers obvious, simplify the design.