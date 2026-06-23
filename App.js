import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from './src/screens/HomeScreen';
import RoundsScreen from './src/screens/RoundsScreen';
import DrillsScreen from './src/screens/DrillsScreen';
import StatsScreen from './src/screens/StatsScreen';
import GHINScreen from './src/screens/GHINScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: '#2d6a4f',
          tabBarInactiveTintColor: '#aaa',
          tabBarStyle: { paddingBottom: 4 },
          tabBarIcon: ({ focused, color, size }) => {
            const icons = {
              Home: focused ? 'home' : 'home-outline',
              Rounds: focused ? 'golf' : 'golf-outline',
              Stats: focused ? 'stats-chart' : 'stats-chart-outline',
              Drills: focused ? 'barbell' : 'barbell-outline',
              GHIN: focused ? 'person-circle' : 'person-circle-outline',
            };
            return <Ionicons name={icons[route.name]} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Rounds" component={RoundsScreen} />
        <Tab.Screen name="Stats" component={StatsScreen} />
        <Tab.Screen name="Drills" component={DrillsScreen} />
        <Tab.Screen name="GHIN" component={GHINScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
