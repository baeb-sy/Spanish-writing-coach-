interface AppHeaderProps {
  isHome: boolean;
  onHome: () => void;
  onStart: () => void;
}

export function AppHeader({ isHome, onHome, onStart }: AppHeaderProps) {
  return (
    <header className="app-header">
      <div className="app-header__inner">
        <button className="brand" type="button" onClick={onHome} aria-label="홈으로 이동">
          <span className="brand__mark" aria-hidden="true">Ñ</span>
          <span className="brand__text">Spanish Writing Coach</span>
        </button>
        {isHome && (
          <button className="header-action" type="button" onClick={onStart}>
            학습 시작
            <span aria-hidden="true">→</span>
          </button>
        )}
      </div>
    </header>
  );
}
