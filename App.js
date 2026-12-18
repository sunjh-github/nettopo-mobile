import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  SafeAreaView, View, Text, ScrollView, TouchableOpacity,
  RefreshControl, StatusBar, Linking, StyleSheet, ActivityIndicator,
} from 'react-native';
import { fetchAll } from './src/api';
import { REFRESH_MS } from './src/config';
import { C } from './src/theme';
import HealthBar from './src/components/HealthBar';
import TreeView from './src/components/TreeView';
import ProbeList from './src/components/ProbeList';
import ExitList from './src/components/ExitList';
import NodeDetail from './src/components/NodeDetail';

const TABS = [
  { key: 'tree', label: '拓扑' },
  { key: 'probes', label: '可用性' },
  { key: 'exits', label: '出口' },
];

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tab, setTab] = useState('tree');
  const [selected, setSelected] = useState(null);
  const timer = useRef(null);

  const load = useCallback(async (showSpinner = false) => {
    if (showSpinner) setLoading(true);
    try {
      const d = await fetchAll();
      setData(d);
      setError(null);
    } catch (e) {
      setError(e.message || '取数失败');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load(true);
    timer.current = setInterval(() => load(false), REFRESH_MS);
    return () => clearInterval(timer.current);
  }, [load]);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />
      <View style={styles.header}>
        <View>
          <Text style={styles.h1}>网络拓扑</Text>
          <Text style={styles.h2}>
            {data ? `更新于 ${shortTime(data.now)} · 每 10 秒刷新` : 'Tailscale 内网监控'}
          </Text>
        </View>
        <TouchableOpacity onPress={() => load(true)} style={styles.refreshBtn}>
          <Text style={styles.refreshTxt}>↻</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tabs}>
        {TABS.map((t) => (
          <TouchableOpacity
            key={t.key}
            style={[styles.tab, tab === t.key && styles.tabActive]}
            onPress={() => setTab(t.key)}
          >
            <Text style={[styles.tabText, tab === t.key && styles.tabTextActive]}>{t.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {error && (
        <TouchableOpacity style={styles.errBanner} onPress={() => load(true)}>
          <Text style={styles.errText}>⚠ 取数失败：{error} — 确认手机已连 Tailscale，点击重试</Text>
        </TouchableOpacity>
      )}

      <ScrollView
        style={styles.body}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={() => load(false)} tintColor={C.accent} />}
      >
        {!data && loading && (
          <View style={styles.center}><ActivityIndicator color={C.accent} /><Text style={styles.loadingTxt}>连接监控中心…</Text></View>
        )}
        {data && (
          <>
            <HealthBar summary={data.summary} />
            {tab === 'tree' && (
              <TreeView tree={data.tree} summary={data.summary} onSelectNode={setSelected} />
            )}
            {tab === 'probes' && <ProbeList probes={data.probes} />}
            {tab === 'exits' && <ExitList exits={data.exits} />}
            <Text style={styles.footer}>
              数据源 dynboard /api/all · {data.nodes.length} 节点 / {data.probes.length} 探测 / {data.exits.length} 出口
            </Text>
          </>
        )}
      </ScrollView>

      <NodeDetail node={selected} onClose={() => setSelected(null)} onOpenUrl={(u) => Linking.openURL(u).catch(() => {})} />
    </SafeAreaView>
  );
}

function shortTime(iso) {
  if (!iso) return '—';
  const m = String(iso).match(/\d{2}-\d{2} \d{2}:\d{2}(:\d{2})?/);
  return m ? m[0] : String(iso).slice(11, 19) || String(iso);
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8 },
  h1: { color: C.text, fontSize: 20, fontWeight: '700' },
  h2: { color: C.muted, fontSize: 11, marginTop: 2 },
  refreshBtn: { width: 36, height: 36, borderRadius: 10, backgroundColor: C.panel, borderWidth: 1, borderColor: C.border, alignItems: 'center', justifyContent: 'center' },
  refreshTxt: { color: C.accent, fontSize: 20 },
  tabs: { flexDirection: 'row', paddingHorizontal: 12, gap: 6, marginBottom: 8 },
  tab: { flex: 1, paddingVertical: 8, borderRadius: 9, backgroundColor: C.panel, borderWidth: 1, borderColor: C.border, alignItems: 'center' },
  tabActive: { backgroundColor: C.panel2, borderColor: C.accent },
  tabText: { color: C.muted, fontSize: 13 },
  tabTextActive: { color: C.accent, fontWeight: '600' },
  errBanner: { marginHorizontal: 12, marginBottom: 8, padding: 10, backgroundColor: 'rgba(248,113,113,0.12)', borderWidth: 1, borderColor: C.danger, borderRadius: 8 },
  errText: { color: C.danger, fontSize: 12 },
  body: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 80, gap: 12 },
  loadingTxt: { color: C.muted, fontSize: 13 },
  footer: { color: C.muted, fontSize: 10, textAlign: 'center', padding: 16 },
});
