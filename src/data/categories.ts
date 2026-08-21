import type { Category, Level } from "../types";

export const categories: Category[] = [
  { id: "daily", label: "일상생활", description: "매일 자주 쓰는 표현" },
  { id: "travel", label: "여행", description: "이동과 여행 경험" },
  { id: "study", label: "학교 / 공부", description: "수업과 배움" },
  { id: "work", label: "직장", description: "업무와 계획" },
  { id: "family", label: "가족", description: "가족 소개와 일상" },
  { id: "relationships", label: "친구 / 인간관계", description: "관계와 조언" },
  { id: "food", label: "음식", description: "취향과 식사" },
  { id: "shopping", label: "쇼핑", description: "가격과 비교" },
  { id: "hobby", label: "취미", description: "여가와 관심사" },
  { id: "health", label: "건강", description: "몸 상태와 생활" },
  { id: "culture", label: "문화", description: "작품과 평가" },
  { id: "opinion", label: "의견 표현", description: "주장과 가정" },
];

export const levelDescriptions: Record<Level, { title: string; description: string }> = {
  A1: { title: "기초 문장", description: "현재형과 기본 어휘로 시작해요." },
  A2: { title: "일상 표현", description: "과거 경험과 비교를 연습해요." },
  B1: { title: "의견 · 경험", description: "이유와 계획을 구체적으로 말해요." },
  B2: { title: "복합 표현", description: "가정과 추상적인 의견을 다뤄요." },
};
