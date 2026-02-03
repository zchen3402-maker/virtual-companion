import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Navigation: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    {
      path: '/',
      icon: 'fas fa-home',
      label: '首页',
      activeIcon: 'fas fa-home'
    },
    {
      path: '/style-assistant',
      icon: 'fas fa-palette',
      label: '美学管家',
      activeIcon: 'fas fa-palette'
    },
    {
      path: '/photo-coach',
      icon: 'fas fa-camera',
      label: '拍照教练',
      activeIcon: 'fas fa-camera'
    },
    {
      path: '/virtual-companion',
      icon: 'fas fa-robot',
      label: '次元伙伴',
      activeIcon: 'fas fa-robot'
    },
    {
      path: '/profile',
      icon: 'fas fa-user',
      label: '我的',
      activeIcon: 'fas fa-user'
    }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass-effect border-t border-white/20">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center py-2 px-3 rounded-lg transition-all duration-300 ${
                isActive
                  ? 'text-primary-600 bg-primary-50'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-white/20'
              }`}
            >
              <i className={`${isActive ? item.activeIcon : item.icon} text-lg mb-1`}></i>
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default Navigation;