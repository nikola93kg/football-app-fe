interface LoadingStateProps {
  message?: string;
  className?: string;
  rows?: number;
}

export default function LoadingState({ message, className = '', rows = 5 }: LoadingStateProps) {
  if (message) {
    return (
      <div className={`flex flex-col items-center justify-center gap-3 py-16 text-slate-400 ${className}`}>
        <div
          className="h-8 w-8 animate-spin rounded-full border-2 border-transparent"
          style={{ borderTopColor: '#10B981', borderRightColor: 'rgba(16,185,129,0.3)' }}
        />
        <p className="text-sm">{message}</p>
      </div>
    );
  }

  return (
    <div className={`space-y-3 ${className}`}>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-3 rounded-lg px-1 py-2">
          <div className="skeleton h-4 w-8 shrink-0" />
          <div className="skeleton h-4 flex-1" style={{ opacity: 1 - i * 0.12 }} />
          <div className="skeleton h-4 w-16 shrink-0" />
        </div>
      ))}
    </div>
  );
}
