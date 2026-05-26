import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SwipeToDelete } from 'gesture-recipes';
import { Row } from '../Row';

export function DuplicateIdScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.hint}>
        Two actions share id="delete". In dev, a console warning appears; in prod, the duplicate is silently rendered.
      </Text>
      <SwipeToDelete
        rightActions={[
          { id: 'delete', icon: 'trash', label: 'Delete', destructive: true, onPress: () => {} },
          { id: 'delete', icon: 'trash', label: 'Delete2', destructive: true, onPress: () => {} },
        ]}
      >
        <Row title="Duplicate ids" testID="row-duplicate" />
      </SwipeToDelete>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  hint: { padding: 16, color: '#666' },
});
