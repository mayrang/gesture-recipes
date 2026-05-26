import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SwipeToDelete } from 'gesture-recipes';
import { Row } from '../Row';

export function OnPressThrowsScreen() {
  const [closed, setClosed] = React.useState(true);
  return (
    <View style={styles.container}>
      <Text style={styles.hint}>The Delete action throws. The row must still animate closed.</Text>
      <SwipeToDelete
        onOpenChange={(open) => setClosed(!open)}
        rightActions={[
          { id: 'boom', icon: 'trash', label: 'Boom', destructive: true, onPress: () => { throw new Error('boom'); } },
        ]}
      >
        <Row title="Action throws" testID="row-throws" />
      </SwipeToDelete>
      <Text testID="state-closed">closed={String(closed)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  hint: { padding: 16, color: '#666' },
});
