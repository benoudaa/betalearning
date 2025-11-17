import React from 'react';
import { Course } from '@/types';

interface LiveStreamCardProps {
  course: Course;
  onJoin: (courseId: string) => void;
}

const LiveStreamCard: React.FC<LiveStreamCardProps> = ({ course, onJoin }) => {
  return (
    <div className="relative bg-gradient-to-br from-red-500 to-pink-600 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all transform hover:scale-105 cursor-pointer"
         onClick={() => onJoin(course.id)}>
      <div className="absolute inset-0 opacity-30">
        <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
      </div>
      <div className="relative p-6 text-white">
        <div className="flex items-center gap-2 mb-3">
          <span className="bg-white text-red-600 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
            <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
            LIVE NOW
          </span>
          <span className="text-sm">{course.students} watching</span>
        </div>
        <h3 className="font-bold text-xl mb-2">{course.title}</h3>
        <div className="flex items-center gap-2 mb-4">
          <img src={course.teacherAvatar} alt={course.teacherName} className="w-8 h-8 rounded-full border-2 border-white" />
          <span className="text-sm font-semibold">{course.teacherName}</span>
        </div>
        <button className="bg-white text-red-600 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition-all">
          Join Stream
        </button>
      </div>
    </div>
  );
};

export default LiveStreamCard;
