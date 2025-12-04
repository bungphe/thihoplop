import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';

interface ResultScreenProps {
  score: number;
  total: number;
  userName: string;
  onRestart: () => void;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ score, total, userName, onRestart }) => {
  const percentage = Math.round((score / total) * 100);

  useEffect(() => {
    if (percentage > 50) {
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [percentage]);

  let feedback = "Cần cố gắng thêm nhé! Kỷ niệm chắc phai mờ rồi?";
  if (percentage >= 80) feedback = "Xuất sắc! Bạn là 'Bộ nhớ sống' của lớp!";
  else if (percentage >= 50) feedback = "Khá lắm! Vẫn còn nhớ nhau!";

  return (
    <div className="max-w-md mx-auto w-full text-center animate-fade-in space-y-6">
      <div className="glass-panel p-8 rounded-2xl shadow-2xl relative overflow-hidden">
        {/* Decorative Badge */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-400 via-yellow-400 to-green-400"></div>

        <h2 className="text-3xl font-handwriting text-indigo-900 mb-2">Kết Quả</h2>
        <p className="text-gray-600 mb-6 font-medium text-lg">{userName}</p>

        <div className="relative inline-block mb-6">
           <svg className="w-40 h-40 transform -rotate-90" viewBox="0 0 100 100">
             <circle cx="50" cy="50" r="45" fill="none" stroke="#e5e7eb" strokeWidth="8" />
             <circle 
                cx="50" cy="50" r="45" 
                fill="none" 
                stroke={percentage > 70 ? "#10b981" : "#f59e0b"} 
                strokeWidth="8" 
                strokeDasharray="283"
                strokeDashoffset={283 - (283 * percentage / 100)}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
             />
           </svg>
           <div className="absolute inset-0 flex flex-col items-center justify-center">
             <span className="text-4xl font-bold text-gray-800">{score}</span>
             <span className="text-sm text-gray-500">/ {total}</span>
           </div>
        </div>

        <p className="text-xl font-bold text-indigo-700 mb-2">{feedback}</p>
        
        {percentage >= 80 && (
          <div className="bg-yellow-100 border border-yellow-300 rounded-lg p-3 mb-6 animate-pulse">
            <p className="text-yellow-800 font-bold text-sm">🏆 Đừng quên chụp màn hình để nhận phần thưởng nhé!</p>
          </div>
        )}

        <button
          onClick={onRestart}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-transform hover:scale-105 active:scale-95"
        >
          Trở Về Màn Hình Chính
        </button>
      </div>

      <div className="glass-panel p-6 rounded-2xl shadow-lg">
        <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Bảng Xếp Hạng Lớp</h3>
        <ul className="space-y-3">
          {/* Mock Leaderboard for visual effect */}
          <li className="flex justify-between items-center text-sm font-medium p-2 bg-yellow-100/50 rounded-lg text-yellow-800 border border-yellow-200">
            <span className="flex items-center gap-2">🥇 {score >= 9 ? userName : "Bí Thư"}</span>
            <span>{score >= 9 ? score : Math.min(total, 9)}/{total}</span>
          </li>
          <li className="flex justify-between items-center text-sm font-medium p-2 bg-gray-100/50 rounded-lg text-gray-700 border border-gray-200">
            <span className="flex items-center gap-2">🥈 {score < 9 && score >= 7 ? userName : "Lớp Phó"}</span>
            <span>{score < 9 && score >= 7 ? score : Math.floor(total * 0.7)}/{total}</span>
          </li>
           <li className="flex justify-between items-center text-sm font-medium p-2 bg-orange-100/50 rounded-lg text-orange-800 border border-orange-200">
            <span className="flex items-center gap-2">🥉 {score < 7 ? userName : "Tổ Trưởng Tổ 1"}</span>
            <span>{score < 7 ? score : Math.floor(total * 0.5)}/{total}</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ResultScreen;