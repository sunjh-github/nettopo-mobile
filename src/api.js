import { ENDPOINTS, GROUP_RULES } from './config';

// 拉取动态驾驶舱聚合数据。带超时与错误透传，便于界面展示「离线/取数失败」。
export async function fetchAll(timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(ENDPOINTS.all, {
      signal: controller.signal,
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return normalize(data);
  } finally {
    clearTimeout(timer);
  }
}

// 把后端扁平节点组织成树形：根 -> 分组 -> 节点
function groupOf(name) {
  for (const rule of GROUP_RULES) {
    if (rule.match({ name })) return rule.name;
  }
  return '其他节点';
}

function normalize(data) {
  const now = data.now || new Date().toISOString();
  const nodes = (data.nodes || []).map((n) => ({
    ...n,
    group: groupOf(n.name),
    isUp: n.status === 'up',
    cpu: num(n.cpu),
    mem: num(n.mem),
    disk: num(n.disk),
    loadpct: num(n.loadpct),
  }));

  const groups = {};
  for (const n of nodes) {
    (groups[n.group] = groups[n.group] || []).push(n);
  }
  // 固定分组顺序，保证树稳定
  const order = [...GROUP_RULES.map((r) => r.name), '其他节点'];
  const tree = order
    .filter((g) => groups[g])
    .map((g) => ({ name: g, nodes: groups[g] }));

  const probes = (data.probes || []).map((p) => ({ ...p, ok: p.ok === true }));
  const exits = (data.exits || []).map((e) => ({ ...e, isUp: e.exit === 'up' }));

  return {
    now,
    tree,
    nodes,
    probes,
    exits,
    summary: {
      nodesUp: typeof data.node_up === 'number' ? data.node_up : nodes.filter((n) => n.isUp).length,
      nodesTotal: nodes.length,
      probeOk: typeof data.probe_ok === 'number' ? data.probe_ok : probes.filter((p) => p.ok).length,
      probeTotal: probes.length,
      exitUp: typeof data.exit_up === 'number' ? data.exit_up : exits.filter((e) => e.isUp).length,
      exitTotal: exits.length,
    },
    errors: data.errors || [],
  };
}

function num(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}
