# 网络拓扑 App（nettopo-mobile）

手机端树形网络拓扑监控 App。以「根 → 分组 → 节点 → 指标」的树形结构，展示服务器与网络的实时运行情况。数据源为 amd1 监控中心的 dynboard 聚合接口，每 10 秒自动刷新。

一套 React Native（Expo）代码，同时支持 iOS 与 Android。

---

## 一、它展示什么

- **拓扑树**：我的网络 → 云服务器 / NAS 存储 / 计算节点 → 各节点（在线状态、CPU、内存、磁盘、负载率）
- **健康度**：在线节点数、可用性探测通过数、公网出口在线数
- **可用性**：Gatus 13 项探测，按组展示（外网链路、甲骨文工作台、群晖、飞牛等）
- **公网出口**：出口 IP、负载、内存/Swap、UPS 状态
- **节点详情**：点节点弹出资源指标条 + 负载口径说明 + 驾驶舱直达

数据来源：`http://100.123.224.95:8098/api/all`，返回 `nodes` / `probes` / `exits` 三类实体，字段映射见 `src/api.js`。

## 二、前置条件（重要）

手机必须与 amd1 在**同一个 Tailscale tailnet** 内，否则取不到数据（App 会显示「取数失败」横幅）。

1. 手机安装 Tailscale（iOS App Store / Android Google Play / 官网 APK），登录同一账号。
2. 确认能访问 `http://100.123.224.95:8098/api/all`（浏览器打开应返回 JSON）。
3. 若 amd1 的 tailnet 地址变更，只改 `src/config.js` 的 `HOST` 一处。

> 本项目不含任何密码、token、私钥。全部为只读 HTTP 请求。

## 三、本地运行（最快预览）

需要 Node 20+。

```bash
npm install
npm start
```

- **真机扫码**：手机装 Expo Go，扫终端上的二维码。
  - iOS：用相机扫；Android：用 Expo Go 内扫码。
  - 手机与电脑需在同一局域网。
- **Web 预览**：`npm run web`，浏览器打开（便于先看界面，数据同样可通）。
- **指定平台**：`npm run ios` / `npm run android`（需已配置模拟器/Xcode）。

## 四、打包成可安装的 App

两条路径，推荐 EAS（无需本地 SDK）。

### 路径 A：EAS 云端构建（推荐）

```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview   # 出 APK
eas build -p ios --profile preview        # 出 IPA（需 Apple 开发者账号）
```

构建完成后按提示下载安装，或用二维码装到手机。

### 路径 B：本地构建

需先装 Android Studio（Android）或 Xcode（iOS），然后：

```bash
npx expo prebuild
npx expo run:android    # 或 run:ios
```

## 五、推送到 GitHub

```bash
git init
git add .
git commit -m "init: 网络拓扑 App，读取 dynboard /api/all"
git remote add origin <你的仓库地址>
git branch -M main
git push -u origin main
```

仓库建议设为 Private（含内网地址信息，虽无凭据）。

## 六、目录结构

```
nettopo-mobile/
├── App.js                 # 入口：Tab 切换、定时刷新、下拉刷新、错误兜底
├── app.json               # Expo 配置（包名 cn.sunjh.nettopo）
├── src/
│   ├── config.js          # HOST、端点、刷新间隔、分组规则（改地址只动这里）
│   ├── api.js             # 取数 + 归一化 + 树形组织
│   ├── theme.js           # 配色与状态色
│   └── components/
│       ├── HealthBar.js   # 顶部健康度卡
│       ├── TreeView.js    # 树形拓扑（可折叠）
│       ├── NodeDetail.js  # 节点详情弹层
│       ├── ProbeList.js   # 可用性探测
│       └── ExitList.js    # 公网出口
└── assets/                # 图标目录（图标未随仓库推送，见「已知限制」）
```

## 七、已知限制

- 手机不在 tailnet 内时无法取实时数据；本项目不含公网反代，如需外网访问需另行评估鉴权方案。
- 仓库未包含应用图标（二进制文件无法通过当前推送接口上传）；Expo 会使用默认图标。如需自定义，在本地 `assets/icon.png` 放 1024×1024 图标并在 `app.json` 的 `expo.icon` 与 `expo.web.favicon` 引用它。
- 节点分组按名称正则归类，新命名规则外的节点进「其他节点」，可在 `src/config.js` 调整 `GROUP_RULES`。
- 数据采集时点以接口返回的 `now` / `ts` 为准；指标为只读快照，非实时流。

---

数据基线：`~/ai-hub/00-索引/链路真值.yaml`（2026-12-15）。地址 `100.64.0.0/24` 已废弃，本项目使用新 tailnet 地址。
