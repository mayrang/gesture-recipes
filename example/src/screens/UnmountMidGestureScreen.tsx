import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { SwipeToDelete } from 'gesture-recipes';
import { Row } from '../Row';

export function UnmountMidGestureScreen() {
  const [mounted, setMounted] = React.useState(true);
  return (
    <View style={styles.container}>
      <Text style={styles.hint}>Start swiping the row, then hit Unmount while your finger is still down. No warnings expected.</Text>
      <Pressable style={styles.btn} onPress={() => setMounted((m) => !m)} testID="unmount-toggle">
        <Text>{mounted ? 'Unmount' : 'Mount'} the row</Text>
      </Pressable>
      {mounted && (
        <SwipeToDelete onDelete={() => {}}>
          <Row title="Drag and unmount" testID="row-unmount" />
        </SwipeToDelete>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  hint: { padding: 16, color: '#666' },
  btn: { padding: 12, backgroundColor: '#eee', margin: 12, alignItems: 'center' },
});
