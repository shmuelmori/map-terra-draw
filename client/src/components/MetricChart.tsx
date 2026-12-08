import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

interface Props {
  title: string;
  data: { timestamp: number }[];
  dataKey: "cpu" | "memory";
  color: string;
}

const time = (t: number) => new Date(t).toLocaleTimeString([], { minute: '2-digit', second: '2-digit' });

export default function MetricChart({ title, data, dataKey, color }: Props) {
  const gradient = `grad-${title.replace(/\W/g, '')}`;
  return (
    <div className="rounded-xl border border-line bg-panel p-4">
      <h3 className="mb-3 text-sm font-medium text-gray-300">{title}</h3>
      <div className="h-56">
        {data.length < 2 ? (
          <div className="flex h-full items-center justify-center text-sm text-gray-500">
            Collecting data…
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={color} stopOpacity={0.4} />
                  <stop offset="100%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#1f2937" vertical={false} />
              <XAxis dataKey="timestamp" tickFormatter={time} stroke="#6b7280" fontSize={11} minTickGap={40} />
              <YAxis domain={[0, 100]} unit="%" stroke="#6b7280" fontSize={11} />
              <Tooltip
                labelFormatter={(t) => time(Number(t))}
                formatter={(v) => [`${v}%`, title]}
                contentStyle={{ background: '#0b0f17', border: '1px solid #1f2937', borderRadius: 8 }}
              />
              <Area type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} fill={`url(#${gradient})`} isAnimationActive={false} />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
