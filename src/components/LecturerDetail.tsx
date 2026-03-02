import React, { useState } from 'react';
import { Calendar, FileText } from 'lucide-react';

interface LecturerDetailProps {
  lecturer: {
    id: string;
    name: string;
    avatar: string;
    department: string;
    level: string;
    category: string;
    intro?: string;
    expertise?: string;
  };
  onBack: () => void;
}

export const LecturerDetail: React.FC<LecturerDetailProps> = ({ lecturer, onBack }) => {
  const [activeTab, setActiveTab] = useState<'online' | 'offline' | 'project'>('online');

  return (
    <div className="min-h-screen bg-gray-50 relative">
      {/* Banner */}
      <div className="h-48 bg-gradient-to-r from-yellow-200 to-yellow-400 w-full"></div>

      <div className="max-w-7xl mx-auto px-6 -mt-20 relative flex gap-6 pb-10">
        {/* Left Sidebar - Profile */}
        <div className="w-80 flex-shrink-0">
          <div className="bg-white rounded-lg shadow-sm overflow-hidden pb-8">
            <div className="flex flex-col items-center pt-6 px-6">
              <div className="w-24 h-24 rounded-full border-4 border-white shadow-md overflow-hidden bg-gray-200 mb-4">
                <img 
                  src={lecturer.avatar} 
                  alt={lecturer.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h2 className="text-xl font-bold text-gray-800 mb-2">{lecturer.name}</h2>
              <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-sm mb-6">
                {lecturer.level}
              </span>
              
              <div className="w-full space-y-4 text-sm text-gray-600 mb-8">
                <div className="flex">
                  <span className="text-gray-400 w-20">所在部门</span>
                  <span>{lecturer.department || '--'}</span>
                </div>
                <div className="flex">
                  <span className="text-gray-400 w-20">讲师分类</span>
                  <span>{lecturer.category}</span>
                </div>
                {/* Appointment Date removed as per request */}
              </div>

              <div className="w-full border-t border-gray-100 pt-6">
                <div className="flex items-center gap-2 mb-3 border-l-4 border-blue-500 pl-3">
                  <h3 className="font-medium text-gray-800">讲师简介</h3>
                </div>
                <p className="text-gray-400 text-sm pl-4">
                  {lecturer.intro || '暂无内容'}
                </p>
              </div>

              <div className="w-full border-t border-gray-100 pt-6 mt-6">
                <div className="flex items-center gap-2 mb-3 border-l-4 border-blue-500 pl-3">
                  <h3 className="font-medium text-gray-800">擅长领域</h3>
                </div>
                <p className="text-gray-400 text-sm pl-4">
                  {lecturer.expertise || '暂无内容'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex-1">
          <div className="bg-white rounded-lg shadow-sm min-h-[500px]">
            {/* Tabs */}
            <div className="flex border-b border-gray-200 px-6">
              <button
                className={`py-4 px-2 mr-8 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === 'online'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-800'
                }`}
                onClick={() => setActiveTab('online')}
              >
                在线课程
              </button>
              <button
                className={`py-4 px-2 mr-8 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === 'offline'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-800'
                }`}
                onClick={() => setActiveTab('offline')}
              >
                线下培训
              </button>
              <button
                className={`py-4 px-2 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === 'project'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-800'
                }`}
                onClick={() => setActiveTab('project')}
              >
                培训项目
              </button>
            </div>

            {/* Filters */}
            <div className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-600">创建时间</span>
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="选择开始时间 - 选择结束时间" 
                    className="border border-gray-300 rounded px-3 py-1.5 text-sm w-64 focus:outline-none focus:border-blue-500"
                  />
                  <Calendar className="absolute right-3 top-2 text-gray-400" size={14} />
                </div>
              </div>
              {/* "Only show public content" removed as per request */}
            </div>

            {/* Empty State */}
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-32 h-32 bg-gray-100 rounded-lg mb-4 flex items-center justify-center text-gray-300">
                <FileText size={48} />
              </div>
              <p className="text-gray-400">暂无内容</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Back Button (Floating or integrated) - Adding a simple back button for navigation */}
      <button 
        onClick={onBack}
        className="fixed top-24 left-6 bg-white p-2 rounded-full shadow-md text-gray-600 hover:text-blue-600 z-10"
        title="返回列表"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m15 18-6-6 6-6"/>
        </svg>
      </button>
    </div>
  );
};
