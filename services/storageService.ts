import { UserInfo, UserProgress, StudentRecord } from '../types';
import { CURRICULUM } from '../constants';

const DB_KEY = 'tinhoc6_db_students';

// Helper to generate a consistent ID
const generateId = (name: string, className: string) => {
  return `${name.trim().toLowerCase()}_${className.trim().toLowerCase()}`.replace(/\s+/g, '_');
};

export const storageService = {
  // Get all student records
  getAllRecords: (): StudentRecord[] => {
    try {
      const data = localStorage.getItem(DB_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error("Error loading DB", e);
      return [];
    }
  },

  // Get specific student progress or return default
  getStudentProgress: (userInfo: UserInfo): UserProgress => {
    const records = storageService.getAllRecords();
    const id = generateId(userInfo.name, userInfo.className);
    const student = records.find(r => r.id === id);
    
    if (student) {
      // Merge with default to ensure structure is up to date
      return {
        completedLessons: student.progress.completedLessons || [],
        quizScores: student.progress.quizScores || {},
        examScores: student.progress.examScores || {}
      };
    }
    
    return { completedLessons: [], quizScores: {}, examScores: {} };
  },

  // Save or Update student record
  saveStudentProgress: (userInfo: UserInfo, progress: UserProgress) => {
    const records = storageService.getAllRecords();
    const id = generateId(userInfo.name, userInfo.className);
    const index = records.findIndex(r => r.id === id);

    const newRecord: StudentRecord = {
      id,
      userInfo,
      progress,
      lastActive: Date.now()
    };

    if (index >= 0) {
      records[index] = newRecord;
    } else {
      records.push(newRecord);
    }

    localStorage.setItem(DB_KEY, JSON.stringify(records));
  },

  // Export to CSV
  exportToCSV: () => {
    const records = storageService.getAllRecords();
    const totalLessons = CURRICULUM.reduce((acc, ch) => acc + ch.lessons.length, 0);

    // Header
    let csvContent = "\uFEFF"; // BOM for Excel UTF-8
    csvContent += "Họ và Tên,Lớp,Tiến độ (%),Số bài đã học,Điểm TB Trắc nghiệm,Ngày cập nhật,Chi tiết điểm\n";

    records.forEach(student => {
      const completedCount = student.progress.completedLessons.length;
      const percent = Math.round((completedCount / totalLessons) * 100);
      
      const scores = Object.values(student.progress.quizScores);
      const avgScore = scores.length > 0 
        ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) 
        : "0";
      
      const lastActive = new Date(student.lastActive).toLocaleDateString('vi-VN');
      
      // Detailed scores string
      const details = Object.entries(student.progress.quizScores)
        .map(([k, v]) => `${k}:${v}`)
        .join(' | ');

      csvContent += `"${student.userInfo.name}","${student.userInfo.className}",${percent}%,${completedCount}/${totalLessons},${avgScore},"${lastActive}","${details}"\n`;
    });

    return csvContent;
  }
};