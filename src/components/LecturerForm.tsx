import React, { useState } from 'react';
import { ChevronDown, Upload, X } from 'lucide-react';

interface LecturerData {
  id?: string;
  name: string;
  account?: string;
  department?: string;
  avatar?: string;
  level: string;
  category: string;
  intro: string;
  expertise: string;
}

interface LecturerFormProps {
  initialData?: LecturerData;
  onSave: () => void;
  onCancel: () => void;
}

export const LecturerForm: React.FC<LecturerFormProps> = ({ initialData, onSave, onCancel }) => {
  const [formData, setFormData] = useState<LecturerData>(initialData || {
    name: 'LastDance', // Default/Mock for demo as per image
    account: 'LX001',
    department: 'LastDa',
    avatar: 'https://picsum.photos/seed/lecturer1/100/100',
    level: '高级讲师',
    category: '专业类',
    intro: '',
    expertise: ''
  });

  return (
    <div className="bg-white rounded-lg shadow-sm min-h-[calc(100vh-100px)] p-8">
      {/* Header - User Info */}
      <div className="flex items-center gap-4 mb-10">
        <div className="w-16 h-16 rounded-full overflow-hidden bg-blue-100">
          <img 
            src={formData.avatar || "https://picsum.photos/seed/default/100/100"} 
            alt={formData.name} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div>
          <h2 className="text-xl font-medium text-gray-900 mb-1">{formData.name}</h2>
          <div className="flex gap-6 text-sm text-gray-500">
            <span>账号&nbsp;&nbsp;{formData.account || '--'}</span>
            <span>部门&nbsp;&nbsp;{formData.department || '--'}</span>
          </div>
        </div>
      </div>

      {/* Section Title */}
      <div className="flex items-center gap-2 mb-8">
        <div className="w-1 h-4 bg-blue-600"></div>
        <h3 className="text-base font-medium text-gray-800">讲师信息</h3>
      </div>

      <div className="flex gap-12">
        {/* Left Column - Form Fields */}
        <div className="flex-1 max-w-2xl space-y-6">
          {/* Level */}
          <div className="flex items-center">
            <label className="w-24 text-gray-600 text-base">讲师级别</label>
            <div className="flex-1 relative">
              <select 
                className="w-full appearance-none border border-gray-300 rounded px-3 py-2 text-gray-700 focus:outline-none focus:border-blue-500 bg-white"
                value={formData.level}
                onChange={(e) => setFormData({...formData, level: e.target.value})}
              >
                <option>高级讲师</option>
                <option>中级讲师</option>
                <option>初级讲师</option>
              </select>
              <ChevronDown className="absolute right-3 top-3 text-gray-400 pointer-events-none" size={16} />
            </div>
          </div>

          {/* Category */}
          <div className="flex items-center">
            <label className="w-24 text-gray-600 text-base">讲师分类</label>
            <div className="flex-1 relative">
              <select 
                className="w-full appearance-none border border-gray-300 rounded px-3 py-2 text-gray-700 focus:outline-none focus:border-blue-500 bg-white"
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              >
                <option>专业类</option>
                <option>管理类</option>
                <option>通用类</option>
              </select>
              <ChevronDown className="absolute right-3 top-3 text-gray-400 pointer-events-none" size={16} />
            </div>
          </div>

          {/* Appointment Date - REMOVED as per request */}

          {/* Intro */}
          <div className="flex items-start">
            <label className="w-24 text-gray-600 text-base pt-2">个人简介</label>
            <textarea 
              className="flex-1 border border-gray-300 rounded px-3 py-2 text-gray-700 focus:outline-none focus:border-blue-500 h-32 resize-none"
              placeholder="请输入"
              value={formData.intro}
              onChange={(e) => setFormData({...formData, intro: e.target.value})}
            ></textarea>
          </div>

          {/* Expertise */}
          <div className="flex items-start">
            <label className="w-24 text-gray-600 text-base pt-2">擅长领域</label>
            <textarea 
              className="flex-1 border border-gray-300 rounded px-3 py-2 text-gray-700 focus:outline-none focus:border-blue-500 h-32 resize-none"
              placeholder="请输入"
              value={formData.expertise}
              onChange={(e) => setFormData({...formData, expertise: e.target.value})}
            ></textarea>
          </div>
        </div>

        {/* Right Column - Image Upload */}
        <div className="w-64">
           <div className="w-full aspect-square bg-blue-50 border border-blue-100 rounded-lg flex flex-col items-center justify-center relative overflow-hidden group cursor-pointer">
              {formData.avatar ? (
                 <>
                    <img src={formData.avatar} alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-white text-sm">更换图片</span>
                    </div>
                 </>
              ) : (
                  <>
                    <div className="w-20 h-20 bg-blue-200 rounded-full mb-2"></div>
                  </>
              )}
              <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-center py-1 text-sm">
                上传讲师形象照
              </div>
           </div>
           <p className="text-gray-400 text-xs text-center mt-2">建议尺寸：240px*240px</p>
        </div>
      </div>

      {/* Footer Buttons */}
      <div className="flex justify-end gap-4 mt-20 border-t border-gray-100 pt-6">
        <button 
          onClick={onSave}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2 rounded text-sm"
        >
          保存
        </button>
        <button 
          onClick={onCancel}
          className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-8 py-2 rounded text-sm"
        >
          取消
        </button>
      </div>
    </div>
  );
};
