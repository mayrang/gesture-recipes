import 'react-native-gesture-handler';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { VerticalScrollScreen } from './src/screens/VerticalScrollScreen';
import { FastFlickScreen } from './src/screens/FastFlickScreen';
import { FontScaleScreen } from './src/screens/FontScaleScreen';
import { RtlScreen } from './src/screens/RtlScreen';
import { OpenRowScrollScreen } from './src/screens/OpenRowScrollScreen';
import { VoiceOverScreen } from './src/screens/VoiceOverScreen';
import { SpringSettlingScreen } from './src/screens/SpringSettlingScreen';
import { UnmountMidGestureScreen } from './src/screens/UnmountMidGestureScreen';
import { DuplicateIdScreen } from './src/screens/DuplicateIdScreen';
import { OnPressThrowsScreen } from './src/screens/OnPressThrowsScreen';

const Stack = createNativeStackNavigator();
const SCREENS = [
  { name: '01-vertical-scroll', label: 'Vertical scroll during swipe', component: VerticalScrollScreen },
  { name: '02-fast-flick', label: 'Fast flick at low displacement', component: FastFlickScreen },
  { name: '03-font-scale', label: 'Font scale 130%', component: FontScaleScreen },
  { name: '04-rtl', label: 'RTL locale', component: RtlScreen },
  { name: '05-open-row-scroll', label: 'Open row + parent scroll', component: OpenRowScrollScreen },
  { name: '06-voiceover', label: 'VoiceOver accessibility', component: VoiceOverScreen },
  { name: '07-spring-settling', label: 'Spring settling double-fire', component: SpringSettlingScreen },
  { name: '08-unmount', label: 'Unmount mid-gesture', component: UnmountMidGestureScreen },
  { name: '09-duplicate-id', label: 'Duplicate action ids', component: DuplicateIdScreen },
  { name: '10-onpress-throws', label: 'onPress throws', component: OnPressThrowsScreen },
];

function HomeScreen({ navigation }: { navigation: { navigate: (s: string) => void } }) {
  return (
    <FlatList
      data={SCREENS}
      keyExtractor={(s) => s.name}
      renderItem={({ item }) => (
        <Pressable style={styles.item} onPress={() => navigation.navigate(item.name)} testID={`nav-${item.name}`}>
          <Text style={styles.itemText}>{item.label}</Text>
        </Pressable>
      )}
    />
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Home" component={HomeScreen} />
          {SCREENS.map((s) => (
            <Stack.Screen key={s.name} name={s.name} component={s.component} options={{ title: s.label }} />
          ))}
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  item: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#eee' },
  itemText: { fontSize: 15 },
});
