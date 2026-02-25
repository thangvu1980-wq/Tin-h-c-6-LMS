import React, { useState, useEffect } from 'react';
import { storageService } from '../services/storageService';
import { StudentRecord } from '../types';
import { Download, Search, LogOut, Trash2, Users } from 'lucide-react';
import { CURRICULUM } from '../constants';

interface AdminDashboardProps {
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const data = storageService.getAllRecords();
    // Sort by last active desc
    setStudents(data.sort((a, b) => b.lastActive - a.lastActive));
  }, []);

  const handleDownload = () => {
    const csvData = storageService.exportToCSV();
    const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `BaoCao_LMS_TinHoc6_${new Date().toLocaleDateString('vi-VN').replace(/\//g, '-')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleClearData = () => {
    if (window.confirm("CẢNH BÁO: Hành động này sẽ xóa toàn bộ dữ liệu học tập của tất cả học sinh trên máy này. Bạn có chắc chắn không?")) {
      localStorage.removeItem('tinhoc6_db_students');
      setStudents([]);
    }
  };

  const filteredStudents = students.filter(s => 
    s.userInfo.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.userInfo.className.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalLessons = CURRICULUM.reduce((acc, ch) => acc + ch.lessons.length, 0);

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl">
              <Users size={32} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800">Quản Trị Hệ Thống</h1>
              <p className="text-slate-500">Thống kê dữ liệu người học</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button 
              onClick={handleDownload}
              className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-sm font-medium"
            >
              <Download size={18} />
              <span>Xuất Excel/CSV</span>
            </button>
            <button 
              onClick={onLogout}
              className="flex items-center space-x-2 px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors font-medium"
            >
              <LogOut size={18} />
              <span>Thoát</span>
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <p className="text-slate-500 text-sm font-medium">Tổng số học sinh</p>
            <p className="text-3xl font-bold text-indigo-600 mt-2">{students.length}</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <p className="text-slate-500 text-sm font-medium">Lượt truy cập hôm nay</p>
            <p className="text-3xl font-bold text-green-600 mt-2">
              {students.filter(s => new Date(s.lastActive).toDateString() === new Date().toDateString()).length}
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
             <p className="text-slate-500 text-sm font-medium">Dữ liệu</p>
             <button onClick={handleClearData} className="text-red-500 text-sm hover:underline mt-2 flex items-center gap-1">
               <Trash2 size={14}/> Xóa toàn bộ dữ liệu
             </button>
          </div>
        </div>

        {/* Table Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
            <h3 className="text-lg font-bold text-slate-800">Danh sách học sinh</h3>
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Tìm tên hoặc lớp..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50 text-slate-600 text-xs uppercase tracking-wider font-semibold">
                <tr>
                  <th className="px-6 py-4">Học sinh</th>
                  <th className="px-6 py-4">Lớp</th>
                  <th className="px-6 py-4">Tiến độ</th>
                  <th className="px-6 py-4">Điểm TB Quiz</th>
                  <th className="px-6 py-4">Hoạt động gần nhất</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-slate-100">
                {filteredStudents.length > 0 ? (
                  filteredStudents.map((student) => {
                    const completed = student.progress.completedLessons.length;
                    const percent = Math.round((completed / totalLessons) * 100);
                    const scores = Object.values(student.progress.quizScores) as number[];
                    const avg = scores.length > 0 ? Math.round(scores.reduce((a,b)=>a+b,0)/scores.length) : 0;
                    
                    return (
                      <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4 font-medium text-slate-900">{student.userInfo.name}</td>
                        <td className="px-6 py-4 text-slate-600">
                          <span className="bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs font-bold">{student.userInfo.className}</span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div className="h-full bg-blue-500 rounded-full" style={{width: `${percent}%`}}></div>
                            </div>
                            <span className="text-xs text-slate-500">{percent}%</span>
                          </div>
                          <span className="text-xs text-slate-400">{completed}/{totalLessons} bài</span>
                        </td>
                        <td className="px-6 py-4">
                          {scores.length > 0 ? (
                            <span className={`font-bold ${avg >= 80 ? 'text-green-600' : avg >= 50 ? 'text-orange-500' : 'text-red-500'}`}>
                              {avg}
                            </span>
                          ) : (
                            <span className="text-slate-400">-</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-slate-500 text-xs">
                          {new Date(student.lastActive).toLocaleString('vi-VN')}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                      Không tìm thấy dữ liệu phù hợp.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;