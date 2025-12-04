import React, { useState, useEffect } from 'react';
import { Question } from '../types';

interface QuizGameProps {
  questions: Question[];
  userName: string;
  onComplete: (score: number) => void;
}

const QuizGame: React.FC<QuizGameProps> = ({ questions, userName, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex) / questions.length) * 100;

  const handleOptionClick = (index: number) => {
    if (showFeedback) return; // Prevent changing answer during feedback
    setSelectedOption(index);
  };

  const handleConfirm = () => {
    if (selectedOption === null) return;
    
    const isCorrect = selectedOption === currentQuestion.correctAnswerIndex;
    if (isCorrect) {
      setScore(s => s + 1);
    }
    setShowFeedback(true);
  };

  const handleNext = () => {
    setShowFeedback(false);
    setSelectedOption(null);
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      onComplete(score);
    }
  };

  return (
    <div className="max-w-2xl mx-auto w-full px-4 animate-fade-in">
      {/* Header Info */}
      <div className="flex justify-between items-end mb-4 text-white drop-shadow-md font-bold">
        <div className="text-lg">Thí sinh: {userName}</div>
        <div className="text-xl">Điểm: {score}</div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200/50 rounded-full h-4 mb-6 backdrop-blur-sm overflow-hidden">
        <div 
          className="bg-green-500 h-4 rounded-full transition-all duration-500 ease-out" 
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="glass-panel rounded-2xl shadow-2xl overflow-hidden">
        {/* Question Area */}
        <div className="bg-indigo-900/10 p-6 border-b border-indigo-100">
          <span className="inline-block bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded-full mb-2 font-bold uppercase tracking-wide">
            Câu hỏi {currentIndex + 1}/{questions.length}
          </span>
          <h3 className="text-xl md:text-2xl font-bold text-gray-800 leading-relaxed">
            {currentQuestion.questionText}
          </h3>
        </div>

        {/* Options Area */}
        <div className="p-6 space-y-3">
          {currentQuestion.options.map((option, index) => {
            let itemClass = "w-full p-4 rounded-xl text-left border-2 transition-all duration-200 flex items-center justify-between group ";
            
            if (showFeedback) {
              if (index === currentQuestion.correctAnswerIndex) {
                itemClass += "bg-green-100 border-green-500 text-green-900 shadow-md transform scale-[1.01]";
              } else if (index === selectedOption) {
                itemClass += "bg-red-50 border-red-400 text-red-900 opacity-70";
              } else {
                itemClass += "bg-white border-gray-100 text-gray-400 grayscale";
              }
            } else {
              if (index === selectedOption) {
                itemClass += "bg-indigo-50 border-indigo-500 text-indigo-900 shadow-md";
              } else {
                itemClass += "bg-white border-gray-200 hover:border-indigo-300 hover:bg-gray-50 text-gray-700";
              }
            }

            return (
              <button
                key={index}
                onClick={() => handleOptionClick(index)}
                disabled={showFeedback}
                className={itemClass}
              >
                <span className="font-medium text-lg">{option}</span>
                {showFeedback && index === currentQuestion.correctAnswerIndex && (
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                )}
                {showFeedback && index === selectedOption && index !== currentQuestion.correctAnswerIndex && (
                  <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>

        {/* Action Area */}
        <div className="p-6 pt-0 flex justify-end">
          {!showFeedback ? (
            <button
              onClick={handleConfirm}
              disabled={selectedOption === null}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Chốt Đáp Án
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg animate-bounce-subtle transition-all"
            >
              {currentIndex < questions.length - 1 ? "Câu Tiếp Theo →" : "Xem Kết Quả"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizGame;