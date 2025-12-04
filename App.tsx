import React, { useState } from 'react';
import { AppState, Question } from './types';
import PhotoBackground from './components/PhotoBackground';
import WelcomeScreen from './components/WelcomeScreen';
import AdminGenerator from './components/AdminGenerator';
import QuizGame from './components/QuizGame';
import ResultScreen from './components/ResultScreen';

// Specific Class Reunion Questions
const MOCK_QUESTIONS: Question[] = [
  {
    id: 1,
    questionText: "Thầy chủ nhiệm mặc áo màu gì trong buổi đầu tiên gặp chúng ta?",
    options: [
      "Áo trắng sáng như kì vọng tương lai tươi sáng của lớp.",
      "Áo xanh da trời hòa cùng hy vọng thầy không kiểm tra bài cũ.",
      "Áo kẻ caro – phong cách “soái ca làng giáo dục” một thời.",
      "Màu gì không nhớ, chỉ nhớ… thầy nhìn ai cũng nghiêm nghị."
    ],
    correctAnswerIndex: 4 // C - Caro
  },
  {
    id: 2,
    questionText: "Sĩ số của lớp mình khi đông nhất là bao nhiêu bạn?",
    options: ["45", "50", "55", "58"],
    correctAnswerIndex: 3 // D - 58
  },
  {
    id: 3,
    questionText: "Thầy/cô nào đã đọc câu thơ: “Mong sao trăng mãi lưỡi liềm. Để anh mắc võng hai miền Bắc - Nam” trong giờ học năm ấy?",
    options: [
      "Thầy Lương Xuân Bé - Môn Văn",
      "Thầy Tào Vượng - Môn Hóa",
      "Thầy Nguyễn Thế Tùng - Môn Vật lý",
      "Cô Lương Thủy - Môn Tiếng Anh"
    ],
    correctAnswerIndex: 3 // A
  },
  {
    id: 4,
    questionText: "Hai người hai bên kéo nhẹ vào người ở giữa. Điều này tạo nên dạng lực nào?",
    options: [
      "Lực đàn hồi tình bạn",
      "Lực hướng tâm của hệ “ba thiên thể vui vẻ”",
      "Lực ma sát cảm xúc giữa các quỹ đạo",
      "Lực kéo mang tính chất thách thức sự nghiêm túc của Vật lí học"
    ],
    correctAnswerIndex: 4 // D
  },
  {
    id: 5,
    questionText: "Lần đi chơi bằng xe đạp xa nhất của lớp ở đâu?",
    options: [
      "Hồ Tam Bạc – đi gần nhưng kể lại như vừa chinh phục Himalaya.",
      "Đồ Sơn – nơi cả lớp vừa đạp vừa cầu mong xe đừng… tuột xích.",
      "Núi Voi – đi lên thì khỏe, đi xuống thì sợ phanh không ăn.",
      "Đi đâu không nhớ, chỉ nhớ lúc về ai cũng đói đến mức… nhìn bạn đứng cạnh như cái bánh mì."
    ],
    correctAnswerIndex: 2 // B
  },
  {
    id: 6,
    questionText: "Sự cố gì xảy ra trong đêm cả lớp tham quan ở Ninh Bình?",
    options: [
      "Điện phòng trọ bất ngờ tắt phụp, cả lớp bật đèn pin soi nhau như… khám sức khỏe tổng quát.",
      "Do “Tương tác nhẹ” giữa thầy chủ nhiệm và ông chủ nhà trọ mà giữa đêm cả lớp được đến khách sạn ngàn sao ngắm cổng công an xã.",
      "Quá giờ giới nghiêm, vẫn quậy rôm rả thì thầy chủ nhiệm mở cửa bước vào.",
      "Có người bị bắt gặp đang lén ra hành lang…tâm sự với crush bàn bên."
    ],
    correctAnswerIndex: 2 // B
  },
  {
    id: 7,
    questionText: "Ai là người trong lớp đã làm thí nghiệm lực vạn vật hấp dẫn của Newton giữa lưng chừng Yên Tử?",
    options: [
      "Bạn Minh Toản",
      "Bạn Thanh Bình",
      "Thầy Chủ nhiệm",
      "Bạn Thu Hằng"
    ],
    correctAnswerIndex: 3 // A
  },
  {
    id: 8,
    questionText: "Nhân kỉ niệm 40 năm ngày thành lập trường, lớp mình vinh dự tham gia sự kiện gì?",
    options: [
      "Biểu diễn văn nghệ",
      "Làm đội hình xếp chữ",
      "Mặc quần áo đẹp, đạp xe quanh Bờ hồ Hạnh Phúc ghi hình tư liệu",
      "Tham gia nghi thức chào mừng lễ kỉ niệm"
    ],
    correctAnswerIndex: 3 // C
  },
  {
    id: 9,
    questionText: "Lớp mình đã trồng cây gì kỉ niệm trường?",
    options: [
      "Cây phượng vĩ",
      "Cây bàng",
      "Cây hoa giấy",
      "Cây hoa ngọc lan"
    ],
    correctAnswerIndex: 2 // D
  },
  {
    id: 10,
    questionText: "Ngày trở về trường sau 25 năm, chúng ta giống nhau ở điểm gì?",
    options: [
      "Ai cũng bảo “trông cậu như xưa” (nhưng trong bụng thì nghĩ khác).",
      "Vẫn cười to nhưng… thở mạnh hơn.",
      "Vẫn kể chuyện cũ mà cười như mới.",
      "Vẫn than “giá mà ngày xưa chăm học hơn”."
    ],
    correctAnswerIndex: 3 // C
  }
];

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.WELCOME);
  const [questions, setQuestions] = useState<Question[]>(MOCK_QUESTIONS);
  const [currentUser, setCurrentUser] = useState<string>('');
  const [lastScore, setLastScore] = useState<number>(0);

  const handleStart = (name: string) => {
    setCurrentUser(name);
    // If questions are empty (shouldn't be with MOCK_QUESTIONS), we could fallback
    if (questions.length === 0) {
      setQuestions(MOCK_QUESTIONS);
    }
    setAppState(AppState.QUIZ_IN_PROGRESS);
  };

  const handleAdminEnter = () => {
    setAppState(AppState.ADMIN_GENERATOR);
  };

  const handleQuestionsGenerated = (generatedQuestions: Question[]) => {
    setQuestions(generatedQuestions);
    setAppState(AppState.WELCOME);
  };

  const handleQuizComplete = (score: number) => {
    setLastScore(score);
    setAppState(AppState.RESULTS);
  };

  const handleRestart = () => {
    setAppState(AppState.WELCOME);
    setCurrentUser('');
    setLastScore(0);
  };

  return (
    <div className="relative min-h-screen font-sans text-gray-900 overflow-x-hidden">
      {/* Dynamic Background */}
      <PhotoBackground />

      {/* Main Content Area */}
      <div className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex flex-col justify-center">
        
        {appState === AppState.WELCOME && (
          <WelcomeScreen 
            onStart={handleStart} 
            onAdminEnter={handleAdminEnter}
            hasQuestions={questions.length > 0} 
          />
        )}

        {appState === AppState.ADMIN_GENERATOR && (
          <AdminGenerator 
            onQuestionsGenerated={handleQuestionsGenerated}
            onBack={() => setAppState(AppState.WELCOME)}
          />
        )}

        {appState === AppState.QUIZ_IN_PROGRESS && (
          <QuizGame 
            questions={questions}
            userName={currentUser}
            onComplete={handleQuizComplete}
          />
        )}

        {appState === AppState.RESULTS && (
          <ResultScreen 
            score={lastScore}
            total={questions.length}
            userName={currentUser}
            onRestart={handleRestart}
          />
        )}
      </div>
      
      {/* Footer */}
      <div className="fixed bottom-2 w-full text-center z-20 pointer-events-none">
        <p className="text-xs text-gray-500/80">Kỷ niệm ngày chung đôi</p>
      </div>
    </div>
  );
};

export default App;