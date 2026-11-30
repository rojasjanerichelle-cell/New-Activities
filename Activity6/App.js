
import React from 'react';
import { Text } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { AppProvider } from './AppContext';
import DashboardTab from './DashboardTab';
import SettingsTab from './SettingsTab';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerStyle: {
              backgroundColor: '#347FC1'
            },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: {
              fontWeight: 'bold'
            },
            tabBarActiveTintColor: '#347FC1',
            tabBarInactiveTintColor: '#999999',
            tabBarStyle: {
              height: 65,
              paddingBottom: 8,
              paddingTop: 8
            }
          }}
        >

          <Tab.Screen
            name="Dashboard"
            component={DashboardTab}
            options={{
              title: 'Student Dashboard',
              tabBarLabel: 'Dashboard',
              tabBarIcon: () => (
                <Text style={{ fontSize: 20 }}>🏠</Text>
              )
            }}
          />

          <Tab.Screen
            name="Settings"
            component={SettingsTab}
            options={{
              title: 'Student Settings',
              tabBarLabel: 'Settings',
              tabBarIcon: () => (
                <Text style={{ fontSize: 20 }}>⚙️</Text>
              )
            }}
          />

        </Tab.Navigator>
      </NavigationContainer>
    </AppProvider>
  );
}
