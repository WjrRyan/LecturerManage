import React from 'react';
import {
  BookOpen,
  PenTool,
  FileText,
  Package,
  Users,
  Award,
  Captions,
  UserCheck,
  Lightbulb,
  MessageSquare,
  Tag,
  School,
  Map,
  Star,
  ChevronDown,
  ChevronRight,
  User
} from 'lucide-react';

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  hasSubmenu?: boolean;
  onClick?: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon: Icon, label, active, hasSubmenu, onClick }) => {
  return (
    <div 
      className={`flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-gray-100 ${active ? 'bg-blue-50 text-blue-600 border-r-4 border-blue-600' : 'text-gray-600'}`}
      onClick={onClick}
    >
      <div className="flex items-center gap-3">
        <Icon size={20} />
        <span className="text-sm font-medium">{label}</span>
      </div>
      {hasSubmenu && <ChevronDown size={16} />}
    </div>
  );
};

interface SidebarProps {
  activePage?: string;
  onNavigate?: (page: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activePage = '课程', onNavigate }) => {
  const handleNavigate = (page: string) => {
    if (onNavigate) {
      onNavigate(page);
    }
  };

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen overflow-y-auto flex flex-col">
      <div className="flex items-center gap-2 px-6 py-4 border-b border-gray-100">
        <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center text-white font-bold">
          <BookOpen size={20} />
        </div>
        <span className="text-xl font-bold text-gray-800">iHub</span>
      </div>
      
      <div className="flex-1 py-4">
        <SidebarItem 
          icon={BookOpen} 
          label="课程" 
          active={activePage === '课程'} 
          hasSubmenu 
          onClick={() => handleNavigate('课程')}
        />
        <SidebarItem icon={PenTool} label="创作中心" hasSubmenu />
        <SidebarItem icon={FileText} label="考试" hasSubmenu />
        <SidebarItem icon={Package} label="学习包" />
        <SidebarItem icon={Users} label="线下培训" />
        <SidebarItem icon={Award} label="证书" />
        <SidebarItem icon={Captions} label="字幕" />
        
        {/* New entry added here */}
        <SidebarItem 
          icon={UserCheck} 
          label="讲师管理" 
          active={activePage === '讲师管理'}
          onClick={() => handleNavigate('讲师管理')}
        />
        
        <SidebarItem icon={Lightbulb} label="知识点管理" />
        <SidebarItem icon={MessageSquare} label="课程反馈管理" />
        <SidebarItem icon={Tag} label="人员标签" />
        <SidebarItem icon={School} label="学院" />
        <SidebarItem icon={Map} label="学习路径" />
        <SidebarItem icon={Star} label="积分" hasSubmenu />
      </div>
      
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-2 text-gray-400 hover:text-gray-600 cursor-pointer">
           <ChevronRight size={20} />
        </div>
      </div>
    </div>
  );
};
