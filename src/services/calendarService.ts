import * as Calendar from 'expo-calendar';
import { Alert } from 'react-native';
import { ScheduleItem } from '../types/models';

export async function addScheduleToDeviceCalendar(item: ScheduleItem) {
  const permission = await Calendar.requestCalendarPermissionsAsync();
  if (permission.status !== 'granted') {
    Alert.alert('Permission required', 'Calendar permission is needed.');
    return;
  }

  const calendars = await Calendar.getCalendarsAsync(Calendar.EntityTypes.EVENT);
  const defaultCalendar = calendars.find((c) => c.allowsModifications);

  if (!defaultCalendar) {
    Alert.alert('No calendar available', 'No editable device calendar found.');
    return;
  }

  const start = new Date(`${item.date}T${item.startTime || '09:00'}`);
  const end = item.endTime ? new Date(`${item.date}T${item.endTime}`) : new Date(start.getTime() + 30 * 60000);

  await Calendar.createEventAsync(defaultCalendar.id, {
    title: item.title,
    notes: item.details,
    location: item.location,
    startDate: start,
    endDate: end
  });

  Alert.alert('Added', 'Event added to your calendar.');
}
