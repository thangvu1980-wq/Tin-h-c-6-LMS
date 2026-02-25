import React, { useState } from 'react';
import { UserInfo } from '../types';
import { GraduationCap, ArrowRight } from 'lucide-react';

interface LoginViewProps {
  onLogin: (info: UserInfo) => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [className, setClassName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !className.trim()) {
      setError('Vui lòng nhập đầy đủ Họ tên và Lớp.');
      return;
    }
    onLogin({ name: name.trim(), className: className.trim() });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-slate-100">
        <div className="flex flex-col items-center mb-8">
          <div className="p-4 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl shadow-lg mb-4 text-white">
            <GraduationCap size={48} />
          </div>
          <h1 className="text-2xl font-bold text-slate-800 text-center">Chào mừng đến với<br/>LMS Tin Học 6</h1>
          <p className="text-slate-500 mt-2 text-center text-sm">Sách Kết nối tri thức với cuộc sống</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Họ và tên học sinh</label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError('');
              }}
              placeholder="Ví dụ: Nguyễn Văn An"
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Lớp</label>
            <input
              type="text"
              value={className}
              onChange={(e) => {
                setClassName(e.target.value);
                setError('');
              }}
              placeholder="Ví dụ: 6A1"
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
            />
          </div>

          {error && (
            <div className="text-red-500 text-sm bg-red-50 p-3 rounded-lg flex items-center justify-center">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold py-3.5 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center space-x-2"
          >
            <span>Bắt đầu học ngay</span>
            <ArrowRight size={20} />
          </button>
        </form>
        
        <p className="mt-6 text-xs text-center text-slate-400">
          Hệ thống tự học tích hợp AI hỗ trợ
        </p>
      </div>
    </div>
  );
};

export default LoginView;