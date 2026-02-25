import React from 'react';
import { CURRICULUM } from '../constants';
import { UserProgress, UserInfo } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';
import { BookOpen, Award, Star, Mail, LogOut, Download } from 'lucide-react';

interface DashboardProps {
  progress: UserProgress;
  userInfo: UserInfo;
  onNavigate: (lessonId: string) => void;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ progress, userInfo, onNavigate, onLogout }) => {
  // Calculate stats
  const totalLessons = CURRICULUM.reduce((acc, ch) => acc + ch.lessons.length, 0);
  const completedCount = progress.completedLessons.length;
  const progressPercentage = Math.round((completedCount / totalLessons) * 100);

  // Calculate average score safely
  const scores = Object.values(progress.quizScores) as number[];
  const totalScore = scores.reduce((sum, score) => sum + score, 0);
  const averageScore = scores.length > 0 ? Math.round(totalScore / scores.length) : 0;

  // Prepare chart data
  const chartData = CURRICULUM.map(chapter => {
    let chapterScore = 0;
    let attempted = 0;
    chapter.lessons.forEach(l => {
      if (progress.quizScores[l.id] !== undefined) {
        chapterScore += progress.quizScores[l.id];
        attempted++;
      }
    });
    const avg = attempted > 0 ? Math.round(chapterScore / attempted) : 0;
    return {
      name: chapter.id.toUpperCase(),
      fullName: chapter.title,
      score: avg,
    };
  });

  const handleSendReport = () => {
    const teacherEmail = "thang.vu1980@gmail.com";
    const subject = `Báo cáo kết quả học tập Tin học 6 - ${userInfo.name} - Lớp ${userInfo.className}`;
    
    let body = `Kính gửi Thầy/Cô,\n\n`;
    body += `Em là: ${userInfo.name}\n`;
    body += `Lớp: ${userInfo.className}\n\n`;
    body += `Em xin gửi báo cáo tiến độ học tập môn Tin học 6 trên hệ thống LMS:\n`;
    body += `--------------------------------------------------\n`;
    body += `- Số bài đã hoàn thành: ${completedCount}/${totalLessons} bài (${progressPercentage}%)\n`;
    body += `- Điểm trắc nghiệm trung bình: ${averageScore}/100 điểm\n\n`;
    
    body += `Chi tiết điểm số theo từng bài:\n`;
    CURRICULUM.forEach(ch => {
      ch.lessons.forEach(l => {
        if (progress.quizScores[l.id] !== undefined) {
          body += `+ ${l.title}: ${progress.quizScores[l.id]} điểm\n`;
        }
      });
    });
    
    body += `\n--------------------------------------------------\n`;
    body += `Em xin cảm ơn Thầy/Cô ạ!`;

    const mailtoLink = `mailto:${teacherEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
  };

  const handleDownloadReport = () => {
    const date = new Date().toLocaleDateString('vi-VN');
    
    let content = `BÁO CÁO TIẾN ĐỘ HỌC TẬP - LMS TIN HỌC 6\n`;
    content += `========================================\n\n`;
    content += `Họ và tên: ${userInfo.name}\n`;
    content += `Lớp: ${userInfo.className}\n`;
    content += `Ngày xuất báo cáo: ${date}\n\n`;
    
    content += `TỔNG QUAN:\n`;
    content += `- Số bài đã hoàn thành: ${completedCount}/${totalLessons} bài (${progressPercentage}%)\n`;
    content += `- Điểm trắc nghiệm trung bình: ${averageScore}/100 điểm\n\n`;
    
    content += `CHI TIẾT ĐIỂM SỐ:\n`;
    CURRICULUM.forEach(ch => {
      content += `\n${ch.title}\n`;
      ch.lessons.forEach(l => {
        if (progress.quizScores[l.id] !== undefined) {
          content += `  + ${l.title}: ${progress.quizScores[l.id]} điểm\n`;
        } else {
          content += `  + ${l.title}: Chưa học\n`;
        }
      });
    });
    
    content += `\n========================================\n`;
    content += `Hệ thống tự học Tin học 6 - Kết nối tri thức`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `BaoCao_${userInfo.name.replace(/\s+/g, '_')}_${date.replace(/\//g, '-')}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8 animate-fade-in">
      {/* Welcome & User Info */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Xin chào, {userInfo.name}! 👋</h2>
          <p className="text-slate-500">Học sinh lớp <span className="font-semibold text-blue-600">{userInfo.className}</span></p>
        </div>
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 mt-4 md:mt-0">
          <button 
            onClick={handleDownloadReport}
            className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm font-medium text-sm"
          >
            <Download size={16} />
            <span>Tải báo cáo</span>
          </button>
          <button 
            onClick={handleSendReport}
            className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-sm font-medium text-sm"
          >
            <Mail size={16} />
            <span>Gửi báo cáo cho GV</span>
          </button>
          <button 
            onClick={onLogout}
            className="flex items-center space-x-2 px-4 py-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition-colors font-medium text-sm"
          >
            <LogOut size={16} />
            <span>Đăng xuất</span>
          </button>
        </div>
      </div>

      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg flex items-center space-x-4">
          <div className="p-3 bg-white/20 rounded-full">
            <BookOpen size={32} />
          </div>
          <div>
            <p className="text-blue-100 text-sm font-medium">Tiến độ học tập</p>
            <h3 className="text-3xl font-bold">{progressPercentage}%</h3>
            <p className="text-xs text-blue-100 mt-1">{completedCount}/{totalLessons} bài học</p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-400 to-orange-500 rounded-2xl p-6 text-white shadow-lg flex items-center space-x-4">
          <div className="p-3 bg-white/20 rounded-full">
            <Award size={32} />
          </div>
          <div>
            <p className="text-orange-100 text-sm font-medium">Điểm trung bình</p>
            <h3 className="text-3xl font-bold">
              {averageScore}
            </h3>
            <p className="text-xs text-orange-100 mt-1">Trên thang điểm 100</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 text-slate-800 shadow-md border border-slate-100 flex items-center space-x-4">
          <div className="p-3 bg-yellow-100 text-yellow-600 rounded-full">
            <Star size={32} />
          </div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Thành tích</p>
            <h3 className="text-lg font-bold">Học sinh chăm chỉ</h3>
            <p className="text-xs text-slate-400 mt-1">Tiếp tục cố gắng nhé!</p>
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold text-slate-800 mb-6">Kết quả trắc nghiệm theo chủ đề</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{fill: '#64748b'}} axisLine={false} tickLine={false} />
              <YAxis tick={{fill: '#64748b'}} axisLine={false} tickLine={false} domain={[0, 100]} />
              <Tooltip 
                cursor={{fill: '#f1f5f9'}}
                contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
              />
              <Bar dataKey="score" radius={[4, 4, 0, 0]} barSize={40}>
                 {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.score >= 80 ? '#22c55e' : entry.score >= 50 ? '#f59e0b' : '#ef4444'} />
                  ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity / Next Up */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-800">Tiếp tục học</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           {CURRICULUM.map(ch => 
             ch.lessons.map(l => {
               const isCompleted = progress.completedLessons.includes(l.id);
               const score = progress.quizScores[l.id];
               return (
                 <button 
                  key={l.id}
                  onClick={() => onNavigate(l.id)}
                  className={`flex items-center justify-between p-4 rounded-xl border transition-all hover:shadow-md text-left
                    ${isCompleted ? 'bg-blue-50 border-blue-200' : 'bg-white border-slate-200'}
                  `}
                 >
                   <div>
                     <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{ch.title.split(':')[0]}</span>
                     <h4 className="font-bold text-slate-800">{l.title}</h4>
                   </div>
                   <div className="text-right">
                     {score !== undefined ? (
                       <span className={`inline-block px-2 py-1 rounded-md text-xs font-bold ${score >= 80 ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                         {score} điểm
                       </span>
                     ) : (
                        isCompleted ? <span className="text-blue-600 text-sm font-medium">Đã học</span> : <span className="text-slate-400 text-sm">Chưa học</span>
                     )}
                   </div>
                 </button>
               )
             })
           ).flat().slice(0, 4)}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;