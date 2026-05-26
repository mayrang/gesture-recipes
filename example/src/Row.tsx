import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export function Row({ title, subtitle, testID }: { title: string; subtitle?: string; testID?: string }) {
  return (
    <View style={styles.row} testID={testID}>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { padding: 16, backgroundColor: '#fff', borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#ccc', minHeight: 64 },
  title: { fontSize: 16, color: '#000' },
  subtitle: { fontSize: 13, color: '#666', marginTop: 4 },
});
