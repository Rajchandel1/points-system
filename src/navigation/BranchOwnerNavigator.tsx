import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {BranchOwnerTabParamList} from '../types';
import {theme} from '../theme';

// Branch Owner Screens
import DashboardScreen from '../screens/branch/DashboardScreen';
import ScannerScreen from '../screens/branch/ScannerScreen';
import RedemptionScreen from '../screens/branch/RedemptionScreen';
import ReportsScreen from '../screens/branch/ReportsScreen';
import ProfileScreen from '../screens/branch/ProfileScreen';

const Tab = createBottomTabNavigator<BranchOwnerTabParamList>();

const BranchOwnerNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        tabBarIcon: ({focused, color, size}) => {
          let iconName: string;

          switch (route.name) {
            case 'Scanner':
              iconName = 'qr-code-scanner';
              break;
            case 'Redemptions':
              iconName = 'redeem';
              break;
            case 'Wallet':
              iconName = 'account-balance-wallet';
              break;
            case 'Reports':
              iconName = 'assessment';
              break;
            case 'Insights':
              iconName = 'insights';
              break;
            default:
              iconName = 'dashboard';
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
        name="Scanner"
        component={ScannerScreen}
        options={{
          title: 'QR Scanner',
        }}
      />
      <Tab.Screen
        name="Redemptions"
        component={RedemptionScreen}
        options={{
          title: 'Redemptions',
        }}
      />
      <Tab.Screen
        name="Wallet"
        component={DashboardScreen}
        options={{
          title: 'Dashboard',
        }}
      />
      <Tab.Screen
        name="Reports"
        component={ReportsScreen}
        options={{
          title: 'Reports',
        }}
      />
      <Tab.Screen
        name="Insights"
        component={ProfileScreen}
        options={{
          title: 'Profile',
        }}
      />
    </Tab.Navigator>
  );
};

export default BranchOwnerNavigator;
