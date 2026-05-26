import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SwipeToDelete } from 'gesture-recipes';
import { Row } from '../Row';

export function VoiceOverScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.hint}>
        Enable VoiceOver (iOS) or TalkBack (Android). The action buttons (Archive, Delete) must be findable
        in the accessibility tree by their labels, even though they're visually hidden behind the row.
      </Text>
      <SwipeToDelete
        rightActions={[
          { id: 'archive', icon: 'archive', label: 'Archive', color: '#007AFF', onPress: () => {} },
          { id: 'delete',  icon: 'trash',   label: 'Delete',  destructive: true, onPress: () => {} },
        ]}
      >
        <Row title="Row with hidden actions" testID="row-voiceover" />
      </SwipeToDelete>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  hint: { padding: 16, color: '#666' },
});
