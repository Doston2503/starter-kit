import type { ReactNode } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import Sparkline from './Sparkline';

interface KpiCardProps {
  label: string;
  icon: ReactNode;
  value: string;
  delta?: string;
  deltaDir?: 'up' | 'down';
  vs?: string;
  spark?: number[];
  sparkColor?: string;
}

export default function KpiCard({
  label,
  icon,
  value,
  delta,
  deltaDir = 'up',
  vs,
  spark,
  sparkColor,
}: KpiCardProps) {
  return (
    <div className="kpi">
      <div className="lbl">
        <span className="ic">{icon}</span>
        {label}
      </div>
      <div className="val">{value}</div>
      {delta && (
        <div className={`delta ${deltaDir}`}>
          {deltaDir === 'up' ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
          {delta} {vs && <span className="vs">{vs}</span>}
        </div>
      )}
      {spark && (
        <span className="spark" style={{ color: sparkColor }}>
          <Sparkline data={spark} />
        </span>
      )}
    </div>
  );
}
