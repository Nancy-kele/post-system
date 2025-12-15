import React, { useState } from 'react';
import { 
  Users, Calendar, Activity, CreditCard, BarChart2, 
  Search, Bell, Plus, CheckCircle, Clock, User, 
  FileText, DollarSign, ChevronRight 
} from 'lucide-react';

// 模拟数据
const MOCK_ROOMS = [
  { id: 1, name: '治疗室 101', status: 'occupied', therapist: '李理疗师', client: '张三' },
  { id: 2, name: '治疗室 102', status: 'free', therapist: null, client: null },
  { id: 3, name: 'VIP 诊疗室', status: 'cleaning', therapist: null, client: null },
  { id: 4, name: '康复区 A', status: 'occupied', therapist: '王顾问', client: '李四' },
];

const MOCK_MEMBERS = [
  { id: 1, name: '张三', level: '金牌会员', points: 1250, balance: 5000, nextAppt: '今日 14:00' },
  { id: 2, name: '李四', level: '普通会员', points: 300, balance: 200, nextAppt: '明日 10:00' },
];

const MOCK_STATS = [
  { label: '今日营收', value: '¥12,450', icon: DollarSign, color: 'text-green-600', bg: 'bg-green-100' },
  { label: '预约到店率', value: '85%', icon: Calendar, color: 'text-blue-600', bg: 'bg-blue-100' },
  { label: '服务完成数', value: '18', icon: CheckCircle, color: 'text-purple-600', bg: 'bg-purple-100' },
];

