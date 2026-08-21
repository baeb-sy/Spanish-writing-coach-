import type { WritingQuestion } from "../types";

export function PromptCard({ korean }: Pick<WritingQuestion, "korean">) {
  return (
    <section className="prompt-card" aria-labelledby="prompt-title">
      <p className="eyebrow" id="prompt-title">오늘의 한국어 문장</p>
      <p className="prompt-card__sentence">{korean}</p>
    </section>
  );
}

interface HintPanelProps {
  hint: WritingQuestion["hint"];
  open: boolean;
  onToggle: () => void;
}

export function HintPanel({ hint, open, onToggle }: HintPanelProps) {
  return (
    <div className="hint">
      <button
        className="hint__toggle"
        type="button"
        aria-expanded={open}
        aria-controls="writing-hint"
        onClick={onToggle}
      >
        <span className="hint__icon" aria-hidden="true">✦</span>
        {open ? "힌트 닫기" : "힌트 보기"}
        <span className={`hint__chevron${open ? " is-open" : ""}`} aria-hidden="true">⌄</span>
      </button>
      {open && (
        <section className="hint__panel" id="writing-hint" aria-label="작문 힌트">
          <div>
            <p className="hint__label">단어</p>
            {hint.vocabulary.map((item) => (
              <p className="hint__copy" key={`${item.korean}-${item.spanish}`}>
                {item.korean} <span aria-hidden="true">→</span> <strong lang="es">{item.spanish}</strong>
              </p>
            ))}
          </div>
          <div>
            <p className="hint__label">문법</p>
            <p className="hint__copy">{hint.grammar}</p>
          </div>
        </section>
      )}
    </div>
  );
}
