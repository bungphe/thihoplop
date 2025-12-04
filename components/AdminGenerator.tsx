import React, { useState } from 'react';
import { generateQuizQuestions } from '../services/geminiService';
import { Question } from '../types';

interface AdminGeneratorProps {
  onQuestionsGenerated: (questions: Question[]) => void;
  onBack: () => void;
}

const AdminGenerator: React.FC<AdminGeneratorProps> = ({ onQuestionsGenerated, onBack }) => {
  const [contextText, setContextText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!contextText.trim()) return;
    
    setLoading(true);
    setError(null);
    try {
      const questions = await generateQuizQuestions(contextText, 10);
      onQuestionsGenerated(questions);
    } catch (err) {
      setError("Có lỗi xảy ra khi tạo câu hỏi. Vui lòng thử lại hoặc kiểm tra API Key.");
    } finally {
      setLoading(false);
    }
  };

  const sampleText = `Ví dụ:
- Năm lớp 12A, cô Hạnh dạy Hóa hay kể chuyện cười.
- Bạn Tuấn "Còi" từng trốn học đi chơi nét bị bắt gặp.
- Lớp mình vô địch bóng đá trường năm 2010.
- Món ăn vặt yêu thích của cả lớp là bánh tráng trộn cổng sau.`;

  return (
    <div className="max-w-3xl mx-auto w-full animate-fade-in">
      <div className="glass-panel p-6 md:p-8 rounded-2xl shadow-xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800 font-handwriting">
            Soạn Câu Hỏi Với AI
          </h2>
          <button onClick={onBack} className="text-gray-500 hover:text-gray-700">
            Quay lại
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nhập các kỷ niệm, sự kiện, hoặc thông tin về lớp:
            </label>
            <textarea
              value={contextText}
              onChange={(e) => setContextText(e.target.value)}
              placeholder={sampleText}
              className="w-full h-64 p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none resize-none bg-white/80"
            />
          </div>

          {error && (
            <div className="p-4 bg-red-100 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div className="flex items-center justify-end space-x-4 pt-4">
            <button
              onClick={handleGenerate}
              disabled={loading || !contextText.trim()}
              className={`
                flex items-center justify-center px-8 py-3 rounded-xl text-white font-bold shadow-lg transition-all
                ${loading || !contextText.trim() ? 'bg-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:scale-105'}
              `}
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Đang sáng tạo...
                </>
              ) : (
                'Tạo Bộ Câu Hỏi'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminGenerator;