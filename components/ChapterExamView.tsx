import React, { useState } from 'react';
import { Exam, ExamQuestionType, UserInfo } from '../types';
import { gradeExamEssay } from '../services/geminiService';
import { Clock, AlertCircle, CheckCircle, XCircle, FileText, Send, ChevronRight, Download } from 'lucide-react';

interface ChapterExamViewProps {
  exam: Exam;
  userInfo: UserInfo;
  onComplete: (score: number) => void; // Pass final score back to App
  hasNextChapter?: boolean;
}

const ChapterExamView: React.FC<ChapterExamViewProps> = ({ exam, userInfo, onComplete, hasNextChapter }) => {
  // State for storing answers.
  // MCQ: questionId -> optionIndex
  // True/False: questionId_subId -> boolean
  // Essay: questionId -> string text
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [gradingResults, setGradingResults] = useState<Record<string, {score: number, feedback?: string}>>({});
  const [totalScore, setTotalScore] = useState(0);

  const handleMcqChange = (qId: string, optionIdx: number) => {
    if (isFinished) return;
    setAnswers(prev => ({ ...prev, [qId]: optionIdx }));
  };

  const handleTrueFalseChange = (subId: string, value: boolean) => {
    if (isFinished) return;
    setAnswers(prev => ({ ...prev, [subId]: value }));
  };

  const handleEssayChange = (qId: string, text: string) => {
    if (isFinished) return;
    setAnswers(prev => ({ ...prev, [qId]: text }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    let scoreSum = 0;
    const results: Record<string, {score: number, feedback?: string}> = {};

    // 1. Grade MCQ and True/False locally
    exam.questions.forEach(q => {
      if (q.type === ExamQuestionType.MULTIPLE_CHOICE) {
        const userAns = answers[q.id];
        const isCorrect = userAns === q.correctAnswer;
        const pts = isCorrect ? q.points : 0;
        scoreSum += pts;
        results[q.id] = { score: pts };
      } 
      else if (q.type === ExamQuestionType.TRUE_FALSE) {
        let qScore = 0;
        // Each subquestion is worth points/4 usually, or based on specific logic.
        // User prompt said "mỗi ý đúng 0.25", and usually a question has 4 lines -> 1 point total.
        const pointPerSub = 0.25; 
        
        q.subQuestions?.forEach(sub => {
          const userAns = answers[sub.id];
          if (userAns === sub.isCorrect) {
            qScore += pointPerSub;
            scoreSum += pointPerSub;
          }
          results[sub.id] = { score: userAns === sub.isCorrect ? pointPerSub : 0 };
        });
      }
    });

    // 2. Grade Essay via AI
    const essayPromises = exam.questions
      .filter(q => q.type === ExamQuestionType.ESSAY)
      .map(async (q) => {
        const studentText = answers[q.id] || "";
        if (!studentText.trim()) {
          results[q.id] = { score: 0, feedback: "Không có bài làm." };
          return;
        }
        
        const grading = await gradeExamEssay(q.questionText, studentText, q.sampleAnswer);
        // Normalize AI score (0-10) to Question Points
        const weightedScore = (grading.score / 10) * q.points;
        const finalQScore = Math.round(weightedScore * 100) / 100; // Round to 2 decimals
        
        scoreSum += finalQScore;
        results[q.id] = { score: finalQScore, feedback: grading.feedback };
      });

    await Promise.all(essayPromises);

    const finalTotal = Math.min(10, Math.round(scoreSum * 100) / 100);
    setTotalScore(finalTotal);
    setGradingResults(results);
    setIsFinished(true);
    setIsSubmitting(false);
    onComplete(finalTotal);
  };

  if (isFinished) {
    return (
      <div className="max-w-4xl mx-auto p-6 animate-fade-in space-y-8">
        <div className="bg-white rounded-2xl p-8 shadow-lg text-center border border-slate-200">
           <div className={`mx-auto w-24 h-24 flex items-center justify-center rounded-full mb-4 ${totalScore >= 5 ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
             <span className="text-4xl font-bold">{totalScore}</span>
           </div>
           <h2 className="text-2xl font-bold text-slate-800">Kết quả bài kiểm tra</h2>
           <p className="text-slate-500">{exam.title}</p>
           
           <div className="mt-4 p-3 bg-blue-50 text-blue-700 rounded-xl text-sm font-medium animate-pulse">
             {hasNextChapter 
               ? "Hệ thống sẽ tự động chuyển sang chủ đề tiếp theo trong 5 giây..." 
               : "Chúc mừng em đã hoàn thành chương trình học! Quay lại bảng điều khiển trong 5 giây..."}
           </div>

           <div className="mt-8 text-left space-y-6">
             <h3 className="text-lg font-bold border-b pb-2">Chi tiết đánh giá</h3>
             {exam.questions.map((q, idx) => (
               <div key={q.id} className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                 <div className="flex justify-between items-start mb-2">
                   <span className="font-bold text-slate-700">Câu {idx + 1} <span className="text-xs font-normal bg-slate-200 px-2 py-0.5 rounded text-slate-600 ml-2">{q.level}</span></span>
                   <span className="font-bold text-blue-600">
                     {q.type === ExamQuestionType.ESSAY 
                       ? `${gradingResults[q.id]?.score || 0}/${q.points}` 
                       : q.type === ExamQuestionType.TRUE_FALSE 
                         ? `${q.subQuestions?.reduce((acc, sub) => acc + (gradingResults[sub.id]?.score || 0), 0)}/${q.points}`
                         : `${gradingResults[q.id]?.score || 0}/${q.points}`
                     } đ
                   </span>
                 </div>
                 <p className="text-slate-600 mb-2">{q.questionText}</p>
                 
                 {q.type === ExamQuestionType.ESSAY && (
                   <div className="bg-white p-3 rounded border border-indigo-100 mt-2">
                     <p className="text-sm font-semibold text-indigo-700">Nhận xét của AI:</p>
                     <p className="text-sm text-slate-600">{gradingResults[q.id]?.feedback}</p>
                   </div>
                 )}
                 {q.type === ExamQuestionType.MULTIPLE_CHOICE && (
                   <div className="text-sm">
                      {answers[q.id] === q.correctAnswer 
                        ? <span className="text-green-600 flex items-center gap-1"><CheckCircle size={14}/> Đúng</span> 
                        : <span className="text-red-600 flex items-center gap-1"><XCircle size={14}/> Sai. Đáp án đúng là: {q.options?.[q.correctAnswer || 0]}</span>
                      }
                   </div>
                 )}
               </div>
             ))}
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 space-y-8 pb-24">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex justify-between items-center sticky top-4 z-10">
        <div>
          <h1 className="text-xl font-bold text-slate-800">{exam.title}</h1>
          <p className="text-sm text-slate-500">Thời gian: {exam.durationMinutes} phút</p>
        </div>
        <div className="flex items-center space-x-2 text-orange-600 bg-orange-50 px-3 py-1.5 rounded-full font-medium text-sm">
          <Clock size={16} />
          <span>Đang làm bài</span>
        </div>
      </div>

      <div className="space-y-8">
        {/* PART 1: MCQ & TRUE/FALSE */}
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-lg font-bold text-blue-800 border-b border-blue-100 pb-3 mb-6">PHẦN I: TRẮC NGHIỆM (7.0 điểm)</h2>
          <div className="space-y-8">
            {exam.questions.filter(q => q.type !== ExamQuestionType.ESSAY).map((q, idx) => (
              <div key={q.id} className="space-y-3">
                 <div className="flex items-start gap-2">
                    <span className="bg-slate-100 text-slate-700 font-bold px-2.5 py-0.5 rounded text-sm shrink-0">Câu {idx + 1}</span>
                    <div>
                      <p className="font-medium text-slate-800">{q.questionText}</p>
                      <span className="text-xs text-slate-400">({q.points} điểm) - {q.level}</span>
                    </div>
                 </div>

                 {q.type === ExamQuestionType.MULTIPLE_CHOICE && (
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-3 ml-0 md:ml-10">
                     {q.options?.map((opt, oIdx) => (
                       <label key={oIdx} className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all ${answers[q.id] === oIdx ? 'bg-blue-50 border-blue-500 ring-1 ring-blue-500' : 'bg-white border-slate-200 hover:bg-slate-50'}`}>
                         <input 
                           type="radio" 
                           name={q.id} 
                           checked={answers[q.id] === oIdx}
                           onChange={() => handleMcqChange(q.id, oIdx)}
                           className="w-4 h-4 text-blue-600"
                         />
                         <span className="ml-2 text-sm text-slate-700">{opt}</span>
                       </label>
                     ))}
                   </div>
                 )}

                 {q.type === ExamQuestionType.TRUE_FALSE && (
                   <div className="ml-0 md:ml-10 overflow-x-auto">
                     <table className="w-full text-sm text-left text-slate-600 border border-slate-200 rounded-lg overflow-hidden">
                       <thead className="text-xs text-slate-700 uppercase bg-slate-50">
                         <tr>
                           <th className="px-4 py-2 w-full">Nội dung</th>
                           <th className="px-4 py-2 text-center w-20">Đúng</th>
                           <th className="px-4 py-2 text-center w-20">Sai</th>
                         </tr>
                       </thead>
                       <tbody>
                         {q.subQuestions?.map(sub => (
                           <tr key={sub.id} className="bg-white border-b hover:bg-slate-50">
                             <td className="px-4 py-3 font-medium text-slate-900">{sub.text}</td>
                             <td className="px-4 py-3 text-center">
                               <input type="radio" name={sub.id} checked={answers[sub.id] === true} onChange={() => handleTrueFalseChange(sub.id, true)} className="w-4 h-4 text-blue-600"/>
                             </td>
                             <td className="px-4 py-3 text-center">
                               <input type="radio" name={sub.id} checked={answers[sub.id] === false} onChange={() => handleTrueFalseChange(sub.id, false)} className="w-4 h-4 text-blue-600"/>
                             </td>
                           </tr>
                         ))}
                       </tbody>
                     </table>
                     <p className="text-xs text-slate-400 mt-1 italic">*Mỗi ý đúng được 0.25 điểm</p>
                   </div>
                 )}
              </div>
            ))}
          </div>
        </div>

        {/* PART 2: ESSAY */}
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
           <h2 className="text-lg font-bold text-blue-800 border-b border-blue-100 pb-3 mb-6">PHẦN II: TỰ LUẬN (3.0 điểm)</h2>
           <div className="space-y-8">
             {exam.questions.filter(q => q.type === ExamQuestionType.ESSAY).map((q, idx) => (
               <div key={q.id} className="space-y-3">
                  <div className="flex items-start gap-2">
                     <span className="bg-slate-100 text-slate-700 font-bold px-2.5 py-0.5 rounded text-sm shrink-0">Câu {idx + 1 + exam.questions.filter(qi => qi.type !== ExamQuestionType.ESSAY).length}</span>
                     <div>
                       <p className="font-medium text-slate-800">{q.questionText}</p>
                       <span className="text-xs text-slate-400">({q.points} điểm) - {q.level}</span>
                     </div>
                  </div>
                  <textarea
                    rows={5}
                    placeholder="Nhập câu trả lời của em tại đây..."
                    value={answers[q.id] || ''}
                    onChange={(e) => handleEssayChange(q.id, e.target.value)}
                    className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 text-slate-800"
                  />
               </div>
             ))}
           </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-200 shadow-lg flex justify-end z-20 md:pl-80">
        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all disabled:opacity-70 disabled:scale-100"
        >
          {isSubmitting ? 'Đang chấm bài...' : 'Nộp bài'}
          {!isSubmitting && <Send size={18} />}
        </button>
      </div>
    </div>
  );
};

export default ChapterExamView;