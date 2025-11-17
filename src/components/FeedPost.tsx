import React from 'react';

interface FeedPostProps {
  teacherName: string;
  teacherAvatar: string;
  content: string;
  image?: string;
  likes: number;
  isLiked: boolean;
  timestamp: string;
  onLike: () => void;
}

const FeedPost: React.FC<FeedPostProps> = ({ 
  teacherName, 
  teacherAvatar, 
  content, 
  image, 
  likes, 
  isLiked, 
  timestamp,
  onLike 
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden mb-4">
      <div className="p-4 flex items-center gap-3">
        <img src={teacherAvatar} alt={teacherName} className="w-12 h-12 rounded-full" />
        <div className="flex-1">
          <p className="font-semibold text-gray-800">{teacherName}</p>
          <p className="text-xs text-gray-500">{timestamp}</p>
        </div>
      </div>
      
      {image && (
        <img src={image} alt="Post" className="w-full max-h-96 object-cover" />
      )}
      
      <div className="p-4">
        <div className="flex items-center gap-4 mb-3">
          <button 
            onClick={onLike}
            className={`transition-all transform ${isLiked ? 'scale-110' : 'hover:scale-110'}`}
          >
            <svg className={`w-7 h-7 ${isLiked ? 'fill-red-500' : 'fill-none stroke-gray-700'}`} viewBox="0 0 24 24" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
          <span className="font-semibold text-gray-800">{likes.toLocaleString()} likes</span>
        </div>
        <p className="text-gray-800"><span className="font-semibold">{teacherName}</span> {content}</p>
      </div>
    </div>
  );
};

export default FeedPost;
