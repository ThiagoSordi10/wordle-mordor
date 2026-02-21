import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import styles from './ProbabilityChart.module.css';

interface ProbabilityChartProps {
  distribution: Map<string, { probability: number; count: number }> | null;
  selectedGuessWord: string | null;
}

// Chaves já vêm no formato G/Y/X (ex: "GYYXX")
function patternKeyToLabel(key: string): string {
  return key;
}

export function ProbabilityChart({ distribution, selectedGuessWord }: ProbabilityChartProps) {
  if (!distribution || distribution.size === 0) {
    return (
      <div className={styles.wrapper}>
        <h3 className={styles.title}>Distribuição de probabilidade</h3>
        <p className={styles.placeholder}>
          {selectedGuessWord
            ? 'Nenhum padrão para este chute nas candidatas atuais.'
            : 'Selecione um chute na lista para ver a distribuição dos padrões (e a entropia).'}
        </p>
      </div>
    );
  }

  const data = Array.from(distribution.entries())
    .map(([key, { probability, count }]) => ({
      pattern: patternKeyToLabel(key),
      probability: Math.round(probability * 10000) / 100,
      count,
    }))
    .sort((a, b) => b.probability - a.probability)
    .slice(0, 30);

  const maxProb = Math.max(...data.map((d) => d.probability), 1);

  return (
    <div className={styles.wrapper}>
      <h3 className={styles.title}>
        Distribuição por padrão
        {selectedGuessWord && (
          <span className={styles.guessName}> — “{selectedGuessWord.toUpperCase()}”</span>
        )}
      </h3>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} margin={{ top: 8, right: 8, left: 8, bottom: 8 }}>
          <XAxis
            dataKey="pattern"
            tick={{ fontSize: 10 }}
            interval={0}
          />
          <YAxis
            tick={{ fontSize: 11 }}
            tickFormatter={(v) => `${v}%`}
            width={36}
          />
          <Tooltip
            formatter={(value: number) => [`${value}%`, 'Probabilidade']}
            labelFormatter={(label) => `Padrão: ${label}`}
            contentStyle={{ background: '#1a1a1b', border: '1px solid #3a3a3c' }}
          />
          <Bar dataKey="probability" radius={[2, 2, 0, 0]}>
            {data.map((entry) => (
              <Cell
                key={entry.pattern}
                fill={`hsl(${220 - (entry.probability / maxProb) * 120}, 60%, 45%)`}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
