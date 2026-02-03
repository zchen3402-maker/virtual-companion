import React from 'react';

const Profile: React.FC = () => {
  const userStats = [
    { label: '使用天数', value: '28', icon: 'fas fa-calendar-days', color: 'text-blue-600' },
    { label: '修图次数', value: '156', icon: 'fas fa-magic', color: 'text-purple-600' },
    { label: '拍照次数', value: '89', icon: 'fas fa-camera', color: 'text-green-600' },
    { label: '生成内容', value: '45', icon: 'fas fa-sparkles', color: 'text-pink-600' }
  ];

  const achievements = [
    { id: 1, name: '修图达人', description: '完成100次AI修图', icon: '🎨', unlocked: true },
    { id: 2, name: '拍照专家', description: '使用拍照指导50次', icon: '📸', unlocked: true },
    { id: 3, name: '次元伙伴', description: '与B6互动30天', icon: '🤖', unlocked: false },
    { id: 4, name: '风格大师', description: '尝试所有风格分类', icon: '🌟', unlocked: false }
  ];

  const recentActivity = [
    { action: '使用日系杂志风格修图', time: '2小时前', icon: 'fas fa-palette' },
    { action: '完成海边度假拍摄指导', time: '5小时前', icon: 'fas fa-camera' },
    { action: '生成虚拟形象表情包', time: '1天前', icon: 'fas fa-robot' },
    { action: '创建夜拍人像工作流', time: '2天前', icon: 'fas fa-magic' }
  ];

  const settings = [
    { name: '通知设置', icon: 'fas fa-bell', hasSwitch: true, enabled: true },
    { name: '隐私设置', icon: 'fas fa-shield-alt', hasSwitch: false },
    { name: '存储管理', icon: 'fas fa-database', hasSwitch: false },
    { name: '帮助中心', icon: 'fas fa-question-circle', hasSwitch: false },
    { name: '意见反馈', icon: 'fas fa-comment-dots', hasSwitch: false },
    { name: '关于我们', icon: 'fas fa-info-circle', hasSwitch: false }
  ];

  return (
    <div className="space-y-6">
      {/* 用户信息 */}
      <section className="px-6">
        <div className="card p-6">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
              <i className="fas fa-user text-white text-2xl"></i>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-800 mb-1">B612用户</h2>
              <p className="text-sm text-gray-600 mb-2">AI美学管家的忠实用户</p>
              <div className="flex items-center space-x-2">
                <span className="text-xs bg-primary-50 text-primary-600 px-2 py-1 rounded-full">
                  <i className="fas fa-crown mr-1"></i>VIP会员
                </span>
                <span className="text-xs bg-yellow-50 text-yellow-600 px-2 py-1 rounded-full">
                  Lv.5
                </span>
              </div>
            </div>
            <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
              <i className="fas fa-edit text-lg"></i>
            </button>
          </div>

          {/* 统计数据 */}
          <div className="grid grid-cols-4 gap-4">
            {userStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`w-10 h-10 mx-auto mb-2 bg-gray-50 rounded-full flex items-center justify-center`}>
                  <i className={`${stat.icon} ${stat.color} text-sm`}></i>
                </div>
                <div className="text-lg font-bold text-gray-800">{stat.value}</div>
                <div className="text-xs text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 成就系统 */}
      <section className="px-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-800">我的成就</h3>
          <span className="text-sm text-gray-500">2/4 已解锁</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`card p-4 text-center ${
                achievement.unlocked ? 'bg-gradient-to-br from-yellow-50 to-orange-50' : 'opacity-60'
              }`}
            >
              <div className="text-3xl mb-2">{achievement.icon}</div>
              <h4 className="font-medium text-gray-800 mb-1">{achievement.name}</h4>
              <p className="text-xs text-gray-600">{achievement.description}</p>
              {achievement.unlocked && (
                <div className="mt-2">
                  <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">
                    <i className="fas fa-check mr-1"></i>已解锁
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 最近活动 */}
      <section className="px-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">最近活动</h3>
        <div className="card p-4">
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary-50 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className={`${activity.icon} text-primary-600 text-sm`}></i>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-800">{activity.action}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 设置选项 */}
      <section className="px-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">设置</h3>
        <div className="card p-4">
          <div className="space-y-1">
            {settings.map((setting, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer"
              >
                <div className="flex items-center space-x-3">
                  <i className={`${setting.icon} text-gray-600 text-lg w-5`}></i>
                  <span className="text-sm text-gray-800">{setting.name}</span>
                </div>
                {setting.hasSwitch ? (
                  <div className={`w-12 h-6 rounded-full transition-colors ${
                    setting.enabled ? 'bg-primary-500' : 'bg-gray-300'
                  }`}>
                    <div className={`w-5 h-5 bg-white rounded-full shadow-sm transition-transform mt-0.5 ${
                      setting.enabled ? 'translate-x-6' : 'translate-x-0.5'
                    }`}></div>
                  </div>
                ) : (
                  <i className="fas fa-chevron-right text-gray-400"></i>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 版本信息 */}
      <section className="px-6 pb-8">
        <div className="text-center text-xs text-gray-400 space-y-1">
          <p>B612咔叽 AI智能助手</p>
          <p>版本 1.0.0</p>
          <p>© 2024 淘天集团</p>
        </div>
      </section>
    </div>
  );
};

export default Profile;