import { useState, type FormEvent } from "react";
import { PrimaryButton, SecondaryButton, TextButton } from "../components/Buttons";
import {
  GrammarFeedbackCard,
  NaturalFeedbackCard,
  OriginalAnswerCard,
} from "../components/FeedbackCards";
import { HintPanel, PromptCard } from "../components/PracticeCards";
import { ProgressIndicator } from "../components/ProgressIndicator";
import { ErrorMessage, LoadingState } from "../components/StatusMessages";
import type { WritingFeedback, WritingQuestion } from "../types";

interface PracticePageProps {
  question: WritingQuestion;
  categoryLabel: string;
  current: number;
  total: number;
  mode: "practice" | "feedback";
  answer: string;
  submittedAnswer: string;
  feedback: WritingFeedback | null;
  loading: boolean;
  error: string | null;
  onAnswerChange: (answer: string) => void;
  onSubmit: () => void;
  onRetry: () => void;
  onNext: () => void;
  onBack: () => void;
}

export function PracticePage({
  question,
  categoryLabel,
  current,
  total,
  mode,
  answer,
  submittedAnswer,
  feedback,
  loading,
  error,
  onAnswerChange,
  onSubmit,
  onRetry,
  onNext,
  onBack,
}: PracticePageProps) {
  const [hintOpen, setHintOpen] = useState(false);
  const [referenceOpen, setReferenceOpen] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }

  if (mode === "feedback" && feedback) {
    return (
      <main className="practice-page page-shell">
        <ProgressIndicator
          current={current}
          total={total}
          label={`${question.level} · ${categoryLabel}`}
        />
        <div className="feedback-intro">
          <div>
            <p className="eyebrow">FEEDBACK</p>
            <h1>문장을 함께 살펴볼게요</h1>
          </div>
          <span className="mock-badge">Mock demo</span>
        </div>
        <aside className="mock-notice">
          <span aria-hidden="true">ⓘ</span>
          <p>현재 결과는 화면 검증용 예시입니다. 실제 AI 분석이 연결되면 입력한 문장에 맞춰 달라집니다.</p>
        </aside>

        <div className="feedback-stack">
          <OriginalAnswerCard answer={submittedAnswer} />
          <div className="feedback-connector" aria-hidden="true">↓</div>
          <GrammarFeedbackCard feedback={feedback} />
          <div className="feedback-connector" aria-hidden="true">↓</div>
          <NaturalFeedbackCard feedback={feedback} />
        </div>

        <section className="reference-section">
          <button
            type="button"
            className="reference-section__toggle"
            aria-expanded={referenceOpen}
            aria-controls="reference-answer"
            onClick={() => setReferenceOpen((open) => !open)}
          >
            <span>참고 답안 보기</span>
            <span aria-hidden="true">{referenceOpen ? "−" : "+"}</span>
          </button>
          {referenceOpen && (
            <div className="reference-section__content" id="reference-answer">
              <p lang="es">{question.reference}</p>
              <span>이 문장만이 유일한 정답은 아닙니다.</span>
            </div>
          )}
        </section>

        <div className="practice-page__actions practice-page__actions--feedback">
          <SecondaryButton onClick={onBack}>다른 주제 선택</SecondaryButton>
          <PrimaryButton onClick={onNext}>
            다음 문제 <span aria-hidden="true">→</span>
          </PrimaryButton>
        </div>
      </main>
    );
  }

  return (
    <main className="practice-page page-shell">
      <TextButton onClick={onBack} disabled={loading}>← 주제 선택으로</TextButton>
      <ProgressIndicator
        current={current}
        total={total}
        label={`${question.level} · ${categoryLabel}`}
      />
      <div className="practice-page__heading">
        <p className="eyebrow">WRITING PRACTICE</p>
        <h1>다음 문장을 스페인어로 작성하세요</h1>
        <p>완벽하지 않아도 괜찮아요. 알고 있는 표현으로 먼저 써보세요.</p>
      </div>

      <PromptCard korean={question.korean} />
      <HintPanel hint={question.hint} open={hintOpen} onToggle={() => setHintOpen((open) => !open)} />

      <form className="writing-form" onSubmit={handleSubmit}>
        <div className="writing-form__label-row">
          <label htmlFor="spanish-answer">스페인어로 작성하세요</label>
          <span>{answer.length}자</span>
        </div>
        <textarea
          id="spanish-answer"
          value={answer}
          disabled={loading}
          rows={6}
          autoComplete="off"
          placeholder="여기에 스페인어 문장을 작성하세요."
          onChange={(event) => onAnswerChange(event.target.value)}
        />
        <p className="writing-form__helper">악센트와 철자가 완벽하지 않아도 괜찮습니다.</p>
        {error && <ErrorMessage message={error} onRetry={answer.trim() ? onRetry : undefined} />}
        {loading ? (
          <LoadingState />
        ) : (
          <div className="practice-page__actions">
            <PrimaryButton type="submit" disabled={!answer.trim()}>
              첨삭 받기 <span aria-hidden="true">→</span>
            </PrimaryButton>
          </div>
        )}
      </form>
    </main>
  );
}
