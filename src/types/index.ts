export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: 'Admin' | 'User';
  studentId?: number;
}

export interface Student {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  birthDate: string;
  schoolClassId: number;
  className?: string;
  createdAt: string;
}

export interface Teacher {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  subject: string;
  createdAt: string;
}

export interface SchoolClass {
  id: number;
  name: string;
  level: string;
  roomNumber?: string;
  teacherId: number;
  teacherName?: string;
  capacity: number;
  studentCount: number;
  createdAt: string;
}

export interface Absence {
  id: number;
  studentId: number;
  studentName?: string;
  date: string;
  reason: string;
  duration: number;
  status: 'Justified' | 'Unjustified' | 'Pending';
  justification?: string;
  createdAt: string;
}

export interface PagedResult<T> {
  items: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
}
