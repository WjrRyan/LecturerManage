import React from 'react';
import { Plus, Calendar } from 'lucide-react';

const courses = [
  {
    id: '52677',
    name: '出境酒店过时更改协调助手使用指南',
    cover: 'https://picsum.photos/seed/course1/200/120',
    college: 'C酒服务学院',
    language: '中文',
    tags: '-',
    lecturer: 'Kafka Zhu (朱春华)',
    status: '已上架'
  },
  {
    id: '52676',
    name: '新员工',
    cover: 'https://picsum.photos/seed/course2/200/120',
    college: '旅游学院',
    language: '中文',
    tags: '-',
    lecturer: 'Yanhua Jin (金燕华), Jialu Xu (徐佳璐)',
    status: '未上架'
  },
  {
    id: '52675',
    name: '智能查询圆桌讨论会',
    cover: 'https://picsum.photos/seed/course3/200/120',
    college: '产品学院',
    language: '中文 英语',
    tags: '-',
    lecturer: 'Weiting Huang (黄伟婷)',
    status: '已上架'
  },
  {
    id: '52674',
    name: '20260226-0228团队游事件后台差评案例分享第二期',
    cover: 'https://picsum.photos/seed/course4/200/120',
    college: '旅游学院',
    language: '中文',
    tags: '-',
    lecturer: 'Yunyun Ye (叶云云)',
    status: '已上架'
  }
];

export const CourseManagement: React.FC = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-blue-600">课程管理</h2>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2">
          <Plus size={16} />
          创建课程
        </button>
      </div>

      <div className="grid grid-cols-4 gap-6 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">课程名称</label>
          <input type="text" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="请填写课程名称" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">课程ID</label>
          <input type="text" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="请填写课程ID" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">学院</label>
          <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
            <option>全部</option>
            <option>C酒服务学院</option>
            <option>旅游学院</option>
            <option>产品学院</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">语言</label>
          <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
            <option>全部</option>
            <option>中文</option>
            <option>英语</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">课程标签</label>
          <input type="text" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">创建人</label>
          <input type="text" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">讲师</label>
          <input type="text" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">更新时间</label>
          <div className="relative">
            <input type="text" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 pr-10" placeholder="开始时间 → 结束时间" />
            <Calendar className="absolute right-3 top-2.5 text-gray-400" size={16} />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
            <label className="text-sm text-gray-700">只看我创建的</label>
            <div className="w-10 h-5 bg-gray-300 rounded-full relative cursor-pointer">
                <div className="w-5 h-5 bg-white rounded-full shadow-sm absolute left-0 top-0 border border-gray-300"></div>
            </div>
        </div>
        <div className="flex gap-3">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md text-sm">查询</button>
            <button className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-6 py-2 rounded-md text-sm">重置</button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="py-4 px-4 font-medium text-gray-600 w-24">课程ID</th>
              <th className="py-4 px-4 font-medium text-gray-600 w-1/3">课程封面&名称</th>
              <th className="py-4 px-4 font-medium text-gray-600">学院</th>
              <th className="py-4 px-4 font-medium text-gray-600">语言</th>
              <th className="py-4 px-4 font-medium text-gray-600">课程标签</th>
              <th className="py-4 px-4 font-medium text-gray-600">讲师</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr key={course.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-4 px-4 text-gray-800">{course.id}</td>
                <td className="py-4 px-4">
                  <div className="flex gap-4">
                    <img src={course.cover} alt={course.name} className="w-24 h-16 object-cover rounded-md" referrerPolicy="no-referrer" />
                    <div>
                        {course.status === '未上架' && (
                            <span className="inline-block bg-gray-200 text-gray-600 text-xs px-2 py-0.5 rounded mb-1 mr-2">未上架</span>
                        )}
                      <div className="font-medium text-gray-800 text-sm mb-1">{course.name}</div>
                      <div className="flex gap-2 text-xs text-gray-400">
                        <span className="hover:text-blue-600 cursor-pointer">预览</span>
                        <span className="border-l border-gray-300 mx-1"></span>
                        <span className="hover:text-blue-600 cursor-pointer">下架</span>
                        <span className="border-l border-gray-300 mx-1"></span>
                        <span className="hover:text-blue-600 cursor-pointer">编辑</span>
                        <span className="border-l border-gray-300 mx-1"></span>
                        <span className="hover:text-red-600 cursor-pointer">删除</span>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4 text-gray-600">{course.college}</td>
                <td className="py-4 px-4 text-gray-600">{course.language}</td>
                <td className="py-4 px-4 text-gray-600">{course.tags}</td>
                <td className="py-4 px-4 text-gray-600 text-sm">{course.lecturer}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
