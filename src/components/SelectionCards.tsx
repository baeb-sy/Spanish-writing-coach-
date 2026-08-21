import type { Category, Level } from "../types";
import { levelDescriptions } from "../data/categories";

interface LevelCardProps {
  level: Level;
  selected: boolean;
  onSelect: (level: Level) => void;
}

export function LevelCard({ level, selected, onSelect }: LevelCardProps) {
  const copy = levelDescriptions[level];

  return (
    <button
      className={`selection-card level-card${selected ? " is-selected" : ""}`}
      type="button"
      aria-pressed={selected}
      onClick={() => onSelect(level)}
    >
      <span className="selection-card__check" aria-hidden="true">✓</span>
      <span className="level-card__level">{level}</span>
      <span className="selection-card__title">{copy.title}</span>
      <span className="selection-card__description">{copy.description}</span>
    </button>
  );
}

interface CategoryCardProps {
  category: Category;
  selected: boolean;
  available: boolean;
  onSelect: (category: Category["id"]) => void;
}

export function CategoryCard({ category, selected, available, onSelect }: CategoryCardProps) {
  return (
    <button
      className={`selection-card category-card${selected ? " is-selected" : ""}`}
      type="button"
      aria-pressed={selected}
      disabled={!available}
      onClick={() => onSelect(category.id)}
    >
      <span className="selection-card__check" aria-hidden="true">✓</span>
      <span className="selection-card__title">{category.label}</span>
      <span className="selection-card__description">
        {available ? category.description : "문제 준비 중"}
      </span>
      {!available && <span className="category-card__status" aria-hidden="true">준비 중</span>}
    </button>
  );
}
