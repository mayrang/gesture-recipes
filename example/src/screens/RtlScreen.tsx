import React from 'react';
import { I18nManager, View, Text, StyleSheet, Pressable } from 'react-native';
import { SwipeToDelete } from 'gesture-recipes';
import { Row } from '../Row';

export function RtlScreen() {
  const [rtl, setRtl] = React.useState(I18nManager.isRTL);
  return (
    <View style={styles.container}>
      <Text style={styles.hint}>RTL locale (Arabic/Hebrew). Right actions should appear on the LEFT side and respond to swipe-right.</Text>
      <Pressable
        style={styles.toggle}
        testID="rtl-toggle"
        onPress={() => { I18nManager.forceRTL(!rtl); setRtl(!rtl); }}
      >
        <Text>Toggle RTL (requires app restart): currently {String(rtl)}</Text>
      </Pressable>
      <SwipeToDelete onDelete={() => {}}>
        <Row title="Swipe me" testID="row-rtl" />
      </SwipeToDelete>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  hint: { padding: 16, color: '#666' },
  toggle: { padding: 12, backgroundColor: '#eee', margin: 12 },
});
