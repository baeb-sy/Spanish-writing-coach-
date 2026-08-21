import { PrimaryButton } from "../components/Buttons";

const steps = [
  { number: "01", title: "직접 작문", description: "한국어 문장을 보고 먼저 스페인어로 작성합니다." },
  { number: "02", title: "문법 확인", description: "실제로 고쳐야 하는 문법 요소만 따로 확인합니다." },
  { number: "03", title: "자연스러운 표현", description: "같은 뜻을 더 자연스럽게 말하는 방법을 배웁니다." },
];

export function HomePage({ onStart }: { onStart: () => void }) {
  return (
    <main>
      <section className="hero page-shell">
        <div className="hero__copy">
          <p className="eyebrow">스페인어 작문을 위한 조용한 연습 공간</p>
          <h1>
            한국어를 보고,
            <br />
            <span>직접 스페인어로 써보세요.</span>
          </h1>
          <p className="hero__description">
            문법적으로 고쳐야 할 부분과 더 자연스럽게 말하는 방법을 분리해서 알려드려요.
            번역문을 외우기보다, 내 문장을 이해하며 다듬어보세요.
          </p>
          <PrimaryButton onClick={onStart}>
            작문 연습 시작하기 <span aria-hidden="true">→</span>
          </PrimaryButton>
          <div className="hero__meta" aria-label="지원 정보">
            <span><b aria-hidden="true">✓</b> CEFR A1–B2</span>
            <span><b aria-hidden="true">✓</b> 한국어 설명</span>
            <span><b aria-hidden="true">✓</b> 단계별 피드백</span>
          </div>
        </div>
        <div className="hero__visual" aria-hidden="true">
          <div className="notebook-card notebook-card--back">
            <span>표현</span>
            <p>De niño, iba todas las semanas...</p>
          </div>
          <div className="notebook-card notebook-card--front">
            <div className="notebook-card__top">
              <span>오늘의 문장</span>
              <span>A2</span>
            </div>
            <p className="notebook-card__korean">어렸을 때 나는 매주<br />할머니와 시장에 갔다.</p>
            <div className="notebook-card__line" />
            <div className="notebook-card__line notebook-card__line--short" />
            <span className="notebook-card__pen">✎</span>
          </div>
        </div>
      </section>

      <section className="process-section">
        <div className="page-shell">
          <div className="section-heading">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>한 문장을 제대로 이해하는 세 단계</h2>
          </div>
          <ol className="steps-grid">
            {steps.map((step) => (
              <li className="step-card" key={step.number}>
                <span className="step-card__number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
