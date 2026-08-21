interface ProgressIndicatorProps {
  current: number;
  total: number;
  label: string;
}

export function ProgressIndicator({ current, total, label }: ProgressIndicatorProps) {
  const percent = total > 0 ? (current / total) * 100 : 0;

  return (
    <div className="progress" aria-label={`${label}, ${current} / ${total}`}>
      <div className="progress__meta">
        <span>{label}</span>
        <span>{current} / {total}</span>
      </div>
      <div className="progress__track" aria-hidden="true">
        <span className="progress__fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
