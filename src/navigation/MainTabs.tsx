import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { DashboardScreen } from '@/screens/DashboardScreen';
import { ScheduleScreen } from '@/screens/ScheduleScreen';
import { JobsScreen } from '@/screens/JobsScreen';
import { ContactsScreen } from '@/screens/ContactsScreen';
import { TasksScreen } from '@/screens/TasksScreen';
import { AnnouncementsScreen } from '@/screens/AnnouncementsScreen';
import { AdminScreen } from '@/screens/AdminScreen';
import { useAuth } from '@/hooks/useAuth';

const Tab = createBottomTabNavigator();

export function MainTabs() {
  const { isAdmin } = useAuth();

  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Dashboard" component={DashboardScreen} options={{ tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" color={color} size={size} /> }} />
      <Tab.Screen name="Schedule" component={ScheduleScreen} options={{ tabBarIcon: ({ color, size }) => <Ionicons name="calendar-outline" color={color} size={size} /> }} />
      <Tab.Screen name="Jobs" component={JobsScreen} options={{ tabBarIcon: ({ color, size }) => <Ionicons name="briefcase-outline" color={color} size={size} /> }} />
      <Tab.Screen name="Contacts" component={ContactsScreen} options={{ tabBarIcon: ({ color, size }) => <Ionicons name="people-outline" color={color} size={size} /> }} />
      <Tab.Screen name="Tasks" component={TasksScreen} options={{ tabBarIcon: ({ color, size }) => <Ionicons name="checkbox-outline" color={color} size={size} /> }} />
      <Tab.Screen name="Announcements" component={AnnouncementsScreen} options={{ tabBarIcon: ({ color, size }) => <Ionicons name="megaphone-outline" color={color} size={size} /> }} />
      {isAdmin && <Tab.Screen name="Admin" component={AdminScreen} options={{ tabBarIcon: ({ color, size }) => <Ionicons name="settings-outline" color={color} size={size} /> }} />}
    </Tab.Navigator>
  );
}
