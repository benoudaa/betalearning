import React from 'react';

const StatsSection: React.FC = () => {
  const stats = [
    { label: 'Active Students', value: '50,000+', icon: '🎓' },
    { label: 'Expert Teachers', value: '1,200+', icon: '👨‍🏫' },
    { label: 'Courses Available', value: '5,000+', icon: '📚' },
    { label: 'Hours of Content', value: '100,000+', icon: '⏱️' },
  ];

  return (
    <section className="bg-gradient-to-r from-orange-400 via-yellow-400 to-orange-500 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-white mb-12">
          Join Our Growing Community
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-5xl mb-3">{stat.icon}</div>
              <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-white text-lg">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
