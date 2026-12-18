import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { C, healthColor } from '../theme';

// 树形：根 -> 分组 -> 节点。可折叠，节点显示状态点与核心指标。
export default function TreeView({ tree, summary, onSelectNode }) {
  const [collapsed, setCollapsed] = useState({});
  const toggle = (key) => setCollapsed((s) => ({ ...s, [key]: !s[key] }));

  return (
    <View style={styles.wrap}>
      <Branch line>
        <TouchableOpacity style={styles.root} onPress={() => toggle('__root')}>
          <Text style={styles.rootDot}>◈</Text>
          <Text style={styles.rootText}>我的网络 · tailnet</Text>
          <Text style={styles.rootBadge}>{summary.nodesUp}/{summary.nodesTotal} 在线</Text>
          <Text style={styles.caret}>{collapsed.__root ? '▸' : '▾'}</Text>
        </TouchableOpacity>

        {!collapsed.__root && (
          <View style={styles.children}>
            {tree.map((group) => {
              const gkey = 'g:' + group.name;
              const up = group.nodes.filter((n) => n.isUp).length;
              return (
                <Branch key={group.name} line>
                  <TouchableOpacity style={styles.group} onPress={() => toggle(gkey)}>
                    <Text style={styles.groupDot}>▦</Text>
                    <Text style={styles.groupText}>{group.name}</Text>
                    <Text style={styles.groupBadge}>{up}/{group.nodes.length}</Text>
                    <Text style={styles.caret}>{collapsed[gkey] ? '▸' : '▾'}</Text>
                  </TouchableOpacity>

                  {!collapsed[gkey] && (
                    <View style={styles.children}>
                      {group.nodes.map((node) => (
                        <Branch key={node.name} line last>
                          <TouchableOpacity
                            style={styles.node}
                            onPress={() => onSelectNode && onSelectNode(node)}
                          >
                            <View style={[styles.dot, { backgroundColor: node.isUp ? C.accent2 : C.danger }]} />
                            <View style={styles.nodeBody}>
                              <Text style={styles.nodeName}>{node.name}</Text>
                              <Text style={styles.nodeMeta}>
                                {node.isUp
                                  ? `CPU ${fmt(node.cpu)}% · 内存 ${fmt(node.mem)}% · 盘 ${fmt(node.disk)}%`
                                  : `离线 · 末次 ${node.ts || '—'}`}
                              </Text>
                            </View>
                            <View style={styles.loadBox}>
                              <Text style={[styles.load, { color: healthColor(node.isUp, node.loadpct, 'load') }]}>
                                {node.isUp ? `负载 ${Math.round(node.loadpct)}%` : 'DOWN'}
                              </Text>
                              <Text style={styles.more}>详情 ›</Text>
                            </View>
                          </TouchableOpacity>
                        </Branch>
                      ))}
                    </View>
                  )}
                </Branch>
              );
            })}
          </View>
        )}
      </Branch>
    </View>
  );
}

// 带竖线 worker 的分支容器，营造树形连线
function Branch({ children, line }) {
  return (
    <View style={styles.branch}>
      {line && <View style={styles.spine} />}
      <View style={styles.branchContent}>{children}</View>
    </View>
  );
}

const fmt = (n) => Number(n || 0).toFixed(0);

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: 12, paddingBottom: 8 },
  branch: { flexDirection: 'row' },
  spine: { width: 18, borderLeftWidth: 1.5, borderLeftColor: C.border, marginLeft: 8 },
  branchContent: { flex: 1, paddingLeft: 6 },
  children: { marginTop: 4 },
  root: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: C.panel2, borderWidth: 1, borderColor: C.border,
    borderRadius: 10, paddingVertical: 10, paddingHorizontal: 12,
  },
  rootDot: { color: C.accent, fontSize: 16 },
  rootText: { color: C.text, fontSize: 14, fontWeight: '600', flex: 1 },
  rootBadge: { color: C.accent2, fontSize: 12 },
  caret: { color: C.muted, fontSize: 12, width: 12, textAlign: 'center' },
  group: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: C.panel, borderWidth: 1, borderColor: C.border,
    borderRadius: 9, paddingVertical: 8, paddingHorizontal: 10, marginTop: 6,
  },
  groupDot: { color: C.accent, fontSize: 13 },
  groupText: { color: C.text, fontSize: 13, fontWeight: '500', flex: 1 },
  groupBadge: { color: C.muted, fontSize: 12 },
  node: {
    flexDirection: 'row', alignItems: 'center', gap: 9,
    backgroundColor: C.panel, borderWidth: 1, borderColor: C.border,
    borderRadius: 9, paddingVertical: 8, paddingHorizontal: 10, marginTop: 5,
  },
  dot: { width: 8, height: 8, borderRadius: 4 },
  nodeBody: { flex: 1 },
  nodeName: { color: C.text, fontSize: 13, fontWeight: '500' },
  nodeMeta: { color: C.muted, fontSize: 11, marginTop: 2 },
  loadBox: { alignItems: 'flex-end' },
  load: { fontSize: 12, fontWeight: '600' },
  more: { color: C.accent, fontSize: 10, marginTop: 2 },
});
