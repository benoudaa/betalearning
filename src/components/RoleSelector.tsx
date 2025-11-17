import React from 'react';
import { UserRole } from '@/types';

interface RoleSelectorProps {
  onSelectRole: (role: UserRole) => void;
}

const RoleSelector: React.FC<RoleSelectorProps> = ({ onSelectRole }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl p-8 max-w-2xl w-full">
        <h2 className="text-3xl font-bold text-center mb-3 text-gray-800">Welcome to BetaPrimeLearn!</h2>
        <p className="text-center text-gray-600 mb-8">Choose how you'd like to get started</p>
        
        <div className="grid md:grid-cols-2 gap-6">
          <button 
            onClick={() => onSelectRole('student')}
            className="bg-gradient-to-br from-blue-400 to-blue-600 text-white p-8 rounded-2xl hover:shadow-2xl transition-all transform hover:scale-105"
          >
            <div className="text-5xl mb-4">🎓</div>
            <h3 className="text-2xl font-bold mb-2">I'm a Student</h3>
            <p className="text-blue-100">Explore courses, follow teachers, and start learning</p>
          </button>
          
          <button 
            onClick={() => onSelectRole('teacher')}
            className="bg-gradient-to-br from-orange-400 to-yellow-500 text-white p-8 rounded-2xl hover:shadow-2xl transition-all transform hover:scale-105"
          >
            <div className="text-5xl mb-4">👨‍🏫</div>
            <h3 className="text-2xl font-bold mb-2">I'm a Teacher</h3>
            <p className="text-orange-100">Create content, go live, and inspire students</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoleSelector;
