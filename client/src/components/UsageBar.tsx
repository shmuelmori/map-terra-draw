export default function UsageBar({ value, warnAt = 85 }: { value: number; warnAt?: number }) {
  const tone = value > 90 ? 'bg-red-500' : value > warnAt ? 'bg-amber-400' : 'bg-accent';
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-line">
        <div className={`h-full ${tone}`} style={{ width: `${value}%` }} />
      </div>
      <span className="w-12 text-right text-xs tabular-nums text-gray-300">{value.toFixed(1)}%</span>
    </div>
  );
}
