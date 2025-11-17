import React from 'react';
import { Course } from '@/types';

interface PurchaseModalProps {
  course: Course;
  onConfirm: () => void;
  onCancel: () => void;
}

const PurchaseModal: React.FC<PurchaseModalProps> = ({ course, onConfirm, onCancel }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Enroll in Course</h2>
        
        <div className="mb-6">
          <img src={course.thumbnail} alt={course.title} className="w-full h-48 object-cover rounded-xl mb-4" />
          <h3 className="font-bold text-xl text-gray-800 mb-2">{course.title}</h3>
          <p className="text-gray-600 mb-4">{course.description}</p>
          
          <div className="bg-gray-50 rounded-xl p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Lessons:</span>
              <span className="font-semibold">{course.lessons}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Students:</span>
              <span className="font-semibold">{course.students.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Rating:</span>
              <span className="font-semibold">⭐ {course.rating}</span>
            </div>
            <div className="flex justify-between text-xl pt-2 border-t">
              <span className="font-bold">Total:</span>
              <span className="font-bold text-orange-500">${course.price}</span>
            </div>
          </div>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={onCancel}
            className="flex-1 px-6 py-3 border-2 border-gray-300 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition-all"
          >
            Cancel
          </button>
          <button 
            onClick={onConfirm}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-orange-400 to-yellow-400 text-white rounded-xl font-semibold hover:from-orange-500 hover:to-yellow-500 transition-all"
          >
            Confirm Purchase
          </button>
        </div>
      </div>
    </div>
  );
};

export default PurchaseModal;
