import React, { useState } from 'react';
import { UserRole, Course } from '@/types';
import { AuthProvider } from '@/contexts/AuthContext';
import Hero from './Hero';
import Navigation from './Navigation';
import RoleSelector from './RoleSelector';
import CourseCard from './CourseCard';
import TeacherCard from './TeacherCard';
import LiveStreamCard from './LiveStreamCard';
import TeacherDashboard from './TeacherDashboard';
import LiveStreamModal from './LiveStreamModal';
import StudentFeed from './StudentFeed';
import SearchBar from './SearchBar';
import PurchaseModal from './PurchaseModal';
import Footer from './Footer';
import StatsSection from './StatsSection';
import CategoryGrid from './CategoryGrid';
import { UserProfile } from './UserProfile';
import { courses, teachers } from '@/data/mockData';


const AppLayout: React.FC = () => {

  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [currentView, setCurrentView] = useState('home');
  const [followedTeachers, setFollowedTeachers] = useState<Set<string>>(new Set());
  const [enrolledCourses, setEnrolledCourses] = useState<Set<string>>(new Set());
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());
  const [showLiveStream, setShowLiveStream] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const handleSelectRole = (role: UserRole) => {
    setUserRole(role);
  };

  const handleFollow = (teacherId: string) => {
    setFollowedTeachers(prev => {
      const newSet = new Set(prev);
      if (newSet.has(teacherId)) {
        newSet.delete(teacherId);
      } else {
        newSet.add(teacherId);
      }
      return newSet;
    });
  };

  const handleEnroll = (courseId: string) => {
    const course = courses.find(c => c.id === courseId);
    if (course) {
      setSelectedCourse(course);
      setShowPurchaseModal(true);
    }
  };

  const handleConfirmPurchase = () => {
    if (selectedCourse) {
      setEnrolledCourses(prev => new Set(prev).add(selectedCourse.id));
      setShowPurchaseModal(false);
      alert('Successfully enrolled in course!');
    }
  };

  const handleJoinLive = (courseId: string) => {
    setShowLiveStream(true);
  };

  const handleLikePost = (postId: string) => {
    setLikedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
  };

  if (!userRole) {
    return <RoleSelector onSelectRole={handleSelectRole} />;
  }

  const liveCourses = courses.filter(c => c.isLive);
  
  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation userRole={userRole} currentView={currentView} onNavigate={setCurrentView} />
      
      {currentView === 'home' && (
        <>
          <Hero onGetStarted={() => setCurrentView('courses')} />
          
          {userRole === 'student' && (
            <section className="max-w-7xl mx-auto px-4 py-12">
              <StudentFeed likedPosts={likedPosts} onLikePost={handleLikePost} />
            </section>
          )}

          {liveCourses.length > 0 && (
            <section className="max-w-7xl mx-auto px-4 py-12">
              <h2 className="text-3xl font-bold mb-6 text-gray-800">Live Now</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {liveCourses.map(course => (
                  <LiveStreamCard key={course.id} course={course} onJoin={handleJoinLive} />
                ))}
              </div>
            </section>
          )}

          <StatsSection />

          <CategoryGrid onSelectCategory={(cat) => {
            setSelectedCategory(cat);
            setCurrentView('courses');
          }} />

          <section className="max-w-7xl mx-auto px-4 py-12">
            <h2 className="text-3xl font-bold mb-6 text-gray-800">Featured Courses</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.slice(0, 6).map(course => (
                <CourseCard key={course.id} course={course} onEnroll={handleEnroll} userRole={userRole} />
              ))}
            </div>
          </section>
        </>

      )}

      {currentView === 'courses' && (
        <section className="max-w-7xl mx-auto px-4 py-12">
          <h2 className="text-3xl font-bold mb-6 text-gray-800">All Courses</h2>
          <SearchBar 
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map(course => (
              <CourseCard key={course.id} course={course} onEnroll={handleEnroll} userRole={userRole} />
            ))}
          </div>
        </section>
      )}

      {currentView === 'teachers' && (
        <section className="max-w-7xl mx-auto px-4 py-12">
          <h2 className="text-3xl font-bold mb-6 text-gray-800">Our Teachers</h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {teachers.map(teacher => (
              <TeacherCard 
                key={teacher.id} 
                teacher={teacher} 
                isFollowing={followedTeachers.has(teacher.id)}
                onFollow={handleFollow}
                userRole={userRole}
              />
            ))}
          </div>
        </section>
      )}

      {currentView === 'profile' && (
        <UserProfile />
      )}

      {currentView === 'dashboard' && userRole === 'teacher' && (
        <TeacherDashboard onStartLive={() => handleJoinLive('teacher-live')} />
      )}


      <Footer />

      {showLiveStream && (
        <LiveStreamModal 
          courseTitle="Live Stream Session"
          teacherName="Teacher Name"
          onClose={() => setShowLiveStream(false)}
        />
      )}

      {showPurchaseModal && selectedCourse && (
        <PurchaseModal 
          course={selectedCourse}
          onConfirm={handleConfirmPurchase}
          onCancel={() => setShowPurchaseModal(false)}
        />
      )}
    </div>
  );
};

export default AppLayout;
