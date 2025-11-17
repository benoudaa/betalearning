import React, { useState } from 'react';

interface TeacherDashboardProps {
  onStartLive: () => void;
}

const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ onStartLive }) => {
  const [showCreateCourse, setShowCreateCourse] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Teacher Dashboard</h2>
        
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-400 to-blue-600 text-white p-6 rounded-xl">
            <p className="text-blue-100 mb-2">Total Students</p>
            <p className="text-4xl font-bold">2,847</p>
          </div>
          <div className="bg-gradient-to-br from-green-400 to-green-600 text-white p-6 rounded-xl">
            <p className="text-green-100 mb-2">Active Courses</p>
            <p className="text-4xl font-bold">12</p>
          </div>
          <div className="bg-gradient-to-br from-orange-400 to-yellow-500 text-white p-6 rounded-xl">
            <p className="text-orange-100 mb-2">Total Earnings</p>
            <p className="text-4xl font-bold">$15,420</p>
          </div>
        </div>

        <div className="flex gap-4">
          <button 
            onClick={onStartLive}
            className="bg-gradient-to-r from-red-500 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center gap-2"
          >
            <span className="w-3 h-3 bg-white rounded-full animate-pulse"></span>
            Start Live Stream
          </button>
          <button 
            onClick={() => setShowCreateCourse(!showCreateCourse)}
            className="bg-gradient-to-r from-orange-400 to-yellow-400 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition-all"
          >
            Create New Course
          </button>
        </div>
      </div>

      {showCreateCourse && (
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-2xl font-bold mb-6 text-gray-800">Create New Course</h3>
          <form className="space-y-4">
            <input type="text" placeholder="Course Title" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400" />
            <textarea placeholder="Course Description" rows={4} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400" />
            <input type="number" placeholder="Price ($)" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400" />
            <button type="submit" className="bg-gradient-to-r from-orange-400 to-yellow-400 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all">
              Publish Course
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default TeacherDashboard;
