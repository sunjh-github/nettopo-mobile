import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { C } from '../theme';

// 可用性探测：按 group 分组展示（Gatus 数据源）
export default function ProbeList({ probes }) {
  const groups = {};
  probes.forEach((p) => (groups[p.group || '未分组'] = groups[p.group || '未分组'] || []).push(p));
  return (
    <View style={styles.wrap}>
      {Object.keys(groups).map((g) => {
        const list = groups[g];
        const ok = list.filter((p) => p.ok).length;
        return (
          <View key={g} style={styles.group}>
            <View style={styles.groupHead}>
              <Text style={styles.groupName}>{g}</Text>
              <Text style={[styles.groupCount, { color: ok === list.length ? C.accent2 : C.warn }]}>
                {ok}/{list.length}
              </Text>
            </View>
            {list.map((p) => (
              <View key={p.name} style={styles.row}>
                <View style={[styles.dot, { backgroundColor: p.ok ? C.accent2 : C.danger }]} />
                <Text style={styles.name} numberOfLines={1}>{p.name}</Text>
                <Text style={styles.dur}>{Number(p.dur || 0).toFixed(1)}s</Text>
              </View>
            ))}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { padding: 12 },
  group: { marginBottom: 14, backgroundColor: C.panel, borderRadius: 10, borderWidth: 1, borderColor: C.border, overflow: 'hidden' },
  groupHead: { flexDirection: 'row', justifyContent: 'space-between', padding: 10, borderBottomWidth: 1, borderBottomColor: C.border },
  groupName: { color: C.text, fontSize: 13, fontWeight: '600' },
  groupCount: { fontSize: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 9, paddingVertical: 8, paddingHorizontal: 10, borderBottomWidth: 0.5, borderBottomColor: C.border },
  dot: { width: 7, height: 7, borderRadius: 4 },
  name: { color: C.text, fontSize: 12, flex: 1 },
  dur: { color: C.muted, fontSize: 11 },
});
