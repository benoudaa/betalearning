import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent mb-4">
              BetaPrimeLearn
            </h3>
            <p className="text-gray-400">Empowering education through joy and community.</p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">For Students</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-orange-400 transition-colors">Browse Courses</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Find Teachers</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Live Streams</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">My Learning</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">For Teachers</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-orange-400 transition-colors">Create Course</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Go Live</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Analytics</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Earnings</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-orange-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2025 BetaPrimeLearn. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
