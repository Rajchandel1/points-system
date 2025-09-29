import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
} from 'react-native';
import {useSelector, useDispatch} from 'react-redux';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {RootState, AppDispatch} from '../../store';
import {theme} from '../../theme';

const DashboardScreen: React.FC = () => {
  const [refreshing, setRefreshing] = useState(false);

  const dispatch = useDispatch<AppDispatch>();
  const {user} = useSelector((state: RootState) => state.auth);
  const {currentBranch} = useSelector((state: RootState) => state.branch);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    // TODO: Load branch-specific data
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadDashboardData();
    setRefreshing(false);
  };

  const quickActions = [
    {
      title: 'Scan QR Code',
      icon: 'qr-code-scanner',
      color: theme.colors.primary,
      screen: 'Scanner',
    },
    {
      title: 'Process Redemption',
      icon: 'redeem',
      color: theme.colors.redemptionColor,
      screen: 'Redemptions',
    },
    {
      title: 'View Reports',
      icon: 'assessment',
      color: theme.colors.info,
      screen: 'Reports',
    },
    {
      title: 'Customer Insights',
      icon: 'insights',
      color: theme.colors.branchColor,
      screen: 'Insights',
    },
  ];

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hello, {user?.name || 'Branch Manager'}!</Text>
        <Text style={styles.branchName}>{currentBranch?.name || 'Your Branch'}</Text>
        <Text style={styles.subtitle}>Manage your branch operations</Text>
      </View>

      {/* Branch Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Icon name="account-balance-wallet" size={32} color={theme.colors.pointsColor} />
          <Text style={styles.statNumber}>2,450</Text>
          <Text style={styles.statLabel}>Points Balance</Text>
        </View>
        <View style={styles.statCard}>
          <Icon name="receipt" size={32} color={theme.colors.success} />
          <Text style={styles.statNumber}>156</Text>
          <Text style={styles.statLabel}>Transactions Today</Text>
        </View>
        <View style={styles.statCard}>
          <Icon name="redeem" size={32} color={theme.colors.redemptionColor} />
          <Text style={styles.statNumber}>23</Text>
          <Text style={styles.statLabel}>Redemptions Today</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActionsSection}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActionsGrid}>
          {quickActions.map((action, index) => (
            <TouchableOpacity key={index} style={styles.quickActionItem}>
              <Icon name={action.icon} size={32} color={action.color} />
              <Text style={styles.quickActionText}>{action.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Today's Performance */}
      <View style={styles.performanceSection}>
        <Text style={styles.sectionTitle}>Today's Performance</Text>
        <View style={styles.performanceGrid}>
          <View style={styles.performanceItem}>
            <Text style={styles.performanceValue}>₹12,450</Text>
            <Text style={styles.performanceLabel}>Total Sales</Text>
          </View>
          <View style={styles.performanceItem}>
            <Text style={styles.performanceValue}>340 pts</Text>
            <Text style={styles.performanceLabel}>Points Issued</Text>
          </View>
          <View style={styles.performanceItem}>
            <Text style={styles.performanceValue}>120 pts</Text>
            <Text style={styles.performanceLabel}>Points Redeemed</Text>
          </View>
          <View style={styles.performanceItem}>
            <Text style={styles.performanceValue}>28</Text>
            <Text style={styles.performanceLabel}>Customers Served</Text>
          </View>
        </View>
      </View>

      {/* Recent Activity */}
      <View style={styles.activitySection}>
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        <View style={styles.activityList}>
          {[
            {type: 'scan', customer: 'CUST001', points: 10, time: '2 mins ago'},
            {type: 'redemption', customer: 'CUST002', points: 25, time: '5 mins ago'},
            {type: 'scan', customer: 'CUST003', points: 15, time: '8 mins ago'},
          ].map((activity, index) => (
            <View key={index} style={styles.activityItem}>
              <View style={styles.activityIcon}>
                <Icon
                  name={activity.type === 'scan' ? 'qr-code' : 'redeem'}
                  size={20}
                  color={activity.type === 'scan' ? theme.colors.success : theme.colors.redemptionColor}
                />
              </View>
              <View style={styles.activityInfo}>
                <Text style={styles.activityText}>
                  {activity.type === 'scan' ? 'Customer scanned' : 'Points redeemed'} - {activity.customer}
                </Text>
                <Text style={styles.activityTime}>{activity.time}</Text>
              </View>
              <Text style={styles.activityPoints}>
                {activity.type === 'scan' ? '+' : '-'}{activity.points} pts
              </Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.branchColor,
    alignItems: 'center',
  },
  greeting: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.bold,
    color: 'white',
    marginBottom: theme.spacing.xs,
  },
  branchName: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: 'white',
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    fontSize: theme.typography.fontSize.md,
    color: 'white',
    opacity: 0.9,
  },
  statsContainer: {
    flexDirection: 'row',
    padding: theme.spacing.lg,
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: 'white',
    flex: 1,
    marginHorizontal: theme.spacing.xs,
    padding: theme.spacing.md,
    borderRadius: theme.roundness,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  statNumber: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text,
    marginTop: theme.spacing.xs,
  },
  statLabel: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.secondary,
    textAlign: 'center',
    marginTop: theme.spacing.xs,
  },
  quickActionsSection: {
    padding: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionItem: {
    width: '48%',
    backgroundColor: 'white',
    padding: theme.spacing.lg,
    borderRadius: theme.roundness,
    alignItems: 'center',
    marginBottom: theme.spacing.md,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  quickActionText: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text,
    marginTop: theme.spacing.sm,
    textAlign: 'center',
    fontWeight: theme.typography.fontWeight.medium,
  },
  performanceSection: {
    padding: theme.spacing.lg,
  },
  performanceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  performanceItem: {
    width: '48%',
    backgroundColor: 'white',
    padding: theme.spacing.md,
    borderRadius: theme.roundness,
    alignItems: 'center',
    marginBottom: theme.spacing.md,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  performanceValue: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.primary,
    marginTop: theme.spacing.xs,
  },
  performanceLabel: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.secondary,
    textAlign: 'center',
    marginTop: theme.spacing.xs,
  },
  activitySection: {
    padding: theme.spacing.lg,
  },
  activityList: {
    backgroundColor: 'white',
    borderRadius: theme.roundness,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.surface,
  },
  activityIcon: {
    marginRight: theme.spacing.md,
  },
  activityInfo: {
    flex: 1,
  },
  activityText: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text,
  },
  activityTime: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.secondary,
    marginTop: theme.spacing.xs,
  },
  activityPoints: {
    fontSize: theme.typography.fontSize.md,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.success,
  },
});

export default DashboardScreen;
