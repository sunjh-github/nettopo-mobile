import React from 'react';
import { Modal, View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { C, healthColor } from '../theme';
import { PANELS } from '../config';

// 节点详情弹层：资源指标、负载口径说明、原生面板入口
export default function NodeDetail({ node, onClose, onOpenUrl }) {
  if (!node) return null;
  const rows = [
    { k: 'CPU 使用率', v: node.cpu, unit: '%', kind: 'cpu' },
    { k: '内存占用', v: node.mem, unit: '%', kind: 'mem' },
    { k: '磁盘占用', v: node.disk, unit: '%', kind: 'disk' },
    { k: '负载率', v: node.loadpct, unit: '%', kind: 'load', note: `load ${node.load1} / ${node.cores} 核` },
  ];
  return (
    <Modal visible animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <TouchableOpacity style={styles.close} onPress={onClose}>
            <Text style={styles.closeText}>✕ 关闭</Text>
          </TouchableOpacity>
          <ScrollView>
            <View style={styles.head}>
              <View style={[styles.dot, { backgroundColor: node.isUp ? C.accent2 : C.danger }]} />
              <Text style={styles.title}>{node.name}</Text>
              <Text style={[styles.status, { color: node.isUp ? C.accent2 : C.danger }]}>
                {node.isUp ? '在线' : '离线'}
              </Text>
            </View>
            <Text style={styles.host}>{node.host} · 运行 {node.uptime || '—'}</Text>
            <Text style={styles.ts}>数据采集 {node.ts || '—'}</Text>

            {rows.map((r) => (
              <View key={r.k} style={styles.metric}>
                <View style={styles.metricTop}>
                  <Text style={styles.metricLabel}>{r.k}</Text>
                  <Text style={[styles.metricVal, { color: healthColor(node.isUp, r.v, r.kind) }]}>
                    {Number(r.v || 0).toFixed(1)}{r.unit}
                  </Text>
                </View>
                <View style={styles.barBg}>
                  <View style={[styles.barFill, {
                    width: `${Math.min(100, Math.max(0, r.v || 0))}%`,
                    backgroundColor: healthColor(node.isUp, r.v, r.kind),
                  }]} />
                </View>
                {r.note && <Text style={styles.note}>{r.note}</Text>}
              </View>
            ))}

            <Text style={styles.tip}>
              负载率 = load ÷ 核数；1.00 = 单核满载。CPU% 与 load 口径不同，勿混读。
            </Text>
            <TouchableOpacity
              style={styles.link}
              onPress={() => onOpenUrl && onOpenUrl(PANELS.dynboard)}
            >
              <Text style={styles.linkText}>打开监控驾驶舱 ↗</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: C.bg, borderTopLeftRadius: 16, borderTopRightRadius: 16, padding: 16, maxHeight: '82%' },
  close: { alignSelf: 'flex-end', marginBottom: 6 },
  closeText: { color: C.muted, fontSize: 13 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  title: { color: C.text, fontSize: 20, fontWeight: '600', flex: 1 },
  status: { fontSize: 13, fontWeight: '600' },
  host: { color: C.muted, fontSize: 12, marginTop: 6 },
  ts: { color: C.muted, fontSize: 11, marginTop: 2, marginBottom: 14 },
  metric: { marginBottom: 14 },
  metricTop: { flexDirection: 'row', justifyContent: 'space-between' },
  metricLabel: { color: C.text, fontSize: 13 },
  metricVal: { fontSize: 13, fontWeight: '600' },
  barBg: { height: 6, borderRadius: 3, backgroundColor: C.panel2, marginTop: 6, overflow: 'hidden' },
  barFill: { height: 6, borderRadius: 3 },
  note: { color: C.muted, fontSize: 11, marginTop: 4 },
  tip: { color: C.muted, fontSize: 11, lineHeight: 18, marginTop: 6, padding: 10, backgroundColor: C.panel, borderRadius: 8 },
  link: { marginTop: 14, padding: 12, backgroundColor: C.panel2, borderRadius: 10, alignItems: 'center', borderWidth: 1, borderColor: C.border },
  linkText: { color: C.accent, fontSize: 13, fontWeight: '500' },
});
