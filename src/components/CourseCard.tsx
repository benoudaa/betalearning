import React from 'react';
import { Course } from '@/types';

interface CourseCardProps {
  course: Course;
  onEnroll: (courseId: string) => void;
  userRole: 'teacher' | 'student';
}

const CourseCard: React.FC<CourseCardProps> = ({ course, onEnroll, userRole }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-1">
      <div className="relative">
        <img src={course.thumbnail} alt={course.title} className="w-full h-48 object-cover" />
        {course.isLive && (
          <span className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
            LIVE
          </span>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-center gap-3 mb-3">
          <img src={course.teacherAvatar} alt={course.teacherName} className="w-10 h-10 rounded-full" />
          <div>
            <p className="font-semibold text-gray-800">{course.teacherName}</p>
            <p className="text-xs text-gray-500">{course.category}</p>
          </div>
        </div>
        <h3 className="font-bold text-lg mb-2 text-gray-800">{course.title}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.description}</p>
        <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
          <span>{course.lessons} lessons</span>
          <span>{course.students.toLocaleString()} students</span>
          <span>⭐ {course.rating}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-orange-500">${course.price}</span>
          {userRole === 'student' && (
            <button 
              onClick={() => onEnroll(course.id)}
              className="bg-gradient-to-r from-orange-400 to-yellow-400 text-white px-6 py-2 rounded-full font-semibold hover:from-orange-500 hover:to-yellow-500 transition-all"
            >
              Enroll Now
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
