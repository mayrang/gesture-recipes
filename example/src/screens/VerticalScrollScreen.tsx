import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { SwipeToDelete } from 'gesture-recipes';
import { Row } from '../Row';

const ITEMS = Array.from({ length: 50 }, (_, i) => ({ id: String(i), title: `Item ${i}` }));

export function VerticalScrollScreen() {
  const [items, setItems] = React.useState(ITEMS);
  return (
    <FlatList
      data={items}
      keyExtractor={(i) => i.id}
      renderItem={({ item }) => (
        <SwipeToDelete onDelete={() => setItems((xs) => xs.filter((x) => x.id !== item.id))}>
          <Row title={item.title} testID={`row-${item.id}`} />
        </SwipeToDelete>
      )}
      contentContainerStyle={styles.list}
    />
  );
}

const styles = StyleSheet.create({ list: { paddingBottom: 32 } });
