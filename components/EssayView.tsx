import React, { useState, useEffect } from 'react';
import { Lesson, LessonEssay } from '../types';
import { SAMPLE_ESSAYS } from '../constants';
import { gradeExamEssay } from '../services/geminiService';
import { Lightbulb, FileText, ChevronDown, ChevronUp, Send, Loader2, CheckCircle, RefreshCw } from 'lucide-react';

interface EssayViewProps {
  lesson: Lesson;
}

const EssayView: React.FC<EssayViewProps> = ({ lesson }) => {
  const [essays, setEssays] = useState<LessonEssay[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [visibleHints, setVisibleHints] = useState<Record<string, boolean>>({});
  
  // Grading state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGraded, setIsGraded] = useState(false);
  const [gradingResults, setGradingResults] = useState<Record<string, {score: number, feedback: string}>>({});
  const [totalScore, setTotalScore] = useState(0);

  useEffect(() => {
    if (SAMPLE_ESSAYS[lesson.id]) {
      setEssays(SAMPLE_ESSAYS[lesson.id]);
    } else {
      setEssays([]);
    }
    // Reset state when lesson changes
    setAnswers({});
    setVisibleHints({});
    setIsGraded(false);
    setGradingResults({});
    setTotalScore(0);
  }, [lesson.id]);

  const toggleHint = (id: string) => {
    setVisibleHints(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAnswerChange = (id: string, text: string) => {
    if (isGraded) return; // Prevent editing after grading
    setAnswers(prev => ({ ...prev, [id]: text }));
  };

  const handleSubmit = async () => {
    // Validate if at least one answer is provided
    const hasAnswers = Object.values(answers).some((a: string) => a.trim().length > 0);
    if (!hasAnswers) {
      alert("Em hãy trả lời ít nhất một câu hỏi trước khi nộp bài nhé!");
      return;
    }

    // Removed confirmation dialog for smoother experience
    // if (!window.confirm("Em có chắc chắn muốn nộp bài để chấm điểm không?")) return;

    setIsSubmitting(true);
    const results: Record<string, {score: number, feedback: string}> = {};
    let sumScore = 0;

    try {
      // Grade each essay in parallel
      const gradingPromises = essays.map(async (essay) => {
        const studentAnswer = answers[essay.id] || "";
        if (!studentAnswer.trim()) {
          results[essay.id] = { score: 0, feedback: "Em chưa trả lời câu hỏi này." };
          return;
        }

        const result = await gradeExamEssay(essay.question, studentAnswer, essay.sampleAnswer);
        results[essay.id] = result;
        sumScore += result.score;
      });

      await Promise.all(gradingPromises);

      setGradingResults(results);
      // Calculate average score (scale 10)
      const avgScore = essays.length > 0 ? (sumScore / essays.length) : 0;
      setTotalScore(Math.round(avgScore * 10) / 10); // Round to 1 decimal
      setIsGraded(true);

    } catch (error) {
      console.error("Grading error:", error);
      alert("Có lỗi xảy ra khi chấm bài. Em vui lòng kiểm tra kết nối mạng và thử lại.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    if (window.confirm("Làm lại sẽ xóa hết câu trả lời hiện tại. Em có chắc không?")) {
      setAnswers({});
      setIsGraded(false);
      setGradingResults({});
      setTotalScore(0);
    }
  };

  if (essays.length === 0) {
    return (
      <div className="p-8 text-center text-slate-500">
        Hiện chưa có câu hỏi tự luận cho bài học này.
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-24">
      <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-start space-x-3">
        <FileText className="text-blue-600 shrink-0 mt-1" size={20} />
        <div>
          <h3 className="font-bold text-blue-800">Phần Tự Luận</h3>
          <p className="text-sm text-blue-600">
            Hãy suy nghĩ và trả lời các câu hỏi dưới đây. 
            Sau khi nộp bài, AI sẽ chấm điểm và đưa ra nhận xét chi tiết cho em.
          </p>
        </div>
      </div>

      {isGraded && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-green-200 animate-fade-in text-center">
          <p className="text-slate-500 font-medium mb-2">Kết quả chung cuộc</p>
          <div className="text-5xl font-bold text-green-600 mb-2">{totalScore}<span className="text-2xl text-slate-400">/10</span></div>
          <p className="text-sm text-slate-400">Điểm trung bình các câu hỏi</p>
        </div>
      )}

      <div className="space-y-6">
        {essays.map((essay, index) => (
          <div key={essay.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-start space-x-3">
                <span className="bg-slate-100 text-slate-700 font-bold px-2.5 py-0.5 rounded text-sm shrink-0">
                  Câu {index + 1}
                </span>
                <h4 className="font-medium text-slate-800 text-lg leading-relaxed">
                  {essay.question}
                </h4>
              </div>
              {isGraded && (
                <div className={`px-3 py-1 rounded-full text-sm font-bold ${
                  (gradingResults[essay.id]?.score || 0) >= 5 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  {gradingResults[essay.id]?.score || 0}/10
                </div>
              )}
            </div>

            <textarea
              rows={4}
              placeholder="Nhập câu trả lời của em..."
              value={answers[essay.id] || ''}
              onChange={(e) => handleAnswerChange(essay.id, e.target.value)}
              disabled={isGraded || isSubmitting}
              className={`w-full p-4 rounded-xl border focus:outline-none focus:ring-2 transition-all mb-4
                ${isGraded 
                  ? 'bg-slate-50 border-slate-200 text-slate-600' 
                  : 'bg-white border-slate-200 focus:ring-blue-500 text-slate-800'
                }`}
            />

            {isGraded && gradingResults[essay.id] && (
              <div className="mb-4 p-4 bg-indigo-50 rounded-xl border border-indigo-100 text-sm animate-fade-in">
                <p className="font-bold text-indigo-800 mb-1 flex items-center gap-2">
                  <BotIcon size={16}/> Nhận xét của AI:
                </p>
                <p className="text-indigo-900 leading-relaxed">
                  {gradingResults[essay.id].feedback}
                </p>
              </div>
            )}

            <div className="border-t border-slate-100 pt-3">
              <button
                onClick={() => toggleHint(essay.id)}
                className="flex items-center space-x-2 text-sm font-medium text-orange-600 hover:text-orange-700 transition-colors"
              >
                <Lightbulb size={16} />
                <span>{visibleHints[essay.id] ? 'Ẩn gợi ý' : 'Xem gợi ý'}</span>
                {visibleHints[essay.id] ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>

              {visibleHints[essay.id] && (
                <div className="mt-3 p-4 bg-orange-50 rounded-xl border border-orange-100 text-slate-700 text-sm animate-fade-in">
                  <span className="font-bold text-orange-800">Gợi ý: </span>
                  {essay.hint}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-200 shadow-lg flex justify-end z-20 md:pl-80">
        {!isGraded ? (
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all disabled:opacity-70 disabled:scale-100"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                <span>Đang chấm bài...</span>
              </>
            ) : (
              <>
                <span>Nộp bài</span>
                <Send size={18} />
              </>
            )}
          </button>
        ) : (
          <button
            onClick={handleReset}
            className="flex items-center space-x-2 bg-white text-slate-700 border border-slate-300 px-8 py-3 rounded-full font-bold shadow-sm hover:bg-slate-50 transition-all"
          >
            <RefreshCw size={18} />
            <span>Làm lại</span>
          </button>
        )}
      </div>
    </div>
  );
};

const BotIcon = ({size}: {size: number}) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>
);

export default EssayView;
