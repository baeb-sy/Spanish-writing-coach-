import { PrimaryButton, TextButton } from "../components/Buttons";
import { LevelCard } from "../components/SelectionCards";
import { levels, type Level } from "../types";

interface LevelSelectionPageProps {
  selectedLevel?: Level;
  onSelect: (level: Level) => void;
  onContinue: () => void;
  onBack: () => void;
}

export function LevelSelectionPage({ selectedLevel, onSelect, onContinue, onBack }: LevelSelectionPageProps) {
  return (
    <main className="selection-page page-shell">
      <TextButton onClick={onBack}>← 홈으로</TextButton>
      <div className="selection-page__heading">
        <p className="eyebrow">STEP 1 OF 2</p>
        <h1>내 레벨을 선택하세요</h1>
        <p>현재 실력에 가장 가까운 단계를 골라주세요. 언제든 다시 선택할 수 있어요.</p>
      </div>
      <div className="level-grid">
        {levels.map((level) => (
          <LevelCard key={level} level={level} selected={selectedLevel === level} onSelect={onSelect} />
        ))}
      </div>
      <div className="selection-page__action">
        <PrimaryButton disabled={!selectedLevel} onClick={onContinue}>
          주제 선택하기 <span aria-hidden="true">→</span>
        </PrimaryButton>
      </div>
    </main>
  );
}
