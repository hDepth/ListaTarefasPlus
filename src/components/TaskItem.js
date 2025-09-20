import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TaskItem({ item }) {
  return (
    <View style={styles.container}>
      <Text style={[styles.title, item.done && styles.done]}>{item.title}</Text>
      {item.description ? <Text style={styles.desc}>{item.description}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 8, borderBottomWidth: 1, borderColor: '#eee' },
  title: { fontSize: 16 },
  desc: { color: '#666', marginTop: 4 },
  done: { textDecorationLine: 'line-through', color: '#999' }
});
