import React, { useState } from 'react';

const VirtualCompanion: React.FC = () => {
  const [activeTab, setActiveTab] = useState('avatar');
  const [selectedStyle, setSelectedStyle] = useState('anime');
  const [companionMood, setCompanionMood] = useState(85);

  const avatarStyles = [
    { id: 'anime', name: '二次元', icon: '🎭', preview: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=100&h=100&fit=crop&auto=format' },
    { id: 'cartoon', name: 'Q版卡通', icon: '🎨', preview: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&auto=format' },
    { id: 'cyberpunk', name: '赛博朋克', icon: '🤖', preview: 'https://images.unsplash.com/photo-1494790108755-2616c9c0b8d3?w=100&h=100&fit=crop&auto=format' },
    { id: 'clay', name: '黏土风', icon: '🏺', preview: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format' }
  ];

  const interactionModes = [
    {
      id: 'selfie',
      name: '合拍互动',
      description: '虚拟形象与你一起自拍',
      icon: 'fas fa-camera-retro',
      color: 'from-pink-500 to-rose-500'
    },
    {
      id: 'ar',
      name: 'AR实景融合',
      description: '虚拟形象出现在真实场景',
      icon: 'fas fa-cube',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'sync',
      name: '表情同步',
      description: '实时同步你的面部表情',
      icon: 'fas fa-smile',
      color: 'from-green-500 to-teal-500'
    }
  ];

  const socialContent = [
    {
      id: 1,
      type: 'diary',
      title: '今日日记',
      content: '今天和小咔一起探店了这家咖啡馆，你笑得很开心呢～',
      image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=200&h=120&fit=crop',
      time: '2小时前'
    },
    {
      id: 2,
      type: 'sticker',
      title: '表情包生成',
      content: '基于你的虚拟形象生成了3个新表情包',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=120&fit=crop',
      time: '5小时前'
    },
    {
      id: 3,
      type: 'video',
      title: '短剧生成',
      content: '15秒剧情短片：《咖啡馆的午后时光》',
      image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=200&h=120&fit=crop',
      time: '1天前'
    }
  ];

  const companionStats = [
    { label: '陪伴天数', value: '28', icon: 'fas fa-calendar' },
    { label: '拍照次数', value: '156', icon: 'fas fa-camera' },
    { label: '生成内容', value: '89', icon: 'fas fa-magic' },
    { label: '解锁装扮', value: '12', icon: 'fas fa-tshirt' }
  ];

  const startAvatarCreation = () => {
    alert('🎨 虚拟分身创建流程：\n\n1. 上传3-5张不同角度的自拍照\n2. AI分析面部特征和风格偏好\n3. 生成专属可动虚拟形象\n4. 支持实时表情和动作同步\n\n预计生成时间：2-3分钟');
  };

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="px-6">
        <div className="flex bg-gray-100 rounded-full p-1">
          <button
            onClick={() => setActiveTab('avatar')}
            className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-all ${
              activeTab === 'avatar'
                ? 'bg-white text-primary-600 shadow-sm'
                : 'text-gray-600'
            }`}
          >
            虚拟分身
          </button>
          <button
            onClick={() => setActiveTab('interaction')}
            className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-all ${
              activeTab === 'interaction'
                ? 'bg-white text-primary-600 shadow-sm'
                : 'text-gray-600'
            }`}
          >
            互动拍照
          </button>
          <button
            onClick={() => setActiveTab('social')}
            className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-all ${
              activeTab === 'social'
                ? 'bg-white text-primary-600 shadow-sm'
                : 'text-gray-600'
            }`}
          >
            社交内容
          </button>
        </div>
      </div>

      {/* 虚拟分身 Tab */}
      {activeTab === 'avatar' && (
        <div className="space-y-6">
          {/* 伙伴状态 */}
          <section className="px-6">
            <div className="card p-6 bg-gradient-to-br from-purple-50 to-pink-50">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center animate-float">
                  <span className="text-2xl">🤖</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-800">次元伙伴 B6</h3>
                  <p className="text-sm text-gray-600">你的专属虚拟伙伴</p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-500">心情值</div>
                  <div className="text-lg font-bold text-pink-600">{companionMood}%</div>
                </div>
              </div>
              
              <div className="grid grid-cols-4 gap-4">
                {companionStats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="w-8 h-8 mx-auto mb-1 bg-white rounded-full flex items-center justify-center">
                      <i className={`${stat.icon} text-purple-600 text-sm`}></i>
                    </div>
                    <div className="text-lg font-bold text-gray-800">{stat.value}</div>
                    <div className="text-xs text-gray-500">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 风格选择 */}
          <section className="px-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">选择虚拟形象风格</h3>
            <div className="grid grid-cols-2 gap-4">
              {avatarStyles.map((style) => (
                <div
                  key={style.id}
                  onClick={() => setSelectedStyle(style.id)}
                  className={`card p-4 cursor-pointer transition-all ${
                    selectedStyle === style.id
                      ? 'ring-2 ring-primary-500 bg-primary-50'
                      : 'hover:shadow-lg'
                  }`}
                >
                  <div className="text-center">
                    <div className="relative w-16 h-16 mx-auto mb-3 rounded-full overflow-hidden bg-gray-100">
                      <img
                        src={style.preview}
                        alt={style.name}
                        className="w-full h-full object-cover transition-transform hover:scale-110"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                          const parent = target.parentElement;
                          if (parent) {
                            parent.innerHTML = `<div class="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-2xl">${style.icon}</div>`;
                          }
                        }}
                      />
                    </div>
                    <div className="font-medium text-gray-800">{style.name}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 创建按钮 */}
          <section className="px-6">
            <button
              onClick={startAvatarCreation}
              className="w-full btn-primary py-4"
            >
              <i className="fas fa-magic mr-2"></i>
              创建我的虚拟分身
            </button>
          </section>

          {/* 装扮商店 */}
          <section className="px-6">
            <div className="card p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-800">装扮商店</h4>
                <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full">
                  <i className="fas fa-gift mr-1"></i>每日签到解锁
                </span>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {['👗', '👔', '🎩', '👓'].map((item, index) => (
                  <div
                    key={index}
                    className="aspect-square bg-gray-50 rounded-lg flex items-center justify-center text-2xl cursor-pointer hover:bg-gray-100 transition-colors"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* 互动拍照 Tab */}
      {activeTab === 'interaction' && (
        <div className="space-y-6">
          <section className="px-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">拍照互动模式</h3>
            <div className="space-y-4">
              {interactionModes.map((mode) => (
                <div key={mode.id} className="card p-4 cursor-pointer hover:shadow-lg transition-all">
                  <div className="flex items-center space-x-4">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${mode.color} flex items-center justify-center flex-shrink-0`}>
                      <i className={`${mode.icon} text-white text-xl`}></i>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-800 mb-1">{mode.name}</h4>
                      <p className="text-sm text-gray-600">{mode.description}</p>
                    </div>
                    <div className="flex-shrink-0">
                      <button className="btn-primary text-sm px-4 py-2">
                        开始
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 互动示例 */}
          <section className="px-6">
            <div className="card p-4">
              <h4 className="font-medium text-gray-800 mb-3">热门互动动作</h4>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { name: '贴贴', emoji: '🤗' },
                  { name: '比心', emoji: '💖' },
                  { name: '搞怪', emoji: '😜' },
                  { name: '拥抱', emoji: '🫂' },
                  { name: '击掌', emoji: '🙏' },
                  { name: '跳舞', emoji: '💃' }
                ].map((action, index) => (
                  <button
                    key={index}
                    className="p-3 bg-gray-50 rounded-lg text-center hover:bg-gray-100 transition-colors"
                  >
                    <div className="text-2xl mb-1">{action.emoji}</div>
                    <div className="text-xs text-gray-600">{action.name}</div>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* 实时预览 */}
          <section className="px-6">
            <div className="card p-6 bg-gradient-to-br from-blue-50 to-cyan-50">
              <div className="text-center">
                <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center">
                  <i className="fas fa-video text-white text-3xl"></i>
                </div>
                <h4 className="font-medium text-gray-800 mb-2">实时预览</h4>
                <p className="text-sm text-gray-600 mb-4">开启摄像头查看虚拟伙伴互动效果</p>
                <button className="btn-secondary">
                  <i className="fas fa-play mr-2"></i>
                  开启预览
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* 社交内容 Tab */}
      {activeTab === 'social' && (
        <div className="space-y-6">
          <section className="px-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">AI生成内容</h3>
            <div className="space-y-4">
              {socialContent.map((content) => (
                <div key={content.id} className="card p-4">
                  <div className="flex space-x-4">
                    <img
                      src={content.image}
                      alt={content.title}
                      className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-medium text-gray-800">{content.title}</h4>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          content.type === 'diary' ? 'bg-purple-50 text-purple-600' :
                          content.type === 'sticker' ? 'bg-yellow-50 text-yellow-600' :
                          'bg-blue-50 text-blue-600'
                        }`}>
                          {content.type === 'diary' ? '日记' : 
                           content.type === 'sticker' ? '表情包' : '短剧'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{content.content}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-400">{content.time}</span>
                        <div className="flex space-x-2">
                          <button className="text-xs text-primary-600 hover:text-primary-700">
                            <i className="fas fa-share mr-1"></i>分享
                          </button>
                          <button className="text-xs text-gray-500 hover:text-gray-700">
                            <i className="fas fa-download mr-1"></i>保存
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 内容生成工具 */}
          <section className="px-6">
            <div className="card p-4">
              <h4 className="font-medium text-gray-800 mb-3">内容生成工具</h4>
              <div className="grid grid-cols-2 gap-3">
                <button className="p-3 bg-purple-50 text-purple-600 rounded-lg text-sm font-medium hover:bg-purple-100 transition-colors">
                  <i className="fas fa-book mr-2"></i>
                  生成日记
                </button>
                <button className="p-3 bg-yellow-50 text-yellow-600 rounded-lg text-sm font-medium hover:bg-yellow-100 transition-colors">
                  <i className="fas fa-smile mr-2"></i>
                  制作表情包
                </button>
                <button className="p-3 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors">
                  <i className="fas fa-video mr-2"></i>
                  创建短剧
                </button>
                <button className="p-3 bg-green-50 text-green-600 rounded-lg text-sm font-medium hover:bg-green-100 transition-colors">
                  <i className="fas fa-music mr-2"></i>
                  音乐相册
                </button>
              </div>
            </div>
          </section>

          {/* 每日任务 */}
          <section className="px-6">
            <div className="card p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-800">每日任务</h4>
                <span className="text-xs text-green-600">2/3 已完成</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <i className="fas fa-check-circle text-green-500"></i>
                  <span className="text-sm text-gray-600 flex-1">与B6拍摄一张合照</span>
                  <span className="text-xs text-green-600">+10 心情值</span>
                </div>
                <div className="flex items-center space-x-3">
                  <i className="fas fa-check-circle text-green-500"></i>
                  <span className="text-sm text-gray-600 flex-1">生成一条AI日记</span>
                  <span className="text-xs text-green-600">+5 心情值</span>
                </div>
                <div className="flex items-center space-x-3">
                  <i className="fas fa-circle text-gray-300"></i>
                  <span className="text-sm text-gray-600 flex-1">分享内容到社交平台</span>
                  <span className="text-xs text-gray-400">+15 心情值</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

export default VirtualCompanion;