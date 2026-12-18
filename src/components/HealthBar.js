import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { C } from '../theme';

// 顶部健康度汇总卡：在线节点 / 可用性探测 / 公网出口
export default function HealthBar({ summary }) {
  const items = [
    { label: '在线节点', value: summary.nodesUp, total: summary.nodesTotal, color: C.accent2 },
    { label: '可用性探测', value: summary.probeOk, total: summary.probeTotal, color: C.accent },
    { label: '公网出口', value: summary.exitUp, total: summary.exitTotal, color: C.accent2 },
  ];
  return (
    <View style={styles.row}>
      {items.map((it) => {
        const bad = it.value < it.total;
        return (
          <View key={it.label} style={styles.card}>
            <Text style={styles.label}>{it.label}</Text>
            <Text style={[styles.value, { color: bad ? C.warn : it.color }]}>
              {it.value}<Text style={styles.total}>/{it.total}</Text>
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8, paddingHorizontal: 12, marginBottom: 10 },
  card: {
    flex: 1, backgroundColor: C.panel, borderWidth: 1, borderColor: C.border,
    borderRadius: 10, paddingVertical: 10, paddingHorizontal: 10,
  },
  label: { color: C.muted, fontSize: 11 },
  value: { fontSize: 20, fontWeight: '600', marginTop: 4 },
  total: { color: C.muted, fontSize: 13, fontWeight: '400' },
});
