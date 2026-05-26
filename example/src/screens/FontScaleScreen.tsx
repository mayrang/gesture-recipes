import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { SwipeToDelete } from 'gesture-recipes';
import { Row } from '../Row';

export function FontScaleScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.hint}>Action button labels must not clip at 130% font scale.</Text>
      <SwipeToDelete
        rightActions={[
          { id: 'archive', icon: 'archive', label: 'Archive Now', color: '#007AFF', onPress: () => {} },
          { id: 'delete',  icon: 'trash',   label: 'Delete Forever', destructive: true, onPress: () => {} },
        ]}
      >
        <Row title="Swipe me" testID="row-fontscale" />
      </SwipeToDelete>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  hint: { padding: 16, color: '#666' },
});
