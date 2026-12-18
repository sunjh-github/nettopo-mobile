// 监控数据源配置
// 手机需安装 Tailscale 并加入同一 tailnet，才能访问下面的地址。
// 若 amd1 地址变化，只改 HOST 一处即可。

const HOST = '100.123.224.95'; // amd1 监控中心当前 tailnet 地址（链路真值 2026-12-15）

export const DYNBOARD_BASE = `http://${HOST}:8098`;

export const ENDPOINTS = {
  all: `${DYNBOARD_BASE}/api/all`,        // 节点+探测+出口聚合（主数据）
  patrol: `${DYNBOARD_BASE}/api/patrol`,  // 主机巡检
  egress: `${DYNBOARD_BASE}/api/egress`,  // 出站流量
};

// 原生面板直达链接（点击跳转浏览器）
export const PANELS = {
  gatus: `http://${HOST}:18085/`,
  netdash: `http://${HOST}:8099/`,
  beszel: `http://${HOST}:18091/`,
  homepage: `http://${HOST}:3000/`,
  dynboard: `http://${HOST}:8098/`,
};

export const REFRESH_MS = 10000; // 每 10 秒刷新，与 dynboard 同步

// 节点分组：按命名规则归类。新节点默认进「其他节点」。
export const GROUP_RULES = [
  { name: '云服务器', match: (n) => /oracle|a1|txcloud|aws|tokyo/i.test(n.name) },
  { name: 'NAS 存储', match: (n) => /synology|fnos|nas/i.test(n.name) },
  { name: '计算节点', match: (n) => /amd|mac|win|pc/i.test(n.name) },
];
