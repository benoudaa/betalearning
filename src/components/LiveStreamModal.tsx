import React, { useState } from 'react';

interface LiveStreamModalProps {
  courseTitle: string;
  teacherName: string;
  onClose: () => void;
}

const LiveStreamModal: React.FC<LiveStreamModalProps> = ({ courseTitle, teacherName, onClose }) => {
  const [message, setMessage] = useState('');

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-6xl h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-3">
            <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
              LIVE
            </span>
            <div>
              <h3 className="font-bold text-gray-800">{courseTitle}</h3>
              <p className="text-sm text-gray-600">{teacherName}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-600 hover:text-gray-800 text-2xl">&times;</button>
        </div>
        
        <div className="flex-1 flex">
          <div className="flex-1 bg-gray-900 flex items-center justify-center">
            <p className="text-white text-xl">Live Stream Video Player</p>
          </div>
          
          <div className="w-80 border-l flex flex-col">
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              <div className="text-sm">
                <span className="font-semibold text-orange-500">Student1:</span>
                <span className="text-gray-700"> Great explanation!</span>
              </div>
            </div>
            
            <div className="p-4 border-t">
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Send a message..." 
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
                <button className="bg-orange-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-orange-600">
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveStreamModal;
