import React from 'react';
import FeedPost from './FeedPost';
import { teachers } from '@/data/mockData';

interface StudentFeedProps {
  likedPosts: Set<string>;
  onLikePost: (postId: string) => void;
}

const StudentFeed: React.FC<StudentFeedProps> = ({ likedPosts, onLikePost }) => {
  const posts = [
    { id: '1', teacherId: '1', content: 'Just uploaded a new calculus tutorial! Check it out in my course.', image: 'https://d64gsuwffb70l.cloudfront.net/691a93d55610251c7feaa197_1763350362819_9a53348f.webp', likes: 342, timestamp: '2 hours ago' },
    { id: '2', teacherId: '2', content: 'Live coding session starting in 30 minutes! Join me for React best practices.', likes: 567, timestamp: '3 hours ago' },
    { id: '3', teacherId: '3', content: 'New Spanish conversation practice videos are now available!', image: 'https://d64gsuwffb70l.cloudfront.net/691a93d55610251c7feaa197_1763350366683_8d125649.webp', likes: 234, timestamp: '5 hours ago' },
    { id: '4', teacherId: '4', content: 'Quantum mechanics explained simply - new course module released!', likes: 189, timestamp: '1 day ago' },
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Your Feed</h2>
      <div className="space-y-4">
        {posts.map(post => {
          const teacher = teachers.find(t => t.id === post.teacherId);
          return (
            <FeedPost 
              key={post.id}
              teacherName={teacher?.name || ''}
              teacherAvatar={teacher?.avatar || ''}
              content={post.content}
              image={post.image}
              likes={post.likes + (likedPosts.has(post.id) ? 1 : 0)}
              isLiked={likedPosts.has(post.id)}
              timestamp={post.timestamp}
              onLike={() => onLikePost(post.id)}
            />
          );
        })}
      </div>
    </div>
  );
};

export default StudentFeed;
