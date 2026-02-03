import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Header: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/style-assistant':
        return 'AI美学管家小叽';
      case '/photo-coach':
        return 'AI摄影师小咔';
      case '/virtual-companion':
        return '次元伙伴B6';
      case '/profile':
        return '个人中心';
      default:
        return 'B612咔叽';
    }
  };

  if (isHomePage) {
    return null;
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-effect">
      <div className="flex items-center justify-between px-4 py-4">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-full hover:bg-white/20 transition-colors"
        >
          <i className="fas fa-arrow-left text-gray-700 text-lg"></i>
        </button>
        
        <h1 className="text-lg font-semibold text-gray-800">
          {getPageTitle()}
        </h1>
        
        <button
          onClick={() => navigate('/profile')}
          className="p-2 rounded-full hover:bg-white/20 transition-colors"
        >
          <i className="fas fa-user text-gray-700 text-lg"></i>
        </button>
      </div>
    </header>
  );
};

export default Header;