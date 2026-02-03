import React, { useState } from 'react';

const StyleAssistant: React.FC = () => {
  const [activeTab, setActiveTab] = useState('recommend');
  const [inputText, setInputText] = useState('');

  const styleCategories = [
    { id: 'portrait', name: '人像', icon: 'fas fa-user', count: '800+' },
    { id: 'landscape', name: '风景', icon: 'fas fa-mountain', count: '600+' },
    { id: 'food', name: '美食', icon: 'fas fa-utensils', count: '400+' },
    { id: 'vintage', name: '复古', icon: 'fas fa-film', count: '500+' },
    { id: 'fresh', name: '清新', icon: 'fas fa-leaf', count: '300+' },
    { id: 'dark', name: '暗黑', icon: 'fas fa-moon', count: '200+' }
  ];

  const trendingStyles = [
    {
      id: 1,
      name: '低保真复古风',
      description: '低饱和度 + 胶片颗粒感',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=150&h=150&fit=crop&auto=format',
      trending: true
    },
    {
      id: 2,
      name: '日系杂志风',
      description: '高曝光 + 青色调',
      image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&h=150&fit=crop&auto=format',
      trending: true
    },
    {
      id: 3,
      name: '韩系清透风',
      description: '自然美颜 + 暖色调',
      image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=150&h=150&fit=crop&auto=format',
      trending: false
    }
  ];

  const workflowPresets = [
    {
      id: 1,
      name: '夜拍人像工作流',
      steps: ['智能美颜', '夜景增强', '暖色调整', '添加光晕'],
      usage: 23
    },
    {
      id: 2,
      name: '街拍OOTD工作流',
      steps: ['消除路人', '色彩增强', '构图优化', '时尚滤镜'],
      usage: 18
    },
    {
      id: 3,
      name: '美食探店工作流',
      steps: ['色彩饱和', '锐化细节', '暖光调节', '美食贴纸'],
      usage: 15
    }
  ];

  const handleNaturalLanguageEdit = () => {
    if (!inputText.trim()) return;
    
    // 模拟AI处理
    alert(`正在处理您的指令："${inputText}"\n\n将执行以下步骤：\n1. 分析照片内容\n2. 应用相应滤镜\n3. 智能调整参数\n4. 生成最终效果`);
    setInputText('');
  };

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="px-6">
        <div className="flex bg-gray-100 rounded-full p-1">
          <button
            onClick={() => setActiveTab('recommend')}
            className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-all ${
              activeTab === 'recommend'
                ? 'bg-white text-primary-600 shadow-sm'
                : 'text-gray-600'
            }`}
          >
            智能推荐
          </button>
          <button
            onClick={() => setActiveTab('natural')}
            className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-all ${
              activeTab === 'natural'
                ? 'bg-white text-primary-600 shadow-sm'
                : 'text-gray-600'
            }`}
          >
            一句话修图
          </button>
          <button
            onClick={() => setActiveTab('workflow')}
            className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-all ${
              activeTab === 'workflow'
                ? 'bg-white text-primary-600 shadow-sm'
                : 'text-gray-600'
            }`}
          >
            工作流
          </button>
        </div>
      </div>

      {/* 智能推荐 Tab */}
      {activeTab === 'recommend' && (
        <div className="space-y-6">
          {/* 风格分类 */}
          <section className="px-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">风格分类</h3>
            <div className="grid grid-cols-3 gap-4">
              {styleCategories.map((category) => (
                <div
                  key={category.id}
                  className="card p-4 text-center cursor-pointer hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 mx-auto mb-2 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
                    <i className={`${category.icon} text-white text-lg`}></i>
                  </div>
                  <div className="text-sm font-medium text-gray-800">{category.name}</div>
                  <div className="text-xs text-gray-500">{category.count}</div>
                </div>
              ))}
            </div>
          </section>

          {/* 潮流推荐 */}
          <section className="px-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-800">潮流推荐</h3>
              <span className="text-xs text-primary-600 bg-primary-50 px-2 py-1 rounded-full">
                <i className="fas fa-fire mr-1"></i>热门
              </span>
            </div>
            <div className="space-y-3">
              {trendingStyles.map((style) => (
                <div key={style.id} className="card p-4 flex items-center space-x-4">
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                    <img
                      src={style.image}
                      alt={style.name}
                      className="w-full h-full object-cover transition-transform hover:scale-110"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const parent = target.parentElement;
                        if (parent) {
                          parent.innerHTML = `<div class="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-gray-500 text-xs">${style.name.slice(0, 2)}</div>`;
                        }
                      }}
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-medium text-gray-800">{style.name}</h4>
                      {style.trending && (
                        <span className="text-xs text-red-500 bg-red-50 px-2 py-0.5 rounded-full">
                          <i className="fas fa-trending-up mr-1"></i>热门
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500">{style.description}</p>
                  </div>
                  <button className="btn-primary text-xs px-4 py-2">
                    应用
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* 一句话修图 Tab */}
      {activeTab === 'natural' && (
        <div className="space-y-6">
          <section className="px-6">
            <div className="card p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                <i className="fas fa-magic mr-2 text-primary-600"></i>
                告诉小叽你想要什么效果
              </h3>
              
              <div className="space-y-4">
                <div className="relative">
                  <textarea
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="例如：帮我变成日系杂志封面风，消除背景路人，稍微瘦下脸"
                    className="w-full p-4 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    rows={3}
                  />
                  <div className="absolute bottom-3 right-3 text-xs text-gray-400">
                    {inputText.length}/200
                  </div>
                </div>
                
                <button
                  onClick={handleNaturalLanguageEdit}
                  disabled={!inputText.trim()}
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <i className="fas fa-wand-magic-sparkles mr-2"></i>
                  开始AI修图
                </button>
              </div>
            </div>
          </section>

          {/* 示例指令 */}
          <section className="px-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">常用指令示例</h3>
            <div className="space-y-2">
              {[
                '变成复古胶片风格，增加颗粒感',
                '美颜瘦脸，调成韩系清透风',
                '消除背景杂物，突出主体',
                '调成暖色调，增加氛围感'
              ].map((example, index) => (
                <button
                  key={index}
                  onClick={() => setInputText(example)}
                  className="w-full text-left p-3 bg-gray-50 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  <i className="fas fa-quote-left mr-2 text-gray-400"></i>
                  {example}
                </button>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* 工作流 Tab */}
      {activeTab === 'workflow' && (
        <div className="space-y-6">
          <section className="px-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">我的预设工作流</h3>
            <div className="space-y-4">
              {workflowPresets.map((preset) => (
                <div key={preset.id} className="card p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-gray-800">{preset.name}</h4>
                    <span className="text-xs text-gray-500">使用 {preset.usage} 次</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-3">
                    {preset.steps.map((step, index) => (
                      <span
                        key={index}
                        className="text-xs bg-primary-50 text-primary-600 px-2 py-1 rounded-full"
                      >
                        {index + 1}. {step}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex space-x-2">
                    <button className="flex-1 btn-primary text-sm py-2">
                      应用工作流
                    </button>
                    <button className="px-4 py-2 text-gray-500 hover:text-gray-700 transition-colors">
                      <i className="fas fa-edit"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 创建新工作流 */}
          <section className="px-6">
            <button className="w-full card p-4 text-center text-primary-600 hover:bg-primary-50 transition-colors">
              <i className="fas fa-plus mr-2"></i>
              创建新工作流
            </button>
          </section>
        </div>
      )}
    </div>
  );
};

export default StyleAssistant;