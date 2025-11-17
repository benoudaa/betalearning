export type UserRole = 'teacher' | 'student';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar: string;
  bio: string;
  followers: number;
  following: number;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  teacherId: string;
  teacherName: string;
  teacherAvatar: string;
  lessons: number;
  students: number;
  rating: number;
  category: string;
  isLive?: boolean;
}

export interface Post {
  id: string;
  teacherId: string;
  teacherName: string;
  teacherAvatar: string;
  content: string;
  image?: string;
  likes: number;
  isLiked: boolean;
  timestamp: string;
  courseId?: string;
}
