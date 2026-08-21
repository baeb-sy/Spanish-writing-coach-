import { useEffect, useMemo, useState } from "react";
import { AppHeader } from "./components/AppHeader";
import { categories } from "./data/categories";
import { questions } from "./data/questions";
import { CategorySelectionPage } from "./pages/CategorySelectionPage";
import { HomePage } from "./pages/HomePage";
import { LevelSelectionPage } from "./pages/LevelSelectionPage";
import { PracticePage } from "./pages/PracticePage";
import { getMockFeedback } from "./services/mockFeedback";
import type { AppScreen, CategoryId, Level, WritingFeedback } from "./types";

function App() {
  const [screen, setScreen] = useState<AppScreen>("home");
  const [selectedLevel, setSelectedLevel] = useState<Level>();
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>();
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [submittedAnswer, setSubmittedAnswer] = useState("");
  const [feedback, setFeedback] = useState<WritingFeedback | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const availableCategories = useMemo(
    () => new Set(
      questions
        .filter((question) => question.level === selectedLevel)
        .map((question) => question.category),
    ),
    [selectedLevel],
  );

  const matchingQuestions = useMemo(
    () => questions.filter(
      (question) => question.level === selectedLevel && question.category === selectedCategory,
    ),
    [selectedCategory, selectedLevel],
  );

  const currentQuestion = matchingQuestions[questionIndex];
  const categoryLabel = categories.find((category) => category.id === selectedCategory)?.label ?? "";

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [questionIndex, screen]);

  function resetQuestionState() {
    setQuestionIndex(0);
    setAnswer("");
    setSubmittedAnswer("");
    setFeedback(null);
    setError(null);
    setLoading(false);
  }

  function goHome() {
    setScreen("home");
    setSelectedLevel(undefined);
    setSelectedCategory(undefined);
    resetQuestionState();
  }

  function goToLevelSelection() {
    setScreen("level");
    setSelectedCategory(undefined);
    resetQuestionState();
  }

  function selectLevel(level: Level) {
    setSelectedLevel(level);
    setSelectedCategory(undefined);
  }

  function goToCategories() {
    if (!selectedLevel) return;
    setScreen("category");
    setSelectedCategory(undefined);
    resetQuestionState();
  }

  function startPractice() {
    if (!selectedLevel || !selectedCategory || matchingQuestions.length === 0) return;
    resetQuestionState();
    setScreen("practice");
  }

  async function submitAnswer() {
    const trimmedAnswer = answer.trim();
    if (!trimmedAnswer || !currentQuestion || loading) return;

    setLoading(true);
    setError(null);
    try {
      const result = await getMockFeedback(currentQuestion, trimmedAnswer);
      setSubmittedAnswer(trimmedAnswer);
      setFeedback(result);
      setScreen("feedback");
    } catch {
      setError("잠시 후 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  }

  function nextQuestion() {
    if (questionIndex + 1 < matchingQuestions.length) {
      setQuestionIndex((index) => index + 1);
      setAnswer("");
      setSubmittedAnswer("");
      setFeedback(null);
      setError(null);
      setScreen("practice");
      return;
    }

    setSelectedCategory(undefined);
    resetQuestionState();
    setScreen("category");
  }

  function renderScreen() {
    switch (screen) {
      case "home":
        return <HomePage onStart={goToLevelSelection} />;
      case "level":
        return (
          <LevelSelectionPage
            selectedLevel={selectedLevel}
            onSelect={selectLevel}
            onContinue={() => setScreen("category")}
            onBack={goHome}
          />
        );
      case "category":
        if (!selectedLevel) return <HomePage onStart={goToLevelSelection} />;
        return (
          <CategorySelectionPage
            level={selectedLevel}
            selectedCategory={selectedCategory}
            availableCategories={availableCategories}
            onSelect={setSelectedCategory}
            onContinue={startPractice}
            onBack={goToLevelSelection}
          />
        );
      case "practice":
      case "feedback":
        if (!currentQuestion) {
          return selectedLevel ? (
            <CategorySelectionPage
              level={selectedLevel}
              selectedCategory={selectedCategory}
              availableCategories={availableCategories}
              onSelect={setSelectedCategory}
              onContinue={startPractice}
              onBack={goToLevelSelection}
            />
          ) : <HomePage onStart={goToLevelSelection} />;
        }
        return (
          <PracticePage
            key={currentQuestion.id}
            question={currentQuestion}
            categoryLabel={categoryLabel}
            current={questionIndex + 1}
            total={matchingQuestions.length}
            mode={screen}
            answer={answer}
            submittedAnswer={submittedAnswer}
            feedback={feedback}
            loading={loading}
            error={error}
            onAnswerChange={setAnswer}
            onSubmit={submitAnswer}
            onRetry={submitAnswer}
            onNext={nextQuestion}
            onBack={goToCategories}
          />
        );
    }
  }

  return (
    <div className="app">
      <AppHeader isHome={screen === "home"} onHome={goHome} onStart={goToLevelSelection} />
      {renderScreen()}
      <footer className="app-footer">
        <p>Aprender escribiendo, una frase a la vez.</p>
      </footer>
    </div>
  );
}

export default App;
