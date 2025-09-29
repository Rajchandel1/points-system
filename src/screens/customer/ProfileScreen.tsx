import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import {useSelector, useDispatch} from 'react-redux';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {RootState, AppDispatch} from '../../store';
import {useAuth} from '../../contexts/AuthContext';
import {theme} from '../../theme';
import {updateProfile} from '../../store/slices/authSlice';

const ProfileScreen: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState({
    name: '',
    phone: '',
    email: '',
  });

  const dispatch = useDispatch<AppDispatch>();
  const {user} = useSelector((state: RootState) => state.auth);
  const {logoutUser} = useAuth();

  const handleEdit = () => {
    if (user) {
      setEditedProfile({
        name: user.name,
        phone: user.phone || '',
        email: user.email,
      });
    }
    setIsEditing(true);
  };

  const handleSave = () => {
    if (user) {
      dispatch(updateProfile({
        name: editedProfile.name,
        phone: editedProfile.phone,
        email: editedProfile.email,
      }));
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedProfile({
      name: '',
      phone: '',
      email: '',
    });
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: logoutUser,
        },
      ],
    );
  };

  const getMembershipTier = () => {
    // Mock membership tier logic
    return 'Gold Member';
  };

  const getReferralCode = () => {
    return user?.id.slice(-8).toUpperCase() || 'ABC123';
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.profileImageContainer}>
          <View style={styles.profileImage}>
            <Text style={styles.profileInitial}>
              {user?.name.charAt(0).toUpperCase() || 'U'}
            </Text>
          </View>
          <TouchableOpacity style={styles.editImageButton}>
            <Icon name="camera-alt" size={16} color="white" />
          </TouchableOpacity>
        </View>

        <Text style={styles.name}>
          {isEditing ? editedProfile.name : user?.name || 'User'}
        </Text>
        <Text style={styles.membershipTier}>{getMembershipTier()}</Text>
      </View>

      <View style={styles.content}>
        {/* Personal Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Information</Text>

          <View style={styles.infoItem}>
            <Text style={styles.label}>Full Name</Text>
            {isEditing ? (
              <TextInput
                style={styles.input}
                value={editedProfile.name}
                onChangeText={(text) => setEditedProfile(prev => ({...prev, name: text}))}
                placeholder="Enter your name"
              />
            ) : (
              <Text style={styles.value}>{user?.name || 'Not provided'}</Text>
            )}
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.label}>Email</Text>
            {isEditing ? (
              <TextInput
                style={styles.input}
                value={editedProfile.email}
                onChangeText={(text) => setEditedProfile(prev => ({...prev, email: text}))}
                placeholder="Enter your email"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            ) : (
              <Text style={styles.value}>{user?.email || 'Not provided'}</Text>
            )}
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.label}>Phone</Text>
            {isEditing ? (
              <TextInput
                style={styles.input}
                value={editedProfile.phone}
                onChangeText={(text) => setEditedProfile(prev => ({...prev, phone: text}))}
                placeholder="Enter your phone number"
                keyboardType="phone-pad"
              />
            ) : (
              <Text style={styles.value}>{user?.phone || 'Not provided'}</Text>
            )}
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.label}>Member Since</Text>
            <Text style={styles.value}>
              {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
            </Text>
          </View>
        </View>

        {/* Points Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Points Information</Text>

          <View style={styles.infoItem}>
            <Text style={styles.label}>Current Balance</Text>
            <Text style={[styles.value, styles.pointsValue]}>1,250 pts</Text>
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.label}>Total Earned</Text>
            <Text style={styles.value}>2,500 pts</Text>
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.label}>Total Redeemed</Text>
            <Text style={styles.value}>1,250 pts</Text>
          </View>
        </View>

        {/* Referral Program */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Referral Program</Text>

          <View style={styles.referralCard}>
            <Text style={styles.referralLabel}>Your Referral Code</Text>
            <Text style={styles.referralCode}>{getReferralCode()}</Text>
            <Text style={styles.referralInfo}>
              Share this code with friends to earn 100 points each!
            </Text>
          </View>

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

        {/* Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>

          <TouchableOpacity style={styles.settingItem}>
            <Icon name="notifications" size={24} color={theme.colors.primary} />
            <Text style={styles.settingText}>Notifications</Text>
            <Icon name="chevron-right" size={24} color={theme.colors.secondary} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <Icon name="privacy-tip" size={24} color={theme.colors.primary} />
            <Text style={styles.settingText}>Privacy & Security</Text>
            <Icon name="chevron-right" size={24} color={theme.colors.secondary} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <Icon name="help" size={24} color={theme.colors.primary} />
            <Text style={styles.settingText}>Help & Support</Text>
            <Icon name="chevron-right" size={24} color={theme.colors.secondary} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <Icon name="info" size={24} color={theme.colors.primary} />
            <Text style={styles.settingText}>About</Text>
            <Icon name="chevron-right" size={24} color={theme.colors.secondary} />
          </TouchableOpacity>
        </View>

        {/* Action Buttons */}
        <View style={styles.actions}>
          {isEditing ? (
            <View style={styles.editActions}>
              <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>Save Changes</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.editButton} onPress={handleEdit}>
              <Icon name="edit" size={20} color="white" />
              <Text style={styles.editButtonText}>Edit Profile</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Icon name="logout" size={20} color={theme.colors.error} />
            <Text style={styles.logoutButtonText}>Logout</Text>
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
    alignItems: 'center',
    padding: theme.spacing.xl,
    backgroundColor: theme.colors.primary,
  },
  profileImageContainer: {
    position: 'relative',
    marginBottom: theme.spacing.md,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInitial: {
    fontSize: theme.typography.fontSize.xxl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.primary,
  },
  editImageButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: theme.colors.primary,
    borderRadius: 15,
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'white',
  },
  name: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: 'white',
    marginBottom: theme.spacing.xs,
  },
  membershipTier: {
    fontSize: theme.typography.fontSize.md,
    color: 'white',
    opacity: 0.9,
  },
  content: {
    padding: theme.spacing.lg,
  },
  section: {
    backgroundColor: 'white',
    borderRadius: theme.roundness * 2,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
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
    marginBottom: theme.spacing.md,
  },
  infoItem: {
    marginBottom: theme.spacing.md,
  },
  label: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.secondary,
    marginBottom: theme.spacing.xs,
  },
  value: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text,
    fontWeight: theme.typography.fontWeight.medium,
  },
  pointsValue: {
    color: theme.colors.pointsColor,
    fontSize: theme.typography.fontSize.lg,
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.secondary + '40',
    borderRadius: theme.roundness,
    padding: theme.spacing.sm,
    fontSize: theme.typography.fontSize.md,
    backgroundColor: theme.colors.surface,
  },
  referralCard: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.roundness,
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  referralLabel: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.secondary,
    marginBottom: theme.spacing.xs,
  },
  referralCode: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.primary,
    marginBottom: theme.spacing.xs,
  },
  referralInfo: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.secondary,
    textAlign: 'center',
  },
  referralStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.primary,
  },
  statLabel: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.secondary,
    marginTop: theme.spacing.xs,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.roundness,
    marginBottom: theme.spacing.sm,
  },
  settingText: {
    flex: 1,
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text,
    marginLeft: theme.spacing.md,
  },
  actions: {
    marginTop: theme.spacing.lg,
  },
  editActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
  },
  cancelButton: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.roundness,
    flex: 0.48,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.md,
    fontWeight: theme.typography.fontWeight.medium,
  },
  saveButton: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.md,
    borderRadius: theme.roundness,
    flex: 0.48,
    alignItems: 'center',
  },
  saveButtonText: {
    color: 'white',
    fontSize: theme.typography.fontSize.md,
    fontWeight: theme.typography.fontWeight.medium,
  },
  editButton: {
    backgroundColor: theme.colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.md,
    borderRadius: theme.roundness,
    marginBottom: theme.spacing.md,
  },
  editButtonText: {
    color: 'white',
    fontSize: theme.typography.fontSize.md,
    fontWeight: theme.typography.fontWeight.medium,
    marginLeft: theme.spacing.sm,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.md,
    borderRadius: theme.roundness,
    backgroundColor: theme.colors.error + '20',
  },
  logoutButtonText: {
    color: theme.colors.error,
    fontSize: theme.typography.fontSize.md,
    fontWeight: theme.typography.fontWeight.medium,
    marginLeft: theme.spacing.sm,
  },
});

export default ProfileScreen;
