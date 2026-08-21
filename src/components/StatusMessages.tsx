import { PrimaryButton } from "./Buttons";

export function LoadingState() {
  return (
    <div className="loading-state" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <div>
        <p>작성한 문장을 분석하고 있어요...</p>
        <span>문법과 표현을 나누어 살펴보는 중입니다.</span>
      </div>
    </div>
  );
}

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div className="error-message" role="alert">
      <div>
        <strong>첨삭 결과를 불러오지 못했습니다.</strong>
        <p>{message}</p>
      </div>
      {onRetry && <PrimaryButton onClick={onRetry}>다시 시도</PrimaryButton>}
    </div>
  );
}