// 组件：侧边导航
const Sidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: '数据看板', icon: BarChart2 },
    { id: 'booking', label: '预约排班', icon: Calendar },
    { id: 'members', label: '会员管理', icon: Users },
    { id: 'treatment', label: '疗程执行', icon: Activity },
    { id: 'cashier', label: '收银支付', icon: CreditCard },
  ];

  return (
    <div className="w-64 bg-slate-900 text-white h-screen flex flex-col fixed left-0 top-0">
      <div className="p-6 text-xl font-bold border-b border-slate-700 flex items-center gap-2">
        <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">H</div>
        HealthPOS
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === item.id 
                ? 'bg-blue-600 text-white' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon size={20} />
            {item.label}
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-slate-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center">
            <User size={20} />
          </div>
          <div>
            <div className="text-sm font-medium">前台接待</div>
            <div className="text-xs text-slate-400">在线</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 组件：房间状态卡片
const RoomCard = ({ room }) => {
  const statusColors = {
    free: 'bg-green-50 border-green-200 text-green-700',
    occupied: 'bg-red-50 border-red-200 text-red-700',
    cleaning: 'bg-yellow-50 border-yellow-200 text-yellow-700',
  };
  
  const statusLabels = {
    free: '空闲',
    occupied: '使用中',
    cleaning: '清洁中',
  };

  return (
    <div className={`p-4 rounded-xl border-2 ${statusColors[room.status]} flex flex-col gap-2 relative`}>
      <div className="flex justify-between items-start">
        <h3 className="font-bold text-lg">{room.name}</h3>
        <span className={`text-xs px-2 py-1 rounded-full bg-white/50 font-medium border`}>
          {statusLabels[room.status]}
        </span>
      </div>
      {room.status === 'occupied' ? (
        <div className="text-sm mt-2 space-y-1">
          <div className="flex items-center gap-2"><User size={14}/> 客户: {room.client}</div>
          <div className="flex items-center gap-2"><Activity size={14}/> 师: {room.therapist}</div>
          <div className="flex items-center gap-2"><Clock size={14}/> 剩余: 25分钟</div>
        </div>
      ) : room.status === 'free' ? (
        <button className="mt-4 w-full py-2 bg-white rounded-lg text-sm font-medium shadow-sm hover:bg-gray-50 text-green-700">
          + 快速预约
        </button>
      ) : (
        <div className="mt-4 text-sm flex items-center gap-2 opacity-70">
          <Clock size={14} /> 预计完成: 10:45
        </div>
      )}
    </div>
  );
};

// 主视图内容
const MainContent = ({ activeTab }) => {
  // 模拟不同模块的简单展示
  return (
    <div className="ml-64 p-8 bg-gray-50 min-h-screen">
      {/* 顶部搜索栏 */}
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            {activeTab === 'dashboard' && '数据看板 & 概览'}
            {activeTab === 'booking' && '预约与排班管理'}
            {activeTab === 'members' && '会员中心'}
            {activeTab === 'treatment' && '疗程进度追踪'}
            {activeTab === 'cashier' && '收银台'}
          </h1>
          <p className="text-gray-500 text-sm mt-1">今天是 2023年10月24日 星期二</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="搜索会员 / 手机号..." 
              className="pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
            />
          </div>
          <button className="p-2 rounded-full bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 relative">
            <Bell size={20} />
            <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 shadow-sm">
            <Plus size={18} /> 新建预约
          </button>
        </div>
      </header>

      {/* 核心数据指标 (仅在Dashboard显示) */}
      {activeTab === 'dashboard' && (
        <div className="grid grid-cols-3 gap-6 mb-8">
          {MOCK_STATS.map((stat, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
              </div>
              <div className={`p-4 rounded-full ${stat.bg} ${stat.color}`}>
                <stat.icon size={24} />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 房态图 (Dashboard 或 Booking 显示) */}
      {(activeTab === 'dashboard' || activeTab === 'booking') && (
        <section className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-gray-800">实时房态监控</h2>
            <div className="flex gap-2 text-sm">
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-green-500"></span> 空闲</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-red-500"></span> 使用中</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-yellow-500"></span> 清洁中</span>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            {MOCK_ROOMS.map(room => <RoomCard key={room.id} room={room} />)}
          </div>
        </section>
      )}

      {/* 会员列表概览 (Members 或 Dashboard 显示) */}
      {(activeTab === 'dashboard' || activeTab === 'members') && (
        <section className="grid grid-cols-3 gap-6">
          <div className="col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-gray-800">今日到店会员</h2>
              <button className="text-blue-600 text-sm font-medium hover:underline">查看全部</button>
            </div>
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider border-b">
                  <th className="pb-3">会员姓名</th>
                  <th className="pb-3">等级</th>
                  <th className="pb-3">储值余额</th>
                  <th className="pb-3">下次预约</th>
                  <th className="pb-3">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {MOCK_MEMBERS.map(member => (
                  <tr key={member.id} className="text-sm text-gray-700">
                    <td className="py-4 font-medium">{member.name}</td>
                    <td className="py-4">
                      <span className={`px-2 py-1 rounded text-xs ${member.level === '金牌会员' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-600'}`}>
                        {member.level}
                      </span>
                    </td>
                    <td className="py-4">¥{member.balance}</td>
                    <td className="py-4 text-blue-600">{member.nextAppt}</td>
                    <td className="py-4">
                      <button className="text-gray-400 hover:text-blue-600"><FileText size={18}/></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 快速操作区 */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col gap-4">
            <h2 className="text-lg font-bold text-gray-800 mb-2">常用功能</h2>
            <button className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors group">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded shadow-sm text-blue-500"><CreditCard size={18}/></div>
                <span className="font-medium">快速收银</span>
              </div>
              <ChevronRight size={18} className="text-gray-400 group-hover:text-blue-500"/>
            </button>
            <button className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors group">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded shadow-sm text-purple-500"><FileText size={18}/></div>
                <span className="font-medium">签署电子合同</span>
              </div>
              <ChevronRight size={18} className="text-gray-400 group-hover:text-blue-500"/>
            </button>
            <button className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors group">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded shadow-sm text-green-500"><Activity size={18}/></div>
                <span className="font-medium">录入疗效反馈</span>
              </div>
              <ChevronRight size={18} className="text-gray-400 group-hover:text-blue-500"/>
            </button>
          </div>
        </section>
      )}
      
      {/* 占位符：其他Tab */}
      {['treatment', 'cashier'].includes(activeTab) && (
        <div className="flex flex-col items-center justify-center h-96 bg-white rounded-xl border border-dashed border-gray-300">
          <div className="p-4 bg-gray-50 rounded-full mb-4">
             {activeTab === 'treatment' ? <Activity size={40} className="text-gray-400"/> : <CreditCard size={40} className="text-gray-400"/>}
          </div>
          <h3 className="text-lg font-medium text-gray-600">该模块正在开发中...</h3>
          <p className="text-gray-400 text-sm mt-2">点击“数据看板”返回主页</p>
        </div>
      )}
    </div>
  );
};

export default function POSSystem() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="flex bg-gray-50 min-h-screen font-sans">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1">
        <MainContent activeTab={activeTab} />
      </div>
    </div>
  );
}