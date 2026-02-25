import React, { useState, useEffect } from 'react';
import { CURRICULUM, SAMPLE_EXAMS } from './constants';
import { Lesson, ViewState, UserProgress, UserInfo } from './types';
import Dashboard from './components/Dashboard';
import QuizView from './components/QuizView';
import ChapterExamView from './components/ChapterExamView';
import AITutor from './components/AITutor';
import LoginView from './components/LoginView';
import VideoPlayer from './components/VideoPlayer';
import AdminDashboard from './components/AdminDashboard';
import { storageService } from './services/storageService';
import { generateInfographic } from './services/geminiService';
import EssayView from './components/EssayView';
import { 
  Menu, Book, CheckCircle, ChevronRight, PlayCircle, 
  LayoutDashboard, Bot, ChevronDown, GraduationCap, Image, Sparkles, Loader2, ArrowRight, FileText, PenTool
} from 'lucide-react';

const App = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);
  const [currentLessonId, setCurrentLessonId] = useState<string | null>(null);
  const [currentChapterExamId, setCurrentChapterExamId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({});
  
  // AI Tutor State
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [isAiExpanded, setIsAiExpanded] = useState(false);

  // Generated Images State (Persisted)
  const [generatedImages, setGeneratedImages] = useState<Record<string, string>>(() => {
    const saved = localStorage.getItem('tinhoc6_generated_images');
    return saved ? JSON.parse(saved) : {};
  });
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  // User Info & Auth State
  const [userInfo, setUserInfo] = useState<UserInfo | null>(() => {
    const saved = localStorage.getItem('tinhoc6_user_info');
    return saved ? JSON.parse(saved) : null;
  });

  // User Progress State
  // Initial state is empty, it will be loaded in handleLogin or useEffect if user exists
  const [progress, setProgress] = useState<UserProgress>({ completedLessons: [], quizScores: {}, examScores: {} });

  // Load progress on initial mount if user exists
  useEffect(() => {
    if (userInfo) {
      if (userInfo.name.toLowerCase() === 'admin') {
        setCurrentView(ViewState.ADMIN);
      } else {
        const savedProgress = storageService.getStudentProgress(userInfo);
        setProgress(savedProgress);
      }
    }
  }, []);

  // Save progress whenever it changes (and user is logged in and not admin)
  useEffect(() => {
    if (userInfo && userInfo.name.toLowerCase() !== 'admin') {
      storageService.saveStudentProgress(userInfo, progress);
      // Also sync to the old 'tinhoc6_progress' key for simple backward compatibility/current session
      localStorage.setItem('tinhoc6_progress', JSON.stringify(progress));
    }
  }, [progress, userInfo]);

  useEffect(() => {
    localStorage.setItem('tinhoc6_generated_images', JSON.stringify(generatedImages));
  }, [generatedImages]);

  useEffect(() => {
    if (userInfo) {
      localStorage.setItem('tinhoc6_user_info', JSON.stringify(userInfo));
    } else {
      localStorage.removeItem('tinhoc6_user_info');
    }
  }, [userInfo]);

  // Expand chapter of current lesson automatically
  useEffect(() => {
    if (currentLessonId) {
      const chapter = CURRICULUM.find(c => c.lessons.some(l => l.id === currentLessonId));
      if (chapter) {
        setExpandedChapters(prev => ({ ...prev, [chapter.id]: true }));
      }
    }
  }, [currentLessonId]);

  const handleLogin = (info: UserInfo) => {
    setUserInfo(info);
    
    // Check for Admin Login
    if (info.name.trim().toLowerCase() === 'admin') {
      setCurrentView(ViewState.ADMIN);
    } else {
      // Load specific student data from "Database"
      const studentProgress = storageService.getStudentProgress(info);
      setProgress(studentProgress);
      setCurrentView(ViewState.DASHBOARD);
    }
  };

  const handleLogout = () => {
    // If logging out, we just clear current user state. Data is already saved in storageService.
    setUserInfo(null);
    setCurrentView(ViewState.DASHBOARD);
    setProgress({ completedLessons: [], quizScores: {}, examScores: {} });
  };

  const currentLesson = currentLessonId 
    ? CURRICULUM.flatMap(c => c.lessons).find(l => l.id === currentLessonId) 
    : null;

  const currentExam = currentChapterExamId ? SAMPLE_EXAMS[currentChapterExamId] : null;

  const handleCompleteLesson = () => {
    if (currentLessonId && !progress.completedLessons.includes(currentLessonId)) {
      setProgress(prev => ({
        ...prev,
        completedLessons: [...prev.completedLessons, currentLessonId]
      }));
    }
    setCurrentView(ViewState.QUIZ);
  };

  const handleQuizComplete = (score: number) => {
    if (currentLessonId) {
      setProgress(prev => ({
        ...prev,
        quizScores: {
          ...prev.quizScores,
          [currentLessonId]: Math.max(prev.quizScores[currentLessonId] || 0, score)
        }
      }));
    }
  };

  const handleExamComplete = (score: number) => {
    if (currentChapterExamId) {
      setProgress(prev => ({
        ...prev,
        examScores: {
          ...prev.examScores,
          [currentChapterExamId]: Math.max(prev.examScores?.[currentChapterExamId] || 0, score)
        }
      }));

      // Find next chapter for automatic transition
      const currentChapterIndex = CURRICULUM.findIndex(c => c.id === currentChapterExamId);
      if (currentChapterIndex !== -1 && currentChapterIndex < CURRICULUM.length - 1) {
        const nextChapter = CURRICULUM[currentChapterIndex + 1];
        // Automatically transition after 5 seconds so they can see the score
        setTimeout(() => {
          // We use a functional update or check current state to avoid navigating if user already moved
          setCurrentView(prevView => {
            if (prevView === ViewState.CHAPTER_EXAM) {
              navigateToLesson(nextChapter.lessons[0].id);
            }
            return prevView;
          });
        }, 5000);
      } else if (currentChapterIndex === CURRICULUM.length - 1) {
        // Last chapter, go back to dashboard after delay
        setTimeout(() => {
          setCurrentView(prevView => {
            if (prevView === ViewState.CHAPTER_EXAM) {
              setCurrentView(ViewState.DASHBOARD);
            }
            return prevView;
          });
        }, 5000);
      }
    }
  };

  const toggleChapter = (chapterId: string) => {
    setExpandedChapters(prev => ({ ...prev, [chapterId]: !prev[chapterId] }));
  };

  const navigateToLesson = (lessonId: string) => {
    setCurrentLessonId(lessonId);
    setCurrentChapterExamId(null);
    setCurrentView(ViewState.LESSON);
    // On mobile, close sidebar after selection
    if (window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }
  };

  const navigateToExam = (chapterId: string) => {
    const examKey = `ch${chapterId.replace('ch', '')}`; 
    if (SAMPLE_EXAMS[chapterId]) {
      setCurrentChapterExamId(chapterId);
      setCurrentLessonId(null);
      setCurrentView(ViewState.CHAPTER_EXAM);
      if (window.innerWidth < 768) setIsSidebarOpen(false);
    } else {
      alert("Chưa có bài kiểm tra cho chủ đề này.");
    }
  };

  const handleGenerateInfographic = async () => {
    if (!currentLesson) return;
    
    setIsGeneratingImage(true);
    try {
      const imageUrl = await generateInfographic(currentLesson.title, currentLesson.description);
      if (imageUrl) {
        setGeneratedImages(prev => ({...prev, [currentLesson.id]: imageUrl}));
      }
    } catch (error) {
      console.error("Failed to generate image", error);
    } finally {
      setIsGeneratingImage(false);
    }
  };

  // Render Login View if no user info
  if (!userInfo) {
    return <LoginView onLogin={handleLogin} />;
  }

  // Render Admin View
  if (currentView === ViewState.ADMIN) {
    return <AdminDashboard onLogout={handleLogout} />;
  }

  const activeImage = currentLesson ? (generatedImages[currentLesson.id] || currentLesson.infographicUrl) : null;

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden text-slate-900 font-sans">
      
      {/* Sidebar */}
      <aside 
        className={`${isSidebarOpen ? 'w-80 translate-x-0' : 'w-80 -translate-x-full md:w-0 md:translate-x-0'} 
        fixed md:relative inset-y-0 left-0 z-30 bg-white border-r border-slate-200 transition-all duration-300 ease-in-out flex flex-col shadow-xl md:shadow-none`}
      >
        <div className="p-5 border-b border-slate-100 flex items-center space-x-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white">
          <div className="p-2 bg-white/20 rounded-lg">
            <GraduationCap size={24} />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">Tin Học 6</h1>
            <p className="text-xs text-orange-100 opacity-90">Kết nối tri thức</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="px-4 py-2 bg-slate-50 rounded-lg border border-slate-100 mb-2">
             <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1">Học sinh</p>
             <p className="font-bold text-slate-800 truncate">{userInfo.name}</p>
             <p className="text-xs text-slate-500">Lớp: {userInfo.className}</p>
          </div>

          <button 
            onClick={() => setCurrentView(ViewState.DASHBOARD)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all font-medium
              ${currentView === ViewState.DASHBOARD 
                ? 'bg-blue-50 text-blue-700' 
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
          >
            <LayoutDashboard size={20} />
            <span>Tổng quan</span>
          </button>

          <div className="space-y-1">
            <p className="px-4 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Chương trình học</p>
            {CURRICULUM.map(chapter => (
              <div key={chapter.id} className="space-y-1">
                <button 
                  onClick={() => toggleChapter(chapter.id)}
                  className="w-full flex items-center justify-between px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-orange-600 rounded-lg hover:bg-orange-50 transition-colors text-left group"
                >
                  <span className="line-clamp-1 flex-1">{chapter.title}</span>
                  <ChevronDown size={16} className={`text-slate-400 transition-transform duration-200 ${expandedChapters[chapter.id] ? 'rotate-180' : ''}`} />
                </button>
                
                {expandedChapters[chapter.id] && (
                  <div className="pl-4 space-y-1 animate-fade-in-down border-l-2 border-slate-100 ml-4 mb-2">
                    {chapter.lessons.map(lesson => {
                      const isActive = currentLessonId === lesson.id && currentView !== ViewState.DASHBOARD;
                      const isCompleted = progress.completedLessons.includes(lesson.id);
                      return (
                        <button
                          key={lesson.id}
                          onClick={() => navigateToLesson(lesson.id)}
                          className={`w-full flex items-center space-x-3 px-4 py-2 text-sm rounded-r-lg transition-all
                            ${isActive 
                              ? 'bg-orange-50 text-orange-700 font-medium border-l-2 border-orange-500 -ml-[2px]' 
                              : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                            }`}
                        >
                          {isCompleted 
                            ? <CheckCircle size={14} className="text-green-500 shrink-0" />
                            : <div className="w-3.5 h-3.5 rounded-full border-2 border-slate-300 shrink-0" />
                          }
                          <span className="truncate">{lesson.title}</span>
                        </button>
                      );
                    })}
                    
                    {/* Chapter Exam Button */}
                    <button
                       onClick={() => navigateToExam(chapter.id)}
                       className={`w-full flex items-center space-x-3 px-4 py-2 text-sm rounded-r-lg transition-all mt-1
                         ${currentView === ViewState.CHAPTER_EXAM && currentChapterExamId === chapter.id
                           ? 'bg-indigo-50 text-indigo-700 font-bold border-l-2 border-indigo-500 -ml-[2px]' 
                           : 'text-indigo-600 hover:bg-indigo-50'
                         }`}
                    >
                      <FileText size={14} className="shrink-0" />
                      <span className="truncate">Kiểm tra cuối chủ đề</span>
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full relative">
        {/* Top Navigation Bar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 shrink-0 z-20">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 rounded-lg hover:bg-slate-100 text-slate-600 focus:outline-none md:hidden"
            >
              <Menu size={24} />
            </button>
            {currentView === ViewState.DASHBOARD ? (
              <h2 className="text-lg font-bold text-slate-800">Bảng thành tích</h2>
            ) : currentView === ViewState.CHAPTER_EXAM ? (
               <div className="flex items-center space-x-2 text-sm text-slate-500">
                 <span className="hidden md:inline">Kiểm tra</span>
                 <ChevronRight size={14} className="hidden md:inline"/>
                 <span className="font-semibold text-slate-800 truncate max-w-[200px] md:max-w-none">
                   {currentExam?.title || "Bài kiểm tra"}
                 </span>
              </div>
            ) : (
              <div className="flex items-center space-x-2 text-sm text-slate-500">
                 <span className="hidden md:inline">Học tập</span>
                 <ChevronRight size={14} className="hidden md:inline"/>
                 <span className="font-semibold text-slate-800 truncate max-w-[200px] md:max-w-none">
                   {currentLesson?.title || "Chi tiết bài học"}
                 </span>
              </div>
            )}
          </div>
          
          <button
            onClick={() => setIsAiOpen(!isAiOpen)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all shadow-sm border
              ${isAiOpen ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-indigo-600 border-indigo-100 hover:bg-indigo-50'}
            `}
          >
            <Bot size={20} />
            <span className="font-medium hidden sm:inline">Trợ lý AI</span>
          </button>
        </header>

        {/* Scrollable Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 relative">
          {currentView === ViewState.DASHBOARD && (
            <Dashboard 
              progress={progress} 
              userInfo={userInfo}
              onNavigate={navigateToLesson}
              onLogout={handleLogout}
            />
          )}

          {currentView === ViewState.CHAPTER_EXAM && currentExam && (
            <ChapterExamView 
              exam={currentExam} 
              userInfo={userInfo}
              onComplete={handleExamComplete}
              hasNextChapter={CURRICULUM.findIndex(c => c.id === currentChapterExamId) < CURRICULUM.length - 1}
            />
          )}

          {(currentView === ViewState.LESSON || currentView === ViewState.QUIZ || currentView === ViewState.ESSAY) && currentLesson && (
            <div className="max-w-4xl mx-auto space-y-6">
              {/* Tabs for Lesson View */}
              <div className="flex space-x-1 bg-slate-100 p-1 rounded-xl w-fit overflow-x-auto">
                <button 
                  onClick={() => setCurrentView(ViewState.LESSON)}
                  className={`px-5 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap
                    ${currentView === ViewState.LESSON ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}
                  `}
                >
                  <div className="flex items-center space-x-2">
                    <Book size={16} />
                    <span>Bài học</span>
                  </div>
                </button>
                <button 
                  onClick={() => setCurrentView(ViewState.QUIZ)}
                  className={`px-5 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap
                    ${currentView === ViewState.QUIZ ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}
                  `}
                >
                  <div className="flex items-center space-x-2">
                    <PlayCircle size={16} />
                    <span>Trắc nghiệm</span>
                  </div>
                </button>
                <button 
                  onClick={() => setCurrentView(ViewState.ESSAY)}
                  className={`px-5 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap
                    ${currentView === ViewState.ESSAY ? 'bg-white text-purple-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}
                  `}
                >
                  <div className="flex items-center space-x-2">
                    <PenTool size={16} />
                    <span>Tự luận</span>
                  </div>
                </button>
              </div>

              {currentView === ViewState.LESSON ? (
                <div className="bg-white p-6 md:p-10 rounded-2xl shadow-sm border border-slate-200 animate-fade-in">
                  <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider rounded-full mb-4">
                    Lý thuyết
                  </span>
                  <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">{currentLesson.title}</h1>
                  <p className="text-lg text-slate-500 italic mb-8 border-l-4 border-orange-400 pl-4">
                    {currentLesson.description}
                  </p>

                  {/* Video Section */}
                  {currentLesson.videoUrl && (
                    <VideoPlayer videoUrl={currentLesson.videoUrl} title={currentLesson.title} />
                  )}

                  {/* Infographic Section */}
                  <div className="mb-10 rounded-xl overflow-hidden shadow-lg border border-slate-100 bg-slate-50 relative group flex justify-center bg-white min-h-[300px]">
                    {activeImage ? (
                      <>
                         <img 
                          src={activeImage} 
                          alt={`Infographic ${currentLesson.title}`} 
                          className="w-full h-auto max-h-[600px] object-contain"
                        />
                        {/* Control Bar for Existing Infographic */}
                        <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-slate-100 flex items-center justify-between bg-white/95 backdrop-blur-sm z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="flex items-center space-x-2">
                            <Image size={16} className="text-slate-500" />
                            <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">
                              Infographic
                            </p>
                          </div>
                          <button 
                            onClick={handleGenerateInfographic}
                            disabled={isGeneratingImage}
                            className="flex items-center space-x-1.5 px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors text-xs font-semibold disabled:opacity-50"
                          >
                            {isGeneratingImage ? <Loader2 size={14} className="animate-spin"/> : <Sparkles size={14} />}
                            <span>Tạo lại ảnh khác</span>
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="flex flex-col items-center justify-center p-8 w-full bg-gradient-to-br from-indigo-50 to-blue-50">
                        <div className="bg-white p-4 rounded-full shadow-md mb-4">
                          <Image size={40} className="text-indigo-400" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-800 mb-2">Chưa có Infographic</h3>
                        <p className="text-slate-500 text-center max-w-md mb-6">
                          Sử dụng AI để tạo ngay một hình ảnh minh họa sinh động cho bài học này.
                        </p>
                        <button 
                          onClick={handleGenerateInfographic}
                          disabled={isGeneratingImage}
                          className="flex items-center space-x-2 px-6 py-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-200 transform hover:-translate-y-0.5 disabled:opacity-70 disabled:transform-none"
                        >
                           {isGeneratingImage ? (
                             <>
                               <Loader2 size={20} className="animate-spin"/>
                               <span>Đang vẽ tranh...</span>
                             </>
                           ) : (
                             <>
                               <Sparkles size={20} />
                               <span>Tạo Infographic ngay</span>
                             </>
                           )}
                        </button>
                      </div>
                    )}
                  </div>
                  
                  <div className="prose prose-slate prose-lg max-w-none prose-headings:text-slate-800 prose-a:text-blue-600">
                     {currentLesson.content.split('\n').map((line, idx) => {
                       // Very simple MD parser for the specific format used in constants
                       if (line.startsWith('# ')) return null; // Skip h1 as we rendered title
                       if (line.startsWith('### ')) return <h3 key={idx} className="text-xl font-bold mt-6 mb-3 text-blue-700">{line.replace('### ', '')}</h3>;
                       if (line.startsWith('**')) {
                          // Rough bold parser
                          const parts = line.split('**');
                          return (
                            <p key={idx} className="mb-4">
                              {parts.map((p, i) => i % 2 === 1 ? <strong key={i} className="text-slate-900">{p}</strong> : p)}
                            </p>
                          )
                       }
                       if (line.trim().startsWith('- ')) return <li key={idx} className="ml-4 list-disc text-slate-700 mb-1">{line.replace('- ', '')}</li>;
                       if (line.match(/^\d\./)) return <li key={idx} className="ml-4 list-decimal text-slate-700 mb-1 font-medium">{line.replace(/^\d\.\s*/, '')}</li>;
                       return <p key={idx} className="mb-4 text-slate-700 leading-relaxed">{line}</p>;
                     })}
                  </div>

                  <div className="mt-12 pt-8 border-t border-slate-100 flex justify-end">
                    <button 
                      onClick={handleCompleteLesson}
                      className="group flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                    >
                      <span className="font-bold">Làm bài tập vận dụng</span>
                      <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              ) : currentView === ViewState.QUIZ ? (
                  <QuizView 
                    lesson={currentLesson} 
                    onComplete={handleQuizComplete} 
                    userInfo={userInfo}
                  />
              ) : (
                currentView === ViewState.ESSAY && (
                  <EssayView lesson={currentLesson} />
                )
              )}
            </div>
          )}
        </main>
        
        {/* Overlay for mobile sidebar */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-20 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* AI Tutor Floating Window */}
        <AITutor 
          currentLessonTitle={currentLesson?.title}
          isOpen={isAiOpen}
          onClose={() => setIsAiOpen(false)}
          isExpanded={isAiExpanded}
          onToggleExpand={() => setIsAiExpanded(!isAiExpanded)}
        />
      </div>
    </div>
  );
};

export default App;