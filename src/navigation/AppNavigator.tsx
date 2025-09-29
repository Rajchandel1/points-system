import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {useSelector} from 'react-redux';
import {RootState} from '../store';
import {RootStackParamList} from '../types';

// Auth Navigation
import AuthNavigator from './AuthNavigator';

// Dashboard Navigations
import CustomerNavigator from './CustomerNavigator';
import BranchOwnerNavigator from './BranchOwnerNavigator';
import SuperAdminNavigator from './SuperAdminNavigator';

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  const {user, isAuthenticated} = useSelector((state: RootState) => state.auth);

  const getInitialRoute = () => {
    if (!isAuthenticated || !user) {
      return 'Auth';
    }

    switch (user.role) {
      case 'customer':
        return 'CustomerDashboard';
      case 'branch_owner':
        return 'BranchOwnerDashboard';
      case 'super_admin':
        return 'SuperAdminDashboard';
      default:
        return 'Auth';
    }
  };

  return (
    <Stack.Navigator
      initialRouteName={getInitialRoute()}
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="Auth" component={AuthNavigator} />
      <Stack.Screen name="CustomerDashboard" component={CustomerNavigator} />
      <Stack.Screen name="BranchOwnerDashboard" component={BranchOwnerNavigator} />
      <Stack.Screen name="SuperAdminDashboard" component={SuperAdminNavigator} />
    </Stack.Navigator>
  );
};

export default AppNavigator;
