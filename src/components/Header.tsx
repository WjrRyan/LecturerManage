import React from 'react';
import { HelpCircle, Globe, Bell, User } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        {/* Breadcrumbs or Title could go here */}
        <span className="text-xl font-bold text-blue-600">课程管理</span>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4 text-gray-400">
          <HelpCircle className="cursor-pointer hover:text-gray-600" size={20} />
          <Globe className="cursor-pointer hover:text-gray-600" size={20} />
          <Bell className="cursor-pointer hover:text-gray-600" size={20} />
        </div>
        
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
             <img src="https://picsum.photos/seed/user/200" alt="User" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>
    </div>
  );
};
