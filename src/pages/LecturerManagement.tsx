import React, { useState } from 'react';
import { 
  Search, 
  RotateCcw, 
  Download, 
  Plus, 
  Upload, 
  HelpCircle
} from 'lucide-react';
import { LecturerForm } from '../components/LecturerForm';
import { LecturerDetail } from '../components/LecturerDetail';

interface Lecturer {
  id: string;
  name: string;
  avatar: string;
  department: string;
  level: string;
  category: string;
  classCount: number;
  activityCount: number;
  rating: number | string; // '--' for empty
  status: '启用中' | '已停用';
}

const lecturers: Lecturer[] = [
  {
    id: '1',
    name: 'LastDance',
    avatar: 'https://picsum.photos/seed/lecturer1/100/100',
    department: 'LastDa',
    level: '高级讲师',
    category: '专业类',
    classCount: 0, // represented as -- in UI if 0 or null, logic can handle
    activityCount: 0,
    rating: '--',
    status: '启用中'
  },
  {
    id: '2',
    name: '小秘书',
    avatar: 'https://picsum.photos/seed/lecturer2/100/100',
    department: '',
    level: '高级讲师',
    category: '专业类',
    classCount: 0,
    activityCount: 0,
    rating: '--',
    status: '已停用'
  }
];

export const LecturerManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState('讲师库');
  const [selectedLevel, setSelectedLevel] = useState('全部');
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [settingType, setSettingType] = useState<'level' | 'category'>('level');
  
  // View State: 'list' | 'form' | 'detail'
  const [view, setView] = useState<'list' | 'form' | 'detail'>('list');
  const [editingLecturer, setEditingLecturer] = useState<Lecturer | null>(null);
  const [detailLecturer, setDetailLecturer] = useState<Lecturer | null>(null);

  const handleNewLecturer = () => {
    setEditingLecturer(null);
    setView('form');
  };

  const handleEditLecturer = (lecturer: Lecturer) => {
    setEditingLecturer(lecturer);
    setView('form');
  };

  const handleViewDetail = (lecturer: Lecturer) => {
    setDetailLecturer(lecturer);
    setView('detail');
  };

  const handleSave = () => {
    // Logic to save lecturer would go here
    setView('list');
  };

  const handleCancel = () => {
    setView('list');
  };

  const handleBackToList = () => {
    setView('list');
  };

  const levels = [
    { id: 1, name: '初级讲师', editable: true },
    { id: 2, name: '中级讲师', editable: true },
    { id: 3, name: '高级讲师', editable: true },
    { id: 4, name: '其他', editable: false },
  ];

  if (view === 'form') {
    return (
      <LecturerForm 
        initialData={editingLecturer ? {
            ...editingLecturer,
            intro: '', // Mock data as it's not in the list model
            expertise: '' // Mock data
        } : undefined}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    );
  }

  if (view === 'detail' && detailLecturer) {
    return (
      <LecturerDetail 
        lecturer={detailLecturer}
        onBack={handleBackToList}
      />
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm min-h-[calc(100vh-100px)]">
      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        {['讲师库', '自定义设置'].map((tab) => (
          <button
            key={tab}
            className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
              activeTab === tab
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="p-6">
        {activeTab === '讲师库' ? (
          <>
            {/* Filters */}
            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <div className="space-y-4">
                {/* Level Filter */}
                <div className="flex items-center">
                  <span className="text-gray-500 w-16 text-sm">级别：</span>
                  <div className="flex gap-2">
                    {['全部', '初级讲师', '中级讲师', '高级讲师', '其他'].map((level) => (
                      <button
                        key={level}
                        onClick={() => setSelectedLevel(level)}
                        className={`px-4 py-1.5 rounded-full text-sm transition-colors ${
                          selectedLevel === level
                            ? 'bg-blue-100 text-blue-600 border border-blue-200'
                            : 'text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Category Filter */}
                <div className="flex items-center">
                  <span className="text-gray-500 w-16 text-sm">分类：</span>
                  <div className="flex gap-2">
                    {['全部', '通用类', '管理类', '专业类', '其他'].map((category) => (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-4 py-1.5 rounded-full text-sm transition-colors ${
                          selectedCategory === category
                            ? 'bg-blue-100 text-blue-600 border border-blue-200'
                            : 'text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 my-6 border-dashed"></div>

              {/* Search Fields */}
              <div className="flex flex-wrap items-end gap-4">
                <div className="w-64">
                  <label className="block text-sm text-gray-600 mb-1">姓名</label>
                  <input
                    type="text"
                    placeholder="请输入讲师"
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div className="w-64">
                  <label className="flex items-center gap-1 text-sm text-gray-600 mb-1">
                    部门 <HelpCircle size={14} className="text-gray-400" />
                  </label>
                  <input
                    type="text"
                    placeholder="点击选择部门"
                    readOnly
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500 cursor-pointer bg-white"
                  />
                </div>
                
                {/* Removed Date and Status filters as requested */}

                <div className="flex gap-2 ml-auto">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded text-sm flex items-center gap-2">
                    <Search size={16} /> 搜索
                  </button>
                  <button className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-6 py-2 rounded text-sm flex items-center gap-2">
                    <RotateCcw size={16} /> 清空
                  </button>
                  <button className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-6 py-2 rounded text-sm flex items-center gap-2">
                    <Download size={16} /> 导出
                  </button>
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex justify-between items-center mb-4">
              <div className="flex gap-3">
                <button 
                  onClick={handleNewLecturer}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm flex items-center gap-2"
                >
                  <Plus size={16} /> 新建讲师
                </button>
                <button className="bg-white border border-blue-600 text-blue-600 hover:bg-blue-50 px-4 py-2 rounded text-sm flex items-center gap-2">
                  <Upload size={16} /> 批量导入讲师
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-gray-50 text-gray-600 text-sm">
                  <tr>
                    <th className="py-3 px-4 font-medium">讲师</th>
                    <th className="py-3 px-4 font-medium">姓名</th>
                    <th className="py-3 px-4 font-medium">部门</th>
                    <th className="py-3 px-4 font-medium">级别</th>
                    <th className="py-3 px-4 font-medium">分类</th>
                    {/* Removed Appointment Date */}
                    <th className="py-3 px-4 font-medium">
                      <div className="flex items-center gap-1">
                        课堂次数 <HelpCircle size={14} className="text-gray-400" />
                      </div>
                    </th>
                    {/* Removed Live Stream Count */}
                    <th className="py-3 px-4 font-medium">
                      <div className="flex items-center gap-1">
                        活动场次数 <HelpCircle size={14} className="text-gray-400" />
                      </div>
                    </th>
                    <th className="py-3 px-4 font-medium">
                      <div className="flex items-center gap-1">
                        学员评分 <HelpCircle size={14} className="text-gray-400" />
                      </div>
                    </th>
                    <th className="py-3 px-4 font-medium">状态</th>
                    <th className="py-3 px-4 font-medium">操作</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {lecturers.map((lecturer) => (
                    <tr key={lecturer.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4">
                        <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                          <img src={lecturer.avatar} alt={lecturer.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                      </td>
                      <td className="py-4 px-4 text-gray-800">{lecturer.name}</td>
                      <td className="py-4 px-4 text-gray-600">{lecturer.department || '--'}</td>
                      <td className="py-4 px-4 text-gray-600">{lecturer.level}</td>
                      <td className="py-4 px-4 text-gray-600">{lecturer.category}</td>
                      <td className="py-4 px-4 text-gray-600">{lecturer.classCount || '--'}</td>
                      <td className="py-4 px-4 text-gray-600">{lecturer.activityCount || '--'}</td>
                      <td className="py-4 px-4 text-gray-600">{lecturer.rating}</td>
                      <td className="py-4 px-4">
                        <span className={`px-2 py-1 rounded text-xs ${
                          lecturer.status === '启用中' 
                            ? 'bg-green-100 text-green-600 border border-green-200' 
                            : 'bg-gray-100 text-gray-500 border border-gray-200'
                        }`}>
                          {lecturer.status}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex gap-3 text-blue-600">
                          <button 
                            className="hover:underline"
                            onClick={() => handleViewDetail(lecturer)}
                          >
                            详情
                          </button>
                          <button 
                            className="hover:underline"
                            onClick={() => handleEditLecturer(lecturer)}
                          >
                            编辑
                          </button>
                          {/* Removed Disable/Enable actions */}
                          <button className="hover:underline">删除</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div className="pt-2">
            <div className="flex gap-4 mb-6">
              <button
                onClick={() => setSettingType('level')}
                className={`px-4 py-1.5 rounded-full text-sm border ${
                  settingType === 'level' 
                    ? 'bg-white border-blue-600 text-blue-600' 
                    : 'border-transparent text-gray-600 hover:bg-gray-50'
                }`}
              >
                讲师级别
              </button>
              <button
                onClick={() => setSettingType('category')}
                className={`px-4 py-1.5 rounded-full text-sm border ${
                  settingType === 'category' 
                    ? 'bg-white border-blue-600 text-blue-600' 
                    : 'border-transparent text-gray-600 hover:bg-gray-50'
                }`}
              >
                讲师分类
              </button>
            </div>

            <div className="bg-blue-50/30 border border-blue-100 rounded-sm p-3 mb-4 text-center cursor-pointer hover:bg-blue-50 text-blue-600 flex items-center justify-center gap-2 font-medium">
              <Plus size={16} /> 新增
            </div>

            <div className="border border-gray-200 rounded-sm">
              {levels.map((item, index) => (
                <div key={item.id} className={`flex items-center justify-between p-4 ${index !== levels.length - 1 ? 'border-b border-gray-100' : ''}`}>
                  <span className="text-gray-700 text-sm">{item.name}</span>
                  {item.editable && (
                    <div className="flex gap-4 text-sm text-blue-600">
                      <button className="hover:underline">拖动排序</button>
                      <button className="hover:underline">修改</button>
                      <button className="hover:underline">删除</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
