import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {Provider} from 'react-redux';
import {StatusBar} from 'react-native';
import {PaperProvider} from 'react-native-paper';

import {store} from '@/store';
import AuthNavigator from '@/navigation/AuthNavigator';
import CustomerNavigator from '@/navigation/CustomerNavigator';
import BranchOwnerNavigator from '@/navigation/BranchOwnerNavigator';
import SuperAdminNavigator from '@/navigation/SuperAdminNavigator';
import {useAuth} from '@/hooks/useAuth';

const Stack = createStackNavigator();

const AppContent = () => {
  const {user, isLoading} = useAuth();

  if (isLoading) {
    return null; // You can replace this with a loading spinner component
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        {!user ? (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        ) : user.role === 'customer' ? (
          <Stack.Screen name="Customer" component={CustomerNavigator} />
        ) : user.role === 'branch_owner' ? (
          <Stack.Screen name="BranchOwner" component={BranchOwnerNavigator} />
        ) : user.role === 'super_admin' ? (
          <Stack.Screen name="SuperAdmin" component={SuperAdminNavigator} />
        ) : (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const App = () => {
  return (
    <Provider store={store}>
      <PaperProvider>
        <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
        <AppContent />
      </PaperProvider>
    </Provider>
  );
};

export default App;
