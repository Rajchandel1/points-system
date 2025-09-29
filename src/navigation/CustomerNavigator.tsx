import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {CustomerTabParamList} from '../types';
import {theme} from '../theme';

// Customer Screens
import DashboardScreen from '../screens/customer/DashboardScreen';
import ProfileScreen from '../screens/customer/ProfileScreen';
import WalletScreen from '../screens/customer/WalletScreen';
import HistoryScreen from '../screens/customer/HistoryScreen';
import ReferScreen from '../screens/customer/ReferScreen';

const Tab = createBottomTabNavigator<CustomerTabParamList>();

const CustomerNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        tabBarIcon: ({focused, color, size}) => {
          let iconName: string;

          switch (route.name) {
            case 'Home':
              iconName = 'home';
              break;
            case 'Profile':
              iconName = 'person';
              break;
            case 'Wallet':
              iconName = 'account-balance-wallet';
              break;
            case 'History':
              iconName = 'history';
              break;
            case 'Referrals':
              iconName = 'people';
              break;
            default:
              iconName = 'home';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.secondary,
        tabBarStyle: {
          backgroundColor: 'white',
          borderTopColor: theme.colors.surface,
          borderTopWidth: 1,
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        headerShown: false,
      })}>
      <Tab.Screen
        name="Home"
        component={DashboardScreen}
        options={{
          title: 'Dashboard',
        }}
      />
      <Tab.Screen
        name="Wallet"
        component={WalletScreen}
        options={{
          title: 'Points',
        }}
      />
      <Tab.Screen
        name="History"
        component={HistoryScreen}
        options={{
          title: 'History',
        }}
      />
      <Tab.Screen
        name="Referrals"
        component={ReferScreen}
        options={{
          title: 'Referrals',
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Profile',
        }}
      />
    </Tab.Navigator>
  );
};

export default CustomerNavigator;
