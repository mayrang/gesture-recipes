import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SwipeToDelete } from 'gesture-recipes';
import { Row } from '../Row';

export function SpringSettlingScreen() {
  const [fires, setFires] = React.useState(0);
  return (
    <View style={styles.container}>
      <Text style={styles.hint}>
        Swipe to open, then rapidly tap Delete BEFORE the spring fully settles. Counter must increment by exactly 1.
      </Text>
      <SwipeToDelete
        rightActions={[
          { id: 'delete', icon: 'trash', label: 'Delete', destructive: true, onPress: () => setFires((n) => n + 1) },
        ]}
      >
        <Row title="Rapid-tap test" testID="row-settling" />
      </SwipeToDelete>
      <Text testID="fires-count">fires={fires}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  hint: { padding: 16, color: '#666' },
});
