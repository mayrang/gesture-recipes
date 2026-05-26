import React from 'react';
import { SwipeToDelete } from 'gesture-recipes';
import { Row } from '../Row';
import { View, Text, StyleSheet } from 'react-native';

export function FastFlickScreen() {
  const [open, setOpen] = React.useState(false);
  const [deleted, setDeleted] = React.useState(false);
  return (
    <View style={styles.container}>
      <Text style={styles.hint}>Flick the row left very quickly. Expected: opens even though displacement is small.</Text>
      {!deleted && (
        <SwipeToDelete onOpenChange={setOpen} onDelete={() => setDeleted(true)}>
          <Row title="Flick me" testID="row-flick" />
        </SwipeToDelete>
      )}
      <Text testID="state-open">open={String(open)}</Text>
      <Text testID="state-deleted">deleted={String(deleted)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  hint: { padding: 16, color: '#666' },
});
