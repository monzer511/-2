
export interface Column {
  name: string;
  type: string;
  isPrimary?: boolean;
  isForeign?: boolean;
  description: string;
  nullable: boolean;
}

export interface Table {
  name: string;
  id: string;
  description: string;
  columns: Column[];
}

export interface Relationship {
  from: string;
  to: string;
  type: '1:1' | '1:N' | 'N:M';
  description: string;
}

export interface SchemaData {
  tables: Table[];
  relationships: Relationship[];
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  isLocked: boolean;
  type: 'video' | 'pdf' | 'quiz';
}

export interface UICourse {
  id: string;
  title: string;
  instructor: string;
  instructorId: string;
  category: string;
  price: number;
  image: string;
  rating: number;
  studentsCount: number;
  description: string;
  modulesCount: number;
  lessons: Lesson[];
}

export interface PaymentRequest {
  id: string;
  userName: string;
  courseName: string;
  amount: number;
  date: string;
  status: 'pending' | 'approved' | 'rejected';
  receiptUrl: string;
  transactionRef: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'instructor' | 'admin';
  accountType: 'standard' | 'premium';
  joinedDate: string;
  progress?: number;
  earnings?: number;
}
