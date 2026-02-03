import React, { useState } from 'react';

const PhotoCoach: React.FC = () => {
  const [activeMode, setActiveMode] = useState('pose');
  const [isCoaching, setIsCoaching] = useState(false);

  const poseCategories = [
    { id: 'portrait', name: '人像', icon: 'fas fa-user', poses: 25 },
    { id: 'couple', name: '情侣', icon: 'fas fa-heart', poses: 18 },
    { id: 'group', name: '多人', icon: 'fas fa-users', poses: 12 },
    { id: 'travel', name: '旅行', icon: 'fas fa-plane', poses: 30 },
    { id: 'lifestyle', name: '生活', icon: 'fas fa-coffee', poses: 22 },
    { id: 'fashion', name: '时尚', icon: 'fas fa-tshirt', poses: 20 }
  ];

  const sceneTemplates = [
    {
      id: 1,
      name: '海边度假',
      description: '5张组图拍摄方案',
      shots: ['远景全身', '中景半身', '特写表情', '道具互动', '剪影效果'],
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=200&h=120&fit=crop'
    },
    {
      id: 2,
      name: '咖啡馆探店',
      description: '4张组图拍摄方案',
      shots: ['环境全景', '产品特写', '互动瞬间', '细节捕捉'],
      image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=200&h=120&fit=crop'
    },
    {
      id: 3,
      name: '城市街拍',
      description: '6张组图拍摄方案',
      shots: ['建筑背景', '街头抓拍', '光影效果', '动态捕捉', '细节特写', '情绪表达'],
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=200&h=120&fit=crop'
    }
  ];

  const lightingTips = [
    {
      condition: '逆光',
      suggestion: '建议打开HDR模式',
      icon: 'fas fa-sun',
      color: 'text-yellow-600 bg-yellow-50'
    },
    {
      condition: '室内暗光',
      suggestion: '寻找窗边自然光源',
      icon: 'fas fa-lightbulb',
      color: 'text-blue-600 bg-blue-50'
    },
    {
      condition: '强光直射',
      suggestion: '寻找阴影区域拍摄',
      icon: 'fas fa-cloud-sun',
      color: 'text-orange-600 bg-orange-50'
    }
  ];

  const startCoaching = () => {
    setIsCoaching(true);
    // 模拟语音指导
    setTimeout(() => {
      alert('🎯 实时指导：\n\n"头往左偏5度，很好！\n肩膀稍微下沉一点\n左手自然叉腰\n微笑更自然一些\n\n准备拍摄... 3、2、1！"');
      setIsCoaching(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Mode Selection */}
      <div className="px-6">
        <div className="flex bg-gray-100 rounded-full p-1">
          <button
            onClick={() => setActiveMode('pose')}
            className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-all ${
              activeMode === 'pose'
                ? 'bg-white text-primary-600 shadow-sm'
                : 'text-gray-600'
            }`}
          >
            Pose教练
          </button>
          <button
            onClick={() => setActiveMode('scene')}
            className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-all ${
              activeMode === 'scene'
                ? 'bg-white text-primary-600 shadow-sm'
                : 'text-gray-600'
            }`}
          >
            场景拍摄
          </button>
          <button
            onClick={() => setActiveMode('lighting')}
            className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-all ${
              activeMode === 'lighting'
                ? 'bg-white text-primary-600 shadow-sm'
                : 'text-gray-600'
            }`}
          >
            光线诊断
          </button>
        </div>
      </div>

      {/* Pose教练 */}
      {activeMode === 'pose' && (
        <div className="space-y-6">
          {/* 实时指导 */}
          <section className="px-6">
            <div className="card p-6 bg-gradient-to-br from-primary-50 to-secondary-50">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                  <i className={`fas ${isCoaching ? 'fa-microphone-lines animate-pulse' : 'fa-camera'} text-white text-2xl`}></i>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  {isCoaching ? '正在指导中...' : '实时Pose教练'}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  {isCoaching ? '请按照语音提示调整姿势' : '开启前置摄像头，获得实时姿势指导'}
                </p>
                <button
                  onClick={startCoaching}
                  disabled={isCoaching}
                  className={`btn-primary ${isCoaching ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {isCoaching ? (
                    <>
                      <i className="fas fa-spinner animate-spin mr-2"></i>
                      指导中...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-play mr-2"></i>
                      开始指导
                    </>
                  )}
                </button>
              </div>
            </div>
          </section>

          {/* Pose分类 */}
          <section className="px-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Pose分类</h3>
            <div className="grid grid-cols-2 gap-4">
              {poseCategories.map((category) => (
                <div
                  key={category.id}
                  className="card p-4 text-center cursor-pointer hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                    <i className={`${category.icon} text-white text-lg`}></i>
                  </div>
                  <div className="text-sm font-medium text-gray-800 mb-1">{category.name}</div>
                  <div className="text-xs text-gray-500">{category.poses} 个姿势</div>
                </div>
              ))}
            </div>
          </section>

          {/* 快速开始 */}
          <section className="px-6">
            <div className="card p-4">
              <h4 className="font-medium text-gray-800 mb-3">快速开始</h4>
              <div className="space-y-2">
                <button className="w-full text-left p-3 bg-gray-50 rounded-lg text-sm hover:bg-gray-100 transition-colors">
                  <i className="fas fa-user mr-3 text-primary-600"></i>
                  单人自拍指导
                </button>
                <button className="w-full text-left p-3 bg-gray-50 rounded-lg text-sm hover:bg-gray-100 transition-colors">
                  <i className="fas fa-heart mr-3 text-pink-600"></i>
                  情侣合拍指导
                </button>
                <button className="w-full text-left p-3 bg-gray-50 rounded-lg text-sm hover:bg-gray-100 transition-colors">
                  <i className="fas fa-users mr-3 text-green-600"></i>
                  多人拍摄指导
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* 场景拍摄 */}
      {activeMode === 'scene' && (
        <div className="space-y-6">
          <section className="px-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">场景化拍摄模板</h3>
            <div className="space-y-4">
              {sceneTemplates.map((template) => (
                <div key={template.id} className="card p-4">
                  <div className="flex space-x-4">
                    <img
                      src={template.image}
                      alt={template.name}
                      className="w-20 h-12 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-gray-800">{template.name}</h4>
                        <span className="text-xs text-primary-600 bg-primary-50 px-2 py-1 rounded-full">
                          {template.description}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {template.shots.map((shot, index) => (
                          <span
                            key={index}
                            className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                          >
                            {shot}
                          </span>
                        ))}
                      </div>
                      <button className="btn-primary text-xs px-4 py-2">
                        开始拍摄
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 自定义场景 */}
          <section className="px-6">
            <button className="w-full card p-4 text-center text-primary-600 hover:bg-primary-50 transition-colors">
              <i className="fas fa-plus mr-2"></i>
              创建自定义拍摄方案
            </button>
          </section>
        </div>
      )}

      {/* 光线诊断 */}
      {activeMode === 'lighting' && (
        <div className="space-y-6">
          {/* 当前光线分析 */}
          <section className="px-6">
            <div className="card p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                <i className="fas fa-eye mr-2 text-yellow-600"></i>
                当前光线分析
              </h3>
              
              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
                    <i className="fas fa-sun text-white text-lg"></i>
                  </div>
                  <div>
                    <div className="font-medium text-gray-800">自然光 - 良好</div>
                    <div className="text-sm text-gray-600">光线充足，色温适中</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">光线强度</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="w-3/4 h-full bg-green-500 rounded-full"></div>
                    </div>
                    <span className="text-sm font-medium text-green-600">75%</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">色温</span>
                  <span className="text-sm font-medium text-gray-800">5200K</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">建议ISO</span>
                  <span className="text-sm font-medium text-gray-800">100-200</span>
                </div>
              </div>
            </div>
          </section>

          {/* 光线建议 */}
          <section className="px-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">智能建议</h3>
            <div className="space-y-3">
              {lightingTips.map((tip, index) => (
                <div key={index} className="card p-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tip.color}`}>
                      <i className={`${tip.icon} text-sm`}></i>
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-800">{tip.condition}</div>
                      <div className="text-sm text-gray-600">{tip.suggestion}</div>
                    </div>
                    <button className="text-primary-600 hover:text-primary-700">
                      <i className="fas fa-chevron-right"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 拍摄模式推荐 */}
          <section className="px-6">
            <div className="card p-4">
              <h4 className="font-medium text-gray-800 mb-3">推荐拍摄模式</h4>
              <div className="grid grid-cols-2 gap-3">
                <button className="p-3 bg-primary-50 text-primary-600 rounded-lg text-sm font-medium hover:bg-primary-100 transition-colors">
                  <i className="fas fa-adjust mr-2"></i>
                  人像模式
                </button>
                <button className="p-3 bg-secondary-50 text-secondary-600 rounded-lg text-sm font-medium hover:bg-secondary-100 transition-colors">
                  <i className="fas fa-magic mr-2"></i>
                  HDR模式
                </button>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

export default PhotoCoach;