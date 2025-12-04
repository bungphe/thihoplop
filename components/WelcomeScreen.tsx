import React, { useState } from 'react';
import { User } from '../types';

interface WelcomeScreenProps {
  onStart: (name: string) => void;
  onAdminEnter: () => void;
  hasQuestions: boolean;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart, onAdminEnter, hasQuestions }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onStart(name.trim());
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8 animate-fade-in-up">
      <div className="space-y-2">
        <h1 className="text-5xl md:text-7xl font-handwriting text-indigo-900 drop-shadow-sm">
          Chào Mừng Ngày Trở Về
        </h1>
        <p className="text-lg text-gray-700 font-sans italic bg-white/40 backdrop-blur-sm p-2 rounded-lg inline-block">
          "Ai trả lời đúng nhiều nhất sẽ có phần thưởng đặc biệt!"
        </p>
      </div>

      <div className="glass-panel p-8 rounded-2xl shadow-xl max-w-md w-full mx-4">
        {hasQuestions ? (
          <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
            <label htmlFor="name" className="text-left text-gray-700 font-semibold">
              Nhập họ và tên của bạn:
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nguyễn Văn A..."
              className="px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-lg"
              autoFocus
            />
            <button
              type="submit"
              disabled={!name.trim()}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg transform transition active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Tham Gia Ngay
            </button>
          </form>
        ) : (
          <div className="text-center space-y-4">
            <p className="text-gray-600">
              Chưa có câu hỏi nào. Ban tổ chức vui lòng khởi tạo.
            </p>
            <button
              onClick={onAdminEnter}
              className="text-indigo-600 font-semibold underline hover:text-indigo-800"
            >
              Soạn bộ câu hỏi mới
            </button>
          </div>
        )}
      </div>

      {hasQuestions && (
        <button
          onClick={onAdminEnter}
          className="text-xs text-gray-500 hover:text-gray-700 underline bg-white/30 p-1 rounded"
        >
          Tạo bộ câu hỏi mới (Admin)
        </button>
      )}
    </div>
  );
};

export default WelcomeScreen;