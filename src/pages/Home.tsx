import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const navigate = useNavigate();

  const features = [
    {
      id: 'style-assistant',
      title: 'AI美学管家小叽',
      subtitle: '个性化风格与修图工作流智能体',
      description: '智能风格推荐、一句话修图、工作流记忆',
      icon: 'fas fa-palette',
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-50 to-pink-50',
      path: '/style-assistant'
    },
    {
      id: 'photo-coach',
      title: 'AI摄影师小咔',
      subtitle: '拍照动作与场景指导智能体',
      description: '实时Pose教练、场景化拍摄、光线诊断',
      icon: 'fas fa-camera',
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-50 to-cyan-50',
      path: '/photo-coach'
    },
    {
      id: 'virtual-companion',
      title: '次元伙伴B6',
      subtitle: '虚拟形象陪伴与社交内容生成智能体',
      description: '虚拟分身、拍照伙伴、社交内容生成',
      icon: 'fas fa-robot',
      gradient: 'from-green-500 to-teal-500',
      bgGradient: 'from-green-50 to-teal-50',
      path: '/virtual-companion'
    }
  ];

  return (
    <div className="h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative px-6 pt-8 pb-6 text-center flex-shrink-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-100 via-white to-secondary-100 opacity-50"></div>
        <div className="relative z-10">
          <div className="mb-6">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center animate-float">
              <i className="fas fa-sparkles text-white text-xl"></i>
            </div>
            <h1 className="text-3xl font-bold mb-2">
              <span className="gradient-text">B612咔叽</span>
            </h1>
            <p className="text-lg text-gray-600 mb-1">AI智能助手</p>
            <p className="text-xs text-gray-500 max-w-xs mx-auto leading-relaxed">
              从工具到伙伴，让AI成为你的专属美学顾问
            </p>
          </div>

          <div className="flex justify-center space-x-6 mb-6">
            <div className="text-center">
              <div className="text-xl font-bold text-primary-600">3000+</div>
              <div className="text-xs text-gray-500">滤镜</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-secondary-600">500+</div>
              <div className="text-xs text-gray-500">音乐</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-green-600">AI</div>
              <div className="text-xs text-gray-500">智能体</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 flex-1 overflow-y-auto">
        <div className="space-y-3">
          {features.map((feature, index) => (
            <div
              key={feature.id}
              className={`card p-4 bg-gradient-to-br ${feature.bgGradient} animate-slide-up cursor-pointer transform hover:scale-105 transition-all duration-300`}
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => navigate(feature.path)}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center flex-shrink-0`}>
                  <i className={`${feature.icon} text-white text-lg`}></i>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-bold text-gray-800 mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-gray-600 mb-1 font-medium">
                    {feature.subtitle}
                  </p>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <i className="fas fa-chevron-right text-gray-400"></i>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Actions */}
      <section className="px-6 pb-6 flex-shrink-0">
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate('/style-assistant')}
            className="btn-primary text-sm py-3"
          >
            <i className="fas fa-magic mr-2"></i>
            智能修图
          </button>
          <button
            onClick={() => navigate('/photo-coach')}
            className="btn-secondary text-sm py-3"
          >
            <i className="fas fa-camera mr-2"></i>
            拍照指导
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;