import {Alert, Platform} from 'react-native';

export interface NotificationOptions {
  title: string;
  message: string;
  type?: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
  actions?: Array<{
    text: string;
    onPress: () => void;
    style?: 'default' | 'cancel' | 'destructive';
  }>;
}

export class NotificationService {
  private static instance: NotificationService;
  private listeners: Array<(notification: NotificationOptions) => void> = [];

  static getInstance(): NotificationService {
    if (!NotificationService.instance) {
      NotificationService.instance = new NotificationService();
    }
    return NotificationService.instance;
  }

  subscribe(listener: (notification: NotificationOptions) => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  show(notification: NotificationOptions) {
    // Emit to listeners
    this.listeners.forEach(listener => listener(notification));

    // Show native alert for immediate notifications
    if (Platform.OS === 'web') {
      this.showWebNotification(notification);
    } else {
      this.showNativeNotification(notification);
    }
  }

  private showNativeNotification(notification: NotificationOptions) {
    const buttons = notification.actions || [{text: 'OK', onPress: () => {}, style: 'default' as const}];

    Alert.alert(
      notification.title,
      notification.message,
      buttons,
      {cancelable: true}
    );
  }

  private showWebNotification(notification: NotificationOptions) {
    // For web, you could integrate with browser notifications API
    console.log('Web Notification:', notification);

    // Fallback to alert for now
    alert(`${notification.title}\n\n${notification.message}`);
  }

  // Convenience methods
  success(message: string, title: string = 'Success') {
    this.show({
      title,
      message,
      type: 'success',
    });
  }

  error(message: string, title: string = 'Error') {
    this.show({
      title,
      message,
      type: 'error',
    });
  }

  warning(message: string, title: string = 'Warning') {
    this.show({
      title,
      message,
      type: 'warning',
    });
  }

  info(message: string, title: string = 'Info') {
    this.show({
      title,
      message,
      type: 'info',
    });
  }
}

export const notificationService = NotificationService.getInstance();
