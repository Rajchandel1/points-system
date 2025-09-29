import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
  Share,
  Alert,
} from 'react-native';
import {useSelector, useDispatch} from 'react-redux';
import Icon from 'react-native-vector-icons/MaterialIcons';
import QRCodeGenerator from 'react-native-qrcode-generator';
import {RootState, AppDispatch} from '../../store';
import {PointsTransaction} from '../../types';
import {theme} from '../../theme';
import {setBalance, setTransactions} from '../../store/slices/pointsSlice';

const DashboardScreen: React.FC = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [showQRCode, setShowQRCode] = useState(false);

  const dispatch = useDispatch<AppDispatch>();
  const {user} = useSelector((state: RootState) => state.auth);
  const {balance, transactions, isLoading} = useSelector((state: RootState) => state.points);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      // TODO: Replace with actual API calls
      const mockBalance = 1250;
      const mockTransactions: PointsTransaction[] = [
        {
          id: '1',
          userId: user?.id || '',
          type: 'earned',
          points: 100,
          amount: 100,
          description: 'Purchase at Branch A',
          timestamp: new Date().toISOString(),
          createdAt: new Date().toISOString(),
          branchId: 'branch1',
          branchName: 'Branch A',
        },
        {
          id: '2',
          userId: user?.id || '',
          type: 'redeemed',
          points: 50,
          amount: 50,
          description: 'Redeemed for discount',
          timestamp: new Date(Date.now() - 86400000).toISOString(),
          createdAt: new Date(Date.now() - 86400000).toISOString(),
          branchId: 'branch2',
          branchName: 'Branch B',
        },
      ];

      dispatch(setBalance(mockBalance));
      dispatch(setTransactions(mockTransactions));
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadDashboardData();
    setRefreshing(false);
  };

  const handleShareReferralCode = async () => {
    try {
      const referralCode = user?.id.slice(-8).toUpperCase() || 'ABC123';
      const result = await Share.share({
        message: `Join Points Rewards and get bonus points! Use my referral code: ${referralCode}`,
        title: 'Points Rewards Referral',
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to share referral code');
    }
  };

  const generateQRCodeData = () => {
    if (!user) return '';
    return JSON.stringify({
      userId: user.id,
      type: 'customer',
      timestamp: new Date().toISOString(),
    });
  };

  const recentTransactions = transactions.slice(0, 5);

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hello, {user?.name || 'Customer'}!</Text>
        <Text style={styles.subtitle}>Welcome to your rewards dashboard</Text>
      </View>

      {/* Points Balance Card */}
      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Current Balance</Text>
        <Text style={styles.balanceAmount}>{balance.toLocaleString()} pts</Text>
        <View style={styles.balanceActions}>
          <TouchableOpacity style={styles.actionButton}>
            <Icon name="add" size={20} color={theme.colors.primary} />
            <Text style={styles.actionButtonText}>Earn Points</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Icon name="remove" size={20} color={theme.colors.redemptionColor} />
            <Text style={styles.actionButtonText}>Redeem</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* QR Code Section */}
      <View style={styles.qrSection}>
        <Text style={styles.sectionTitle}>Your QR Code</Text>
        <Text style={styles.sectionSubtitle}>
          Show this QR code at any branch to earn or redeem points
        </Text>

        <TouchableOpacity
          style={styles.qrButton}
          onPress={() => setShowQRCode(!showQRCode)}>
          <Icon name="qr-code" size={48} color={theme.colors.primary} />
          <Text style={styles.qrButtonText}>
            {showQRCode ? 'Hide QR Code' : 'Show QR Code'}
          </Text>
        </TouchableOpacity>

        {showQRCode && (
          <View style={styles.qrCodeContainer}>
            <QRCodeGenerator
              value={generateQRCodeData()}
              size={200}
              bgColor="black"
              fgColor="white"
            />
            <Text style={styles.qrCodeLabel}>Scan this code at any branch</Text>
          </View>
        )}
      </View>

      {/* Referral Section */}
      <View style={styles.referralSection}>
        <Text style={styles.sectionTitle}>Refer a Friend</Text>
        <Text style={styles.sectionSubtitle}>
          Earn 100 points for each friend who joins using your code
        </Text>

        <TouchableOpacity
          style={styles.referralButton}
          onPress={handleShareReferralCode}>
          <Icon name="share" size={20} color="white" />
          <Text style={styles.referralButtonText}>Share Referral Code</Text>
        </TouchableOpacity>

        <View style={styles.referralStats}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>5</Text>
            <Text style={styles.statLabel}>Friends Referred</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>500</Text>
            <Text style={styles.statLabel}>Points Earned</Text>
          </View>
        </View>
      </View>

      {/* Recent Transactions */}
      <View style={styles.transactionsSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          <TouchableOpacity>
            <Text style={styles.viewAllText}>View All</Text>
          </TouchableOpacity>
        </View>

        {recentTransactions.length > 0 ? (
          recentTransactions.map((transaction) => (
            <View key={transaction.id} style={styles.transactionItem}>
              <View style={styles.transactionIcon}>
                <Icon
                  name={transaction.type === 'earned' ? 'add-circle' : 'remove-circle'}
                  size={24}
                  color={transaction.type === 'earned' ? theme.colors.success : theme.colors.redemptionColor}
                />
              </View>
              <View style={styles.transactionDetails}>
                <Text style={styles.transactionDescription}>{transaction.description}</Text>
                <Text style={styles.transactionBranch}>{transaction.branchName}</Text>
                <Text style={styles.transactionDate}>
                  {new Date(transaction.createdAt).toLocaleDateString()}
                </Text>
              </View>
              <View style={styles.transactionAmount}>
                <Text
                  style={[
                    styles.transactionAmountText,
                    transaction.type === 'earned' ? styles.earnedText : styles.redeemedText,
                  ]}>
                  {transaction.type === 'earned' ? '+' : '-'}{transaction.amount} pts
                </Text>
              </View>
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Icon name="receipt" size={48} color={theme.colors.secondary} />
            <Text style={styles.emptyStateText}>No transactions yet</Text>
            <Text style={styles.emptyStateSubtext}>
              Start earning points by making purchases at our branches
            </Text>
          </View>
        )}
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          <TouchableOpacity style={styles.quickActionItem}>
            <Icon name="history" size={24} color={theme.colors.primary} />
            <Text style={styles.quickActionText}>Transaction History</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionItem}>
            <Icon name="card-giftcard" size={24} color={theme.colors.redemptionColor} />
            <Text style={styles.quickActionText}>Redeem Points</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionItem}>
            <Icon name="store" size={24} color={theme.colors.branchColor} />
            <Text style={styles.quickActionText}>Find Branches</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionItem}>
            <Icon name="help" size={24} color={theme.colors.info} />
            <Text style={styles.quickActionText}>Help & Support</Text>
          </TouchableOpacity>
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
    backgroundColor: theme.colors.primary,
  },
  greeting: {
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
  balanceCard: {
    margin: theme.spacing.lg,
    padding: theme.spacing.lg,
    backgroundColor: 'white',
    borderRadius: theme.roundness * 2,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  balanceLabel: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.secondary,
    marginBottom: theme.spacing.xs,
  },
  balanceAmount: {
    fontSize: theme.typography.fontSize.xxxl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.pointsColor,
    marginBottom: theme.spacing.md,
  },
  balanceActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionButton: {
    alignItems: 'center',
    padding: theme.spacing.sm,
  },
  actionButtonText: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text,
    marginTop: theme.spacing.xs,
  },
  qrSection: {
    margin: theme.spacing.lg,
    padding: theme.spacing.lg,
    backgroundColor: 'white',
    borderRadius: theme.roundness * 2,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  sectionTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  sectionSubtitle: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.secondary,
    marginBottom: theme.spacing.md,
    lineHeight: 20,
  },
  qrButton: {
    alignItems: 'center',
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.roundness,
    marginBottom: theme.spacing.md,
  },
  qrButtonText: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.primary,
    marginTop: theme.spacing.sm,
  },
  qrCodeContainer: {
    alignItems: 'center',
    padding: theme.spacing.lg,
    backgroundColor: 'white',
    borderRadius: theme.roundness,
    borderWidth: 2,
    borderColor: theme.colors.primary,
  },
  qrCodeLabel: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text,
    marginTop: theme.spacing.md,
    textAlign: 'center',
  },
  referralSection: {
    margin: theme.spacing.lg,
    padding: theme.spacing.lg,
    backgroundColor: 'white',
    borderRadius: theme.roundness * 2,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  referralButton: {
    backgroundColor: theme.colors.pointsColor,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.md,
    borderRadius: theme.roundness,
    marginBottom: theme.spacing.md,
  },
  referralButtonText: {
    color: 'white',
    fontSize: theme.typography.fontSize.md,
    fontWeight: theme.typography.fontWeight.semibold,
    marginLeft: theme.spacing.sm,
  },
  referralStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.primary,
  },
  statLabel: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.secondary,
    marginTop: theme.spacing.xs,
  },
  transactionsSection: {
    margin: theme.spacing.lg,
    padding: theme.spacing.lg,
    backgroundColor: 'white',
    borderRadius: theme.roundness * 2,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  viewAllText: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.primary,
    fontWeight: theme.typography.fontWeight.medium,
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.surface,
  },
  transactionIcon: {
    marginRight: theme.spacing.md,
  },
  transactionDetails: {
    flex: 1,
  },
  transactionDescription: {
    fontSize: theme.typography.fontSize.md,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.text,
  },
  transactionBranch: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.secondary,
    marginTop: theme.spacing.xs,
  },
  transactionDate: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.secondary,
    marginTop: theme.spacing.xs,
  },
  transactionAmount: {
    alignItems: 'flex-end',
  },
  transactionAmountText: {
    fontSize: theme.typography.fontSize.md,
    fontWeight: theme.typography.fontWeight.semibold,
  },
  earnedText: {
    color: theme.colors.success,
  },
  redeemedText: {
    color: theme.colors.redemptionColor,
  },
  emptyState: {
    alignItems: 'center',
    padding: theme.spacing.xl,
  },
  emptyStateText: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.secondary,
    marginTop: theme.spacing.md,
  },
  emptyStateSubtext: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.secondary,
    textAlign: 'center',
    marginTop: theme.spacing.sm,
    lineHeight: 20,
  },
  quickActions: {
    margin: theme.spacing.lg,
    padding: theme.spacing.lg,
    backgroundColor: 'white',
    borderRadius: theme.roundness * 2,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionItem: {
    width: '48%',
    alignItems: 'center',
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.roundness,
    marginBottom: theme.spacing.md,
  },
  quickActionText: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text,
    marginTop: theme.spacing.sm,
    textAlign: 'center',
  },
});

export default DashboardScreen;
