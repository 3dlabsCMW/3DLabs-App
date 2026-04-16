export type UserRole = 'admin' | 'team';

export interface AppUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  active: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ScheduleItem {
  id: string;
  title: string;
  date: string;
  startTime: string;
  endTime?: string;
  details?: string;
  assignedUserIds: string[];
  location?: string;
  category: 'meeting' | 'job' | 'reminder' | 'deadline';
  status: 'scheduled' | 'completed' | 'cancelled';
  createdBy: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface JobImage {
  downloadURL: string;
  storagePath: string;
  uploadedBy: string;
  uploadedAt: string;
}

export interface Job {
  id: string;
  jobNumber: string;
  title: string;
  details?: string;
  contactId?: string;
  dueDate?: string;
  estimatedCompletionDate?: string;
  status: 'not_started' | 'in_progress' | 'waiting_customer' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high';
  assignedUserIds: string[];
  notes?: string;
  images: JobImage[];
  createdBy: string;
  lastUpdatedBy?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  companyName?: string;
  email?: string;
  phone?: string;
  address?: string;
  notes?: string;
  preferredContactMethod?: 'phone' | 'email' | 'text';
  type?: 'individual' | 'company';
  tags?: string[];
  createdBy: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  dueDate?: string;
  priority: 'low' | 'medium' | 'high';
  assignedUserIds: string[];
  status: 'todo' | 'in_progress' | 'done';
  createdBy: string;
  createdAt?: string;
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  createdBy: string;
  createdAt?: string;
}
