import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion } from '../types';

const getAiClient = () => {
  if (!process.env.API_KEY) {
    console.error("API_KEY is missing from environment variables.");
    throw new Error("API Key missing");
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateLessonQuiz = async (lessonContent: string): Promise<QuizQuestion[]> => {
  try {
    const ai = getAiClient();
    const prompt = `
      Dựa trên nội dung bài học sau đây, hãy tạo ra 3 câu hỏi trắc nghiệm (Quiz) để kiểm tra kiến thức học sinh lớp 6.
      Nội dung bài học:
      ${lessonContent}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: { type: Type.ARRAY, items: { type: Type.STRING } },
              correctAnswer: { type: Type.INTEGER, description: "Index of the correct answer (0-3)" },
              explanation: { type: Type.STRING, description: "Short explanation in Vietnamese" }
            },
            required: ["question", "options", "correctAnswer", "explanation"]
          }
        }
      }
    });

    if (response.text) {
      const rawData = JSON.parse(response.text);
      return rawData.map((q: any, index: number) => ({
        id: `gen_${Date.now()}_${index}`,
        ...q
      }));
    }
    return [];
  } catch (error) {
    console.error("Error generating quiz:", error);
    return [];
  }
};

export const chatWithTutor = async (history: { role: string, parts: { text: string }[] }[], newMessage: string, contextLesson?: string) => {
  try {
    const ai = getAiClient();
    
    let systemInstruction = "Bạn là một gia sư tin học thân thiện dành cho học sinh lớp 6. Hãy giải thích ngắn gọn, dễ hiểu, dùng từ ngữ phù hợp lứa tuổi. Luôn khuyến khích học sinh. Ngôn ngữ: Tiếng Việt.";
    
    if (contextLesson) {
      systemInstruction += `\nHọc sinh đang học bài: "${contextLesson}". Hãy ưu tiên trả lời liên quan đến nội dung này.`;
    }

    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      history: history,
      config: {
        systemInstruction: systemInstruction,
      },
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text;
  } catch (error) {
    console.error("Chat error:", error);
    return "Xin lỗi, thầy giáo AI đang bị mất kết nối một chút. Em thử lại sau nhé!";
  }
};

export const generateInfographic = async (lessonTitle: string, lessonDescription: string): Promise<string | null> => {
  try {
    const ai = getAiClient();
    // Using 'gemini-2.5-flash-image' for image generation.
    // Prompt focused on visual style and iconography rather than text rendering, as Flash models struggle with complex text.
    const prompt = `Create a flat vector art educational illustration for a Computer Science lesson titled "${lessonTitle}".
    
    Context: ${lessonDescription}
    
    Style Requirements:
    - Style: Flat vector illustration, clean lines, vibrant and friendly colors suitable for 6th grade students.
    - Content: Use symbols, icons, and character illustrations to represent the computer concepts (e.g., computers, networks, data packets, safety shields).
    - Composition: Balanced and easy to understand.
    - Text: NO TEXT. AVOID TEXT. Focus purely on visual storytelling and symbology.
    
    Make it look like a high-quality textbook illustration.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9",
        }
      }
    });

    // Extract image from response parts
    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
           return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }
    return null;
  } catch (error) {
    console.error("Error generating infographic:", error);
    return null;
  }
};

export const gradeExamEssay = async (questionText: string, studentAnswer: string, sampleAnswer?: string): Promise<{score: number, feedback: string}> => {
  try {
    const ai = getAiClient();
    const prompt = `
      Bạn là giáo viên Tin học lớp 6. Hãy chấm điểm câu trả lời tự luận của học sinh.
      
      Câu hỏi: "${questionText}"
      Câu trả lời mẫu (tham khảo): "${sampleAnswer || 'Không có'}"
      Bài làm của học sinh: "${studentAnswer}"
      
      Yêu cầu:
      1. Đánh giá mức độ hiểu bài và khả năng vận dụng của học sinh.
      2. Chấm điểm trên thang 10 (số nguyên hoặc thập phân). Chấm chặt chẽ nhưng công bằng.
      3. Đưa ra nhận xét ngắn gọn (Feedback) bằng tiếng Việt để học sinh rút kinh nghiệm.
      
      Trả về định dạng JSON: { "score": number, "feedback": string }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER, description: "Score from 0 to 10" },
            feedback: { type: Type.STRING, description: "Constructive feedback" }
          },
          required: ["score", "feedback"]
        }
      }
    });

    if (response.text) {
      let jsonStr = response.text.trim();
      // Remove markdown code blocks if present
      if (jsonStr.startsWith('```')) {
        jsonStr = jsonStr.replace(/^```(json)?\n/, '').replace(/\n```$/, '');
      }
      return JSON.parse(jsonStr);
    }
    return { score: 0, feedback: "Lỗi hệ thống chấm điểm (Không có phản hồi)." };
  } catch (error) {
    console.error("Grading error", error);
    return { score: 0, feedback: "Không thể chấm điểm lúc này. Vui lòng thử lại sau." };
  }
};
