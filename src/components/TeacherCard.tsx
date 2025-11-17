import React from 'react';
import { User } from '@/types';

interface TeacherCardProps {
  teacher: User;
  isFollowing: boolean;
  onFollow: (teacherId: string) => void;
  userRole: 'teacher' | 'student';
}

const TeacherCard: React.FC<TeacherCardProps> = ({ teacher, isFollowing, onFollow, userRole }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition-all">
      <img 
        src={teacher.avatar} 
        alt={teacher.name} 
        className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 border-orange-200"
      />
      <h3 className="font-bold text-lg text-gray-800 mb-1">{teacher.name}</h3>
      <p className="text-gray-600 text-sm mb-3">{teacher.bio}</p>
      <div className="flex justify-center gap-6 text-sm text-gray-600 mb-4">
        <div>
          <p className="font-bold text-orange-500">{teacher.followers.toLocaleString()}</p>
          <p>Followers</p>
        </div>
        <div>
          <p className="font-bold text-orange-500">{teacher.following}</p>
          <p>Following</p>
        </div>
      </div>
      {userRole === 'student' && (
        <button 
          onClick={() => onFollow(teacher.id)}
          className={`w-full py-2 rounded-full font-semibold transition-all ${
            isFollowing 
              ? 'bg-gray-200 text-gray-700 hover:bg-gray-300' 
              : 'bg-gradient-to-r from-orange-400 to-yellow-400 text-white hover:from-orange-500 hover:to-yellow-500'
          }`}
        >
          {isFollowing ? 'Following' : 'Follow'}
        </button>
      )}
    </div>
  );
};

export default TeacherCard;
