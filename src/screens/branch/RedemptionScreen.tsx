import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  ScrollView,
} from 'react-native';
import {useSelector, useDispatch} from 'react-redux';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {RootState, AppDispatch} from '../../store';
import {theme} from '../../theme';
import {addTransaction} from '../../store/slices/pointsSlice';
import {PointsTransaction} from '../../types';

const RedemptionScreen: React.FC = () => {
  const [customerId, setCustomerId] = useState('');
  const [billAmount, setBillAmount] = useState('');
  const [pointsToRedeem, setPointsToRedeem] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [redemptionHistory, setRedemptionHistory] = useState<any[]>([]);

  const dispatch = useDispatch<AppDispatch>();
  const {user} = useSelector((state: RootState) => state.auth);
  const {currentBranch} = useSelector((state: RootState) => state.branch);

  const maxRedemptionPercentage = 50; // 50% max redemption as per requirements

  const calculateMaxRedeemable = (billAmount: number) => {
    return Math.floor((billAmount * maxRedemptionPercentage) / 100);
  };

  const calculatePointsValue = (points: number) => {
    // Assuming 1 point = ₹1 for simplicity
    return points;
  };

  const handleCustomerScan = () => {
    // Simulate customer scan
    const mockCustomerId = 'CUST' + Date.now().toString().slice(-6);
    setCustomerId(mockCustomerId);
    Alert.alert('Customer Scanned', `Customer ID: ${mockCustomerId}`);
  };

  const handleQuickRedemption = (percentage: number) => {
    const bill = parseFloat(billAmount);
    if (!bill || bill <= 0) {
      Alert.alert('Error', 'Please enter a valid bill amount first');
      return;
    }

    const maxRedeemable = calculateMaxRedeemable(bill);
    const pointsForPercentage = Math.floor((bill * percentage) / 100);
    const finalPoints = Math.min(pointsForPercentage, maxRedeemable);

    setPointsToRedeem(finalPoints.toString());
  };

  const validateRedemption = () => {
    const bill = parseFloat(billAmount);
    const points = parseFloat(pointsToRedeem);

    if (!customerId.trim()) {
      Alert.alert('Error', 'Please scan or enter customer ID');
      return false;
    }

    if (!bill || bill <= 0) {
      Alert.alert('Error', 'Please enter a valid bill amount');
      return false;
    }

    if (!points || points <= 0) {
      Alert.alert('Error', 'Please enter valid points to redeem');
      return false;
    }

    const maxRedeemable = calculateMaxRedeemable(bill);
    if (points > maxRedeemable) {
      Alert.alert('Error', `Points to redeem cannot exceed ${maxRedemptionPercentage}% of bill amount (₹${maxRedeemable})`);
      return false;
    }

    return true;
  };

  const processRedemption = async () => {
    if (!validateRedemption()) return;

    setIsProcessing(true);

    try {
      const bill = parseFloat(billAmount);
      const points = parseFloat(pointsToRedeem);
      const discountAmount = calculatePointsValue(points);
      const finalAmount = bill - discountAmount;

      // TODO: Replace with actual API call
      const mockTransaction: PointsTransaction = {
        id: Date.now().toString(),
        userId: customerId,
        type: 'redeemed',
        points: points,
        amount: points,
        description: `Redeemed ${points} points at ${currentBranch?.name || 'Branch'}`,
        timestamp: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        branchId: currentBranch?.id,
        branchName: currentBranch?.name,
      };

      dispatch(addTransaction(mockTransaction));

      const newRedemption = {
        id: Date.now().toString(),
        customerId,
        billAmount: bill,
        pointsRedeemed: points,
        discountAmount,
        finalAmount,
        timestamp: new Date().toISOString(),
      };

      setRedemptionHistory(prev => [newRedemption, ...prev]);

      Alert.alert(
        'Redemption Successful',
        `Customer: ${customerId}\nBill Amount: ₹${bill}\nPoints Redeemed: ${points}\nDiscount: ₹${discountAmount}\nFinal Amount: ₹${finalAmount}`,
        [{text: 'OK', onPress: resetForm}]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to process redemption. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const resetForm = () => {
    setCustomerId('');
    setBillAmount('');
    setPointsToRedeem('');
  };

  const quickPercentageButtons = [10, 25, 50];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Points Redemption</Text>
        <Text style={styles.subtitle}>Process customer point redemptions</Text>
      </View>

      <View style={styles.form}>
        {/* Customer ID Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Customer ID</Text>
          <View style={styles.customerInputContainer}>
            <TextInput
              style={styles.customerInput}
              value={customerId}
              onChangeText={setCustomerId}
              placeholder="Scan QR or enter customer ID"
              autoCapitalize="none"
            />
            <TouchableOpacity style={styles.scanButton} onPress={handleCustomerScan}>
              <Icon name="qr-code-scanner" size={24} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Bill Amount Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Bill Amount (₹)</Text>
          <TextInput
            style={styles.input}
            value={billAmount}
            onChangeText={setBillAmount}
            placeholder="Enter total bill amount"
            keyboardType="numeric"
          />
        </View>

        {/* Points to Redeem */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Points to Redeem</Text>
          <TextInput
            style={styles.input}
            value={pointsToRedeem}
            onChangeText={setPointsToRedeem}
            placeholder="Enter points to redeem"
            keyboardType="numeric"
          />

          {billAmount && parseFloat(billAmount) > 0 && (
            <Text style={styles.helperText}>
              Maximum redeemable: {calculateMaxRedeemable(parseFloat(billAmount))} points ({maxRedemptionPercentage}% of bill)
            </Text>
          )}
        </View>

        {/* Quick Selection Buttons */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Quick Selection</Text>
          <View style={styles.quickButtons}>
            {quickPercentageButtons.map((percentage) => (
              <TouchableOpacity
                key={percentage}
                style={styles.quickButton}
                onPress={() => handleQuickRedemption(percentage)}>
                <Text style={styles.quickButtonText}>{percentage}%</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Redemption Summary */}
        {billAmount && pointsToRedeem && parseFloat(billAmount) > 0 && parseFloat(pointsToRedeem) > 0 && (
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Redemption Summary</Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Bill Amount:</Text>
              <Text style={styles.summaryValue}>₹{parseFloat(billAmount).toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Points to Redeem:</Text>
              <Text style={styles.summaryValue}>{pointsToRedeem} pts</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Discount Amount:</Text>
              <Text style={styles.summaryValue}>₹{calculatePointsValue(parseFloat(pointsToRedeem)).toFixed(2)}</Text>
            </View>
            <View style={[styles.summaryRow, styles.finalRow]}>
              <Text style={styles.finalLabel}>Final Amount:</Text>
              <Text style={styles.finalValue}>
                ₹{(parseFloat(billAmount) - calculatePointsValue(parseFloat(pointsToRedeem))).toFixed(2)}
              </Text>
            </View>
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.buttonGroup}>
          <TouchableOpacity
            style={[styles.redeemButton, isProcessing && styles.disabledButton]}
            onPress={processRedemption}
            disabled={isProcessing}>
            <Icon name="redeem" size={20} color="white" />
            <Text style={styles.redeemButtonText}>
              {isProcessing ? 'Processing...' : 'Process Redemption'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.resetButton} onPress={resetForm}>
            <Text style={styles.resetButtonText}>Reset Form</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Today's Redemptions */}
      <View style={styles.historySection}>
        <Text style={styles.historyTitle}>Today's Redemptions</Text>
        {redemptionHistory.length > 0 ? (
          redemptionHistory.slice(0, 5).map((redemption) => (
            <View key={redemption.id} style={styles.historyItem}>
              <View style={styles.historyInfo}>
                <Text style={styles.historyCustomer}>Customer: {redemption.customerId}</Text>
                <Text style={styles.historyDetails}>
                  ₹{redemption.billAmount} → ₹{redemption.finalAmount} (-{redemption.pointsRedeemed} pts)
                </Text>
                <Text style={styles.historyTime}>
                  {new Date(redemption.timestamp).toLocaleTimeString()}
                </Text>
              </View>
              <Text style={styles.historyDiscount}>₹{redemption.discountAmount}</Text>
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Icon name="receipt" size={48} color={theme.colors.secondary} />
            <Text style={styles.emptyStateText}>No redemptions today</Text>
          </View>
        )}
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
    backgroundColor: theme.colors.redemptionColor,
    alignItems: 'center',
  },
  title: {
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
  form: {
    padding: theme.spacing.lg,
  },
  inputGroup: {
    marginBottom: theme.spacing.lg,
  },
  label: {
    fontSize: theme.typography.fontSize.md,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  customerInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.secondary + '40',
    borderRadius: theme.roundness,
    backgroundColor: theme.colors.surface,
  },
  customerInput: {
    flex: 1,
    padding: theme.spacing.md,
    fontSize: theme.typography.fontSize.md,
  },
  scanButton: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.md,
    margin: 2,
    borderRadius: theme.roundness,
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.secondary + '40',
    borderRadius: theme.roundness,
    padding: theme.spacing.md,
    fontSize: theme.typography.fontSize.md,
    backgroundColor: theme.colors.surface,
  },
  helperText: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.secondary,
    marginTop: theme.spacing.xs,
  },
  quickButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickButton: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.sm,
    borderRadius: theme.roundness,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    flex: 1,
    marginHorizontal: theme.spacing.xs,
    alignItems: 'center',
  },
  quickButtonText: {
    color: theme.colors.primary,
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.medium,
  },
  summaryCard: {
    backgroundColor: 'white',
    padding: theme.spacing.lg,
    borderRadius: theme.roundness * 2,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    marginBottom: theme.spacing.lg,
  },
  summaryTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.sm,
  },
  summaryLabel: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.secondary,
  },
  summaryValue: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text,
    fontWeight: theme.typography.fontWeight.medium,
  },
  finalRow: {
    borderTopWidth: 1,
    borderTopColor: theme.colors.surface,
    paddingTop: theme.spacing.sm,
    marginTop: theme.spacing.sm,
  },
  finalLabel: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text,
  },
  finalValue: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.success,
  },
  buttonGroup: {
    gap: theme.spacing.md,
  },
  redeemButton: {
    backgroundColor: theme.colors.redemptionColor,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.lg,
    borderRadius: theme.roundness,
  },
  disabledButton: {
    opacity: 0.6,
  },
  redeemButtonText: {
    color: 'white',
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    marginLeft: theme.spacing.sm,
  },
  resetButton: {
    backgroundColor: 'transparent',
    padding: theme.spacing.md,
    borderRadius: theme.roundness,
    borderWidth: 1,
    borderColor: theme.colors.secondary,
    alignItems: 'center',
  },
  resetButtonText: {
    color: theme.colors.secondary,
    fontSize: theme.typography.fontSize.md,
  },
  historySection: {
    padding: theme.spacing.lg,
  },
  historyTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  historyItem: {
    backgroundColor: 'white',
    padding: theme.spacing.md,
    borderRadius: theme.roundness,
    marginBottom: theme.spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  historyInfo: {
    flex: 1,
  },
  historyCustomer: {
    fontSize: theme.typography.fontSize.md,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.text,
  },
  historyDetails: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.secondary,
    marginTop: theme.spacing.xs,
  },
  historyTime: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.secondary,
    marginTop: theme.spacing.xs,
  },
  historyDiscount: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.success,
  },
  emptyState: {
    alignItems: 'center',
    padding: theme.spacing.xl,
  },
  emptyStateText: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.secondary,
    marginTop: theme.spacing.md,
  },
});

export default RedemptionScreen;
