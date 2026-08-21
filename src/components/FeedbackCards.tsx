import type { WritingFeedback } from "../types";

interface OriginalAnswerCardProps {
  answer: string;
}

export function OriginalAnswerCard({ answer }: OriginalAnswerCardProps) {
  return (
    <section className="feedback-card feedback-card--original" aria-labelledby="original-title">
      <div className="feedback-card__heading">
        <span className="feedback-card__symbol feedback-card__symbol--neutral" aria-hidden="true">✎</span>
        <div>
          <h2 id="original-title">내가 작성한 문장</h2>
          <p>제출한 문장을 그대로 확인합니다.</p>
        </div>
      </div>
      <p className="feedback-card__sentence" lang="es">{answer}</p>
    </section>
  );
}

export function GrammarFeedbackCard({ feedback }: { feedback: WritingFeedback }) {
  return (
    <section className="feedback-card feedback-card--grammar" aria-labelledby="grammar-title">
      <div className="feedback-card__heading">
        <span className="feedback-card__symbol feedback-card__symbol--grammar" aria-hidden="true">1</span>
        <div>
          <p className="feedback-card__category">정확성</p>
          <h2 id="grammar-title">문법 교정</h2>
          <p>실제 문법 요소를 중심으로 확인합니다.</p>
        </div>
      </div>
      <p className="feedback-card__sentence" lang="es">{feedback.grammarCorrection}</p>
      <div className="feedback-card__explanation">
        <p className="feedback-card__label">수정 이유</p>
        <p>{feedback.grammarExplanation}</p>
      </div>
    </section>
  );
}

export function NaturalFeedbackCard({ feedback }: { feedback: WritingFeedback }) {
  return (
    <section className="feedback-card feedback-card--natural" aria-labelledby="natural-title">
      <div className="feedback-card__heading">
        <span className="feedback-card__symbol feedback-card__symbol--natural" aria-hidden="true">2</span>
        <div>
          <p className="feedback-card__category">표현</p>
          <h2 id="natural-title">더 자연스러운 스페인어</h2>
          <p>문법적 오류와 별개인 자연스러운 대안입니다.</p>
        </div>
      </div>
      <p className="feedback-card__sentence" lang="es">{feedback.naturalVersion}</p>
      <div className="feedback-card__explanation">
        <p className="feedback-card__label">표현 설명</p>
        <p>{feedback.naturalExplanation}</p>
      </div>
    </section>
  );
}
