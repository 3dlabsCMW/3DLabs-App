import { useEffect } from 'react';
import { registerNotifications } from '@/services/notificationService';
import { RootNavigator } from '@/navigation/RootNavigator';

export default function App() {
  useEffect(() => {
    registerNotifications();
  }, []);

  return <RootNavigator />;
}
