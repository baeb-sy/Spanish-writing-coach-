import { PrimaryButton, TextButton } from "../components/Buttons";
import { CategoryCard } from "../components/SelectionCards";
import { categories } from "../data/categories";
import type { CategoryId, Level } from "../types";

interface CategorySelectionPageProps {
  level: Level;
  selectedCategory?: CategoryId;
  availableCategories: Set<CategoryId>;
  onSelect: (category: CategoryId) => void;
  onContinue: () => void;
  onBack: () => void;
}

export function CategorySelectionPage({
  level,
  selectedCategory,
  availableCategories,
  onSelect,
  onContinue,
  onBack,
}: CategorySelectionPageProps) {
  return (
    <main className="selection-page page-shell">
      <TextButton onClick={onBack}>← 레벨 다시 선택</TextButton>
      <div className="selection-page__heading selection-page__heading--category">
        <span className="level-chip">{level}</span>
        <p className="eyebrow">STEP 2 OF 2</p>
        <h1>어떤 주제로 연습할까요?</h1>
        <p>지금 공부하고 싶은 상황을 선택해보세요.</p>
      </div>
      {availableCategories.size > 0 ? (
        <div className="category-grid">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              selected={selectedCategory === category.id}
              available={availableCategories.has(category.id)}
              onSelect={onSelect}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state" role="status">
          <strong>선택한 조건에 맞는 문제가 아직 없습니다.</strong>
          <p>다른 레벨을 선택해 주세요.</p>
        </div>
      )}
      <div className="selection-page__action">
        <PrimaryButton disabled={!selectedCategory} onClick={onContinue}>
          연습 시작하기 <span aria-hidden="true">→</span>
        </PrimaryButton>
      </div>
    </main>
  );
}
