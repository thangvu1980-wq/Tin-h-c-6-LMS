import React, { useState, useEffect } from 'react';
import { QuizQuestion, Lesson, UserInfo } from '../types';
import { generateLessonQuiz } from '../services/geminiService';
import { SAMPLE_QUIZ } from '../constants';
import { CheckCircle, XCircle, RefreshCw, Loader2, ArrowRight, Mail, Download } from 'lucide-react';

interface QuizViewProps {
  lesson: Lesson;
  onComplete: (score: number) => void;
  userInfo: UserInfo;
}

const QuizView: React.FC<QuizViewProps> = ({ lesson, onComplete, userInfo }) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [history, setHistory] = useState<{questionId: string, isCorrect: boolean}[]>([]);

  useEffect(() => {
    loadQuiz();
  }, [lesson.id]);

  const loadQuiz = async () => {
    setLoading(true);
    setQuizFinished(false);
    setCurrentQIndex(0);
    setScore(0);
    setHistory([]);
    
    // Try to get hardcoded quiz first for speed, else generate with AI
    if (SAMPLE_QUIZ[lesson.id]) {
      setQuestions(SAMPLE_QUIZ[lesson.id]);
      setLoading(false);
    } else {
      try {
        const aiQuestions = await generateLessonQuiz(lesson.content);
        if (aiQuestions.length > 0) {
          setQuestions(aiQuestions);
        } else {
          // Fallback if AI fails
           setQuestions(SAMPLE_QUIZ['l1']); // Just using l1 as generic fallback for demo
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleAnswer = (optionIndex: number) => {
    setSelectedOption(optionIndex);
    setShowResult(true);
    
    const isCorrect = optionIndex === questions[currentQIndex].correctAnswer;
    if (isCorrect) {
      setScore(s => s + 1);
    }
    setHistory([...history, { questionId: questions[currentQIndex].id, isCorrect }]);
  };

  const nextQuestion = () => {
    if (currentQIndex < questions.length - 1) {
      setCurrentQIndex(prev => prev + 1);
      setSelectedOption(null);
      setShowResult(false);
    } else {
      setQuizFinished(true);
      const finalScore = Math.round(((score + (history[history.length-1].isCorrect ? 1 : 0)) / questions.length) * 100);
      onComplete(finalScore);
    }
  };

  const handleSendResult = () => {
    const teacherEmail = "thang.vu1980@gmail.com";
    const subject = `Kết quả bài học: ${lesson.title} - HS: ${userInfo.name} - Lớp: ${userInfo.className}`;
    const finalPercentage = Math.round((score / questions.length) * 100);
    
    let body = `Kính gửi Thầy/Cô,\n\n`;
    body += `Em là: ${userInfo.name}\n`;
    body += `Lớp: ${userInfo.className}\n\n`;
    body += `Em vừa hoàn thành bài học: "${lesson.title}" trên hệ thống LMS.\n`;
    body += `--------------------------------------------------\n`;
    body += `KẾT QUẢ CHI TIẾT:\n`;
    body += `- Điểm số: ${score}/${questions.length} câu đúng (${finalPercentage}%)\n\n`;
    
    body += `Chi tiết từng câu:\n`;
    questions.forEach((q, idx) => {
        const h = history.find(item => item.questionId === q.id);
        const resultText = h?.isCorrect ? "ĐÚNG" : "SAI";
        body += `Câu ${idx+1}: ${resultText}\n`;
    });
    
    body += `--------------------------------------------------\n`;
    body += `Em xin gửi báo cáo kết quả ạ!`;

    window.location.href = `mailto:${teacherEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleDownloadResult = () => {
    const date = new Date().toLocaleDateString('vi-VN');
    const finalPercentage = Math.round((score / questions.length) * 100);

    let content = `KẾT QUẢ HỌC TẬP - LMS TIN HỌC 6\n`;
    content += `========================================\n\n`;
    content += `Họ và tên: ${userInfo.name}\n`;
    content += `Lớp: ${userInfo.className}\n`;
    content += `Bài học: ${lesson.title}\n`;
    content += `Ngày làm bài: ${date}\n\n`;
    content += `----------------------------------------\n`;
    content += `KẾT QUẢ TỔNG HỢP:\n`;
    content += `Điểm số: ${score}/${questions.length} câu đúng (${finalPercentage}%)\n\n`;
    
    content += `CHI TIẾT BÀI LÀM:\n`;
    questions.forEach((q, idx) => {
        const h = history.find(item => item.questionId === q.id);
        const resultText = h?.isCorrect ? "ĐÚNG" : "SAI";
        content += `Câu ${idx+1}: ${resultText}\n`;
        content += `   Câu hỏi: ${q.question}\n`;
        content += `   Giải thích: ${q.explanation || 'Không có'}\n\n`;
    });
    
    content += `========================================\n`;
    content += `Hệ thống tự học Tin học 6 - Kết nối tri thức`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `KetQua_${userInfo.name.replace(/\s+/g, '_')}_${lesson.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <Loader2 className="animate-spin text-blue-600" size={48} />
        <p className="text-slate-500 font-medium">Gia sư AI đang soạn câu hỏi cho bạn...</p>
      </div>
    );
  }

  if (questions.length === 0) {
    return <div className="p-8 text-center">Không tìm thấy câu hỏi nào.</div>;
  }

  if (quizFinished) {
    const finalPercentage = Math.round((score / questions.length) * 100);
    return (
      <div className="flex flex-col items-center justify-center p-8 space-y-6 animate-fade-in bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className={`p-6 rounded-full ${finalPercentage >= 80 ? 'bg-green-100' : 'bg-orange-100'}`}>
           {finalPercentage >= 80 ? <CheckCircle size={64} className="text-green-600"/> : <Star size={64} className="text-orange-600"/>}
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-800">Hoàn thành!</h2>
          <p className="text-slate-500">Bạn đã trả lời đúng {score}/{questions.length} câu hỏi.</p>
        </div>
        <div className="text-5xl font-bold text-blue-600">{finalPercentage}<span className="text-2xl text-slate-400">/100</span></div>
        
        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3 w-full sm:w-auto">
          <button 
            onClick={handleDownloadResult}
            className="flex items-center justify-center space-x-2 px-6 py-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 duration-200"
          >
            <Download size={20} />
            <span>Tải xuống kết quả</span>
          </button>

          <button 
            onClick={handleSendResult}
            className="flex items-center justify-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-full hover:bg-green-700 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 duration-200"
          >
            <Mail size={20} />
            <span>Gửi email cho GV</span>
          </button>
          
          <button 
            onClick={loadQuiz}
            className="flex items-center justify-center space-x-2 px-6 py-3 bg-white text-slate-600 border border-slate-200 rounded-full hover:bg-slate-50 transition-colors"
          >
            <RefreshCw size={20} />
            <span>Làm lại</span>
          </button>
        </div>
        
        <p className="text-xs text-slate-400 italic mt-2">
          *Tải file kết quả về máy để lưu trữ hoặc gửi email báo cáo cho thầy giáo.
        </p>
      </div>
    );
  }

  const currentQ = questions[currentQIndex];

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-slate-100">
      <div className="flex justify-between items-center mb-6">
        <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Câu hỏi {currentQIndex + 1}/{questions.length}</span>
        <span className="text-xs font-medium text-slate-400">Điểm hiện tại: {score}</span>
      </div>

      <h3 className="text-xl font-semibold text-slate-800 mb-6 leading-relaxed">{currentQ.question}</h3>

      <div className="space-y-3">
        {currentQ.options.map((opt, idx) => {
          let stateStyles = "border-slate-200 hover:border-blue-400 hover:bg-blue-50";
          if (showResult) {
            if (idx === currentQ.correctAnswer) stateStyles = "border-green-500 bg-green-50 text-green-800";
            else if (idx === selectedOption) stateStyles = "border-red-300 bg-red-50 text-red-800";
            else stateStyles = "border-slate-100 text-slate-400 opacity-50";
          }
          
          return (
            <button
              key={idx}
              disabled={showResult}
              onClick={() => handleAnswer(idx)}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 font-medium ${stateStyles}`}
            >
              <div className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm font-bold border ${
                  showResult && idx === currentQ.correctAnswer ? 'bg-green-500 border-green-500 text-white' : 
                  showResult && idx === selectedOption ? 'bg-red-500 border-red-500 text-white' : 
                  'bg-white border-slate-300 text-slate-500'
                }`}>
                  {String.fromCharCode(65 + idx)}
                </div>
                {opt}
              </div>
            </button>
          )
        })}
      </div>

      {showResult && (
        <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-slate-200 animate-fade-in">
          <div className="flex items-start space-x-3">
             <div className="mt-1">
               {selectedOption === currentQ.correctAnswer 
                 ? <CheckCircle className="text-green-500" size={20} />
                 : <XCircle className="text-red-500" size={20} />
               }
             </div>
             <div>
               <p className="font-semibold text-slate-800 mb-1">
                 {selectedOption === currentQ.correctAnswer ? 'Chính xác!' : 'Chưa đúng rồi.'}
               </p>
               <p className="text-slate-600 text-sm">{currentQ.explanation}</p>
             </div>
          </div>
          <div className="mt-4 flex justify-end">
            <button 
              onClick={nextQuestion}
              className="flex items-center space-x-2 px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
            >
              <span>Tiếp tục</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Simple Star Icon component for this file
const Star = ({size, className}: {size:number, className:string}) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
);

export default QuizView;