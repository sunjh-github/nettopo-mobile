import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { C } from '../theme';

// 公网出口：IP、负载、UPS 状态（netdash 数据源）
export default function ExitList({ exits }) {
  return (
    <View style={styles.wrap}>
      {exits.map((e) => (
        <View key={e.name + e.ip} style={styles.card}>
          <View style={styles.head}>
            <View style={[styles.dot, { backgroundColor: e.isUp ? C.accent2 : C.danger }]} />
            <Text style={styles.name}>{e.name}</Text>
            <Text style={[styles.st, { color: e.isUp ? C.accent2 : C.danger }]}>{e.isUp ? '在线' : '离线'}</Text>
          </View>
          <View style={styles.grid}>
            <Text style={styles.k}>出口 IP</Text><Text style={styles.v}>{e.ip || '—'}</Text>
            <Text style={styles.k}>负载</Text><Text style={styles.v}>{e.load || '—'}</Text>
            <Text style={styles.k}>内存/Swap</Text><Text style={styles.v}>{e.mem ?? '—'}% / {e.swap ?? '—'}%</Text>
            <Text style={styles.k}>UPS</Text><Text style={[styles.v, { color: e.ups_stat ? C.warn : C.muted }]}>{e.ups_stat || '正常'}</Text>
            <Text style={styles.k}>上报</Text><Text style={styles.v}>{e.stale ? '已过期' : `${e.age ?? '—'}s 前`}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { padding: 12 },
  card: { backgroundColor: C.panel, borderRadius: 10, borderWidth: 1, borderColor: C.border, padding: 12, marginBottom: 10 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 10 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  name: { color: C.text, fontSize: 14, fontWeight: '600', flex: 1 },
  st: { fontSize: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  k: { color: C.muted, fontSize: 11, width: '32%', paddingVertical: 3 },
  v: { color: C.text, fontSize: 11, width: '68%', paddingVertical: 3, fontFamily: 'monospace' },
});
