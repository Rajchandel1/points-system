import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {theme} from '../../theme';

const WalletScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Points Wallet</Text>
      <Text style={styles.subtitle}>Manage your points and view balance</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
  title: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text,
  },
  subtitle: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.secondary,
    marginTop: theme.spacing.sm,
  },
});

export default WalletScreen;
