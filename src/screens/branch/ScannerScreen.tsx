import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Dimensions,
} from 'react-native';
import {useSelector, useDispatch} from 'react-redux';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {RootState, AppDispatch} from '../../store';
import {theme} from '../../theme';
import {addTransaction} from '../../store/slices/pointsSlice';
import {PointsTransaction} from '../../types';

const {width} = Dimensions.get('window');
const qrSize = width * 0.7;

const ScannerScreen: React.FC = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [lastScanned, setLastScanned] = useState<string | null>(null);

  const dispatch = useDispatch<AppDispatch>();
  const {user} = useSelector((state: RootState) => state.auth);
  const {currentBranch} = useSelector((state: RootState) => state.branch);

  const startScanning = () => {
    setIsScanning(true);
    setScanResult(null);
  };

  const stopScanning = () => {
    setIsScanning(false);
  };

  const handleQRCodeScanned = (qrData: string) => {
    try {
      const data = JSON.parse(qrData);

      if (data.type === 'customer' && data.userId) {
        setScanResult(qrData);
        setLastScanned(new Date().toISOString());

        // Process the scanned customer
        processCustomerScan(data.userId);
      } else {
        Alert.alert('Invalid QR Code', 'This QR code is not valid for customer identification.');
      }
    } catch (error) {
      Alert.alert('Invalid QR Code', 'Could not read the QR code. Please try again.');
    }
  };

  const processCustomerScan = async (customerId: string) => {
    try {
      // TODO: Replace with actual API call to process customer scan
      const mockTransaction: PointsTransaction = {
        id: Date.now().toString(),
        userId: customerId,
        type: 'earned',
        points: 10,
        amount: 10,
        description: `Points earned at ${currentBranch?.name || 'Branch'}`,
        timestamp: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        branchId: currentBranch?.id,
        branchName: currentBranch?.name,
      };

      dispatch(addTransaction(mockTransaction));

      Alert.alert(
        'Customer Scanned',
        `Customer ${customerId.slice(-8)} has been processed successfully!\n\nPoints awarded: 10`,
        [{text: 'OK'}]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to process customer scan. Please try again.');
    }
  };

  const simulateQRScan = () => {
    const mockQRData = JSON.stringify({
      userId: 'customer_123',
      type: 'customer',
      timestamp: new Date().toISOString(),
    });
    handleQRCodeScanned(mockQRData);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>QR Code Scanner</Text>
        <Text style={styles.subtitle}>Scan customer QR codes to process points</Text>
      </View>

      <View style={styles.scannerContainer}>
        <View style={styles.scannerFrame}>
          <View style={styles.scannerCorner} />
          <View style={[styles.scannerCorner, styles.topRight]} />
          <View style={[styles.scannerCorner, styles.bottomLeft]} />
          <View style={[styles.scannerCorner, styles.bottomRight]} />

          {!isScanning && (
            <View style={styles.scannerCenter}>
              <Icon name="qr-code-scanner" size={60} color={theme.colors.primary} />
              <Text style={styles.scannerText}>Tap to start scanning</Text>
            </View>
          )}

          {isScanning && (
            <View style={styles.scanningAnimation}>
              <View style={styles.scanningLine} />
            </View>
          )}
        </View>

        <View style={styles.scannerControls}>
          {!isScanning ? (
            <TouchableOpacity style={styles.startButton} onPress={startScanning}>
              <Icon name="play-arrow" size={24} color="white" />
              <Text style={styles.startButtonText}>Start Scanning</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.stopButton} onPress={stopScanning}>
              <Icon name="stop" size={24} color="white" />
              <Text style={styles.stopButtonText}>Stop Scanning</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity style={styles.simulateButton} onPress={simulateQRScan}>
            <Icon name="bug-report" size={20} color={theme.colors.primary} />
            <Text style={styles.simulateButtonText}>Simulate Scan</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.infoTitle}>Scanning Instructions</Text>
        <View style={styles.instructionItem}>
          <Icon name="check-circle" size={20} color={theme.colors.success} />
          <Text style={styles.instructionText}>Position QR code within the frame</Text>
        </View>
        <View style={styles.instructionItem}>
          <Icon name="check-circle" size={20} color={theme.colors.success} />
          <Text style={styles.instructionText}>Ensure good lighting for better scanning</Text>
        </View>
        <View style={styles.instructionItem}>
          <Icon name="check-circle" size={20} color={theme.colors.success} />
          <Text style={styles.instructionText}>Hold steady until scan completes</Text>
        </View>
      </View>

      {lastScanned && (
        <View style={styles.lastScanInfo}>
          <Text style={styles.lastScanText}>
            Last scanned: {new Date(lastScanned).toLocaleTimeString()}
          </Text>
        </View>
      )}

      <View style={styles.statsSection}>
        <Text style={styles.statsTitle}>Today's Stats</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>24</Text>
            <Text style={styles.statLabel}>Customers Scanned</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>240</Text>
            <Text style={styles.statLabel}>Points Awarded</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>₹1,200</Text>
            <Text style={styles.statLabel}>Total Sales</Text>
          </View>
        </View>
      </View>
    </View>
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
  scannerContainer: {
    flex: 1,
    padding: theme.spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scannerFrame: {
    width: qrSize,
    height: qrSize,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    borderRadius: theme.roundness,
    position: 'relative',
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scannerCorner: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderColor: theme.colors.primary,
    top: -2,
    left: -2,
  },
  topRight: {
    top: -2,
    right: -2,
    left: 'auto',
    borderTopWidth: 3,
    borderRightWidth: 3,
    borderBottomWidth: 0,
    borderLeftWidth: 0,
  },
  bottomLeft: {
    bottom: -2,
    left: -2,
    top: 'auto',
    borderBottomWidth: 3,
    borderLeftWidth: 3,
    borderTopWidth: 0,
    borderRightWidth: 0,
  },
  bottomRight: {
    bottom: -2,
    right: -2,
    top: 'auto',
    left: 'auto',
    borderBottomWidth: 3,
    borderRightWidth: 3,
    borderTopWidth: 0,
    borderLeftWidth: 0,
  },
  scannerCenter: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  scannerText: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.primary,
    marginTop: theme.spacing.md,
    fontWeight: theme.typography.fontWeight.medium,
  },
  scanningAnimation: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanningLine: {
    width: '80%',
    height: 2,
    backgroundColor: theme.colors.primary,
    opacity: 0.8,
  },
  scannerControls: {
    marginTop: theme.spacing.xl,
    width: '100%',
    alignItems: 'center',
  },
  startButton: {
    backgroundColor: theme.colors.success,
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    borderRadius: theme.roundness,
    marginBottom: theme.spacing.md,
    width: '80%',
    justifyContent: 'center',
  },
  startButtonText: {
    color: 'white',
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    marginLeft: theme.spacing.sm,
  },
  stopButton: {
    backgroundColor: theme.colors.error,
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    borderRadius: theme.roundness,
    marginBottom: theme.spacing.md,
    width: '80%',
    justifyContent: 'center',
  },
  stopButtonText: {
    color: 'white',
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    marginLeft: theme.spacing.sm,
  },
  simulateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.sm,
  },
  simulateButtonText: {
    color: theme.colors.primary,
    fontSize: theme.typography.fontSize.md,
    marginLeft: theme.spacing.xs,
  },
  infoSection: {
    padding: theme.spacing.lg,
    backgroundColor: 'white',
    margin: theme.spacing.lg,
    borderRadius: theme.roundness * 2,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  infoTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  instructionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  instructionText: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text,
    marginLeft: theme.spacing.sm,
    flex: 1,
  },
  lastScanInfo: {
    padding: theme.spacing.md,
    backgroundColor: theme.colors.info + '20',
    marginHorizontal: theme.spacing.lg,
    borderRadius: theme.roundness,
    borderWidth: 1,
    borderColor: theme.colors.info + '40',
  },
  lastScanText: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.info,
    textAlign: 'center',
  },
  statsSection: {
    padding: theme.spacing.lg,
    backgroundColor: 'white',
    margin: theme.spacing.lg,
    borderRadius: theme.roundness * 2,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  statsTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  statsGrid: {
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
});

export default ScannerScreen;
