import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { SwipeProvider, SwipeToDelete, useSwipeContext } from 'gesture-recipes';
import { Row } from '../Row';

const ITEMS = Array.from({ length: 30 }, (_, i) => ({ id: String(i), title: `Item ${i}` }));

function List() {
  const ctx = useSwipeContext();
  return (
    <FlatList
      data={ITEMS}
      keyExtractor={(i) => i.id}
      onScrollBeginDrag={() => ctx?.notifyScroll()}
      renderItem={({ item }) => (
        <SwipeToDelete onDelete={() => {}}>
          <Row title={item.title} testID={`row-${item.id}`} />
        </SwipeToDelete>
      )}
      contentContainerStyle={styles.list}
    />
  );
}

export function OpenRowScrollScreen() {
  return (
    <SwipeProvider>
      <List />
    </SwipeProvider>
  );
}

const styles = StyleSheet.create({ list: { paddingBottom: 32 } });
