// 深色 Bento 风格，对齐用户既有驾驶舱视觉（off-black + 天蓝/翠绿）
export const C = {
  bg: '#0b1220',
  panel: '#121c2e',
  panel2: '#16233a',
  border: '#24324a',
  text: '#e6edf7',
  muted: '#8ba0bd',
  accent: '#38bdf8',   // 天蓝
  accent2: '#34d399',  // 翠绿
  warn: '#fbbf24',
  danger: '#f87171',
  info: '#60a5fa',
  idle: '#64748b',
};

export function healthColor(isUp, value, kind) {
  if (!isUp) return C.danger;
  if (kind === 'disk' && value >= 80) return C.warn;
  if (kind === 'cpu' && value >= 85) return C.warn;
  if (kind === 'load' && value >= 100) return C.warn;
  return C.accent2;
}
