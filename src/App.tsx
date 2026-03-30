import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Globe, 
  BookOpen, 
  MessageSquare, 
  ChevronRight, 
  Trophy, 
  Lightbulb, 
  Send, 
  User, 
  Bot,
  RefreshCw
} from 'lucide-react';
import { Language, QuizQuestion, ChatMessage } from './types';
import { QUIZ_QUESTIONS, UI_STRINGS } from './constants';
import { getInterviewFeedback } from './services/gemini';

// Helper component for Furigana
const FuriganaText: React.FC<{ text: string }> = ({ text }) => {
  // Simple parser for "Kanji(Furigana)" pattern
  const parts = text.split(/([^\x00-\x7F]+\（[^\x00-\x7F]+\）)/g);
  
  return (
    <span>
      {parts.map((part, i) => {
        const match = part.match(/([^\x00-\x7F]+)\（([^\x00-\x7F]+)\）/);
        if (match) {
          return (
            <ruby key={i}>
              {match[1]}
              <rt>{match[2]}</rt>
            </ruby>
          );
        }
        return part;
      })}
    </span>
  );
};

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState<'quiz' | 'interview'>('quiz');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [filteredQuestions, setFilteredQuestions] = useState<QuizQuestion[]>([]);
  
  const [quizState, setQuizState] = useState({
    started: false,
    currentQuestion: 0,
    score: 0,
    showResult: false,
    selectedOption: null as number | null,
    isCorrect: null as boolean | null,
  });

  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    { role: 'model', text: UI_STRINGS[lang].aiIntro }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const strings = UI_STRINGS[lang];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  const toggleLang = () => setLang(prev => prev === 'en' ? 'jp' : 'en');

  const startQuiz = (category: string | null) => {
    const questions = category 
      ? QUIZ_QUESTIONS.filter(q => q.category === category)
      : QUIZ_QUESTIONS;
    
    // Shuffle questions
    const shuffled = [...questions].sort(() => Math.random() - 0.5);
    
    setFilteredQuestions(shuffled);
    setSelectedCategory(category);
    setQuizState({
      started: true,
      currentQuestion: 0,
      score: 0,
      showResult: false,
      selectedOption: null,
      isCorrect: null,
    });
  };

  const handleOptionSelect = (index: number) => {
    if (quizState.selectedOption !== null) return;
    
    const isCorrect = index === filteredQuestions[quizState.currentQuestion].correctIndex;
    setQuizState(prev => ({
      ...prev,
      selectedOption: index,
      isCorrect,
      score: isCorrect ? prev.score + 1 : prev.score
    }));
  };

  const nextQuestion = () => {
    if (quizState.currentQuestion < filteredQuestions.length - 1) {
      setQuizState(prev => ({
        ...prev,
        currentQuestion: prev.currentQuestion + 1,
        selectedOption: null,
        isCorrect: null
      }));
    } else {
      setQuizState(prev => ({ ...prev, showResult: true }));
    }
  };

  const handleSendMessage = async () => {
    if (!userInput.trim() || isTyping) return;

    const newMessage: ChatMessage = { role: 'user', text: userInput };
    setChatHistory(prev => [...prev, newMessage]);
    setUserInput('');
    setIsTyping(true);

    const feedback = await getInterviewFeedback(userInput, chatHistory);
    setChatHistory(prev => [...prev, { role: 'model', text: feedback }]);
    setIsTyping(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-tokyo-bg/80 backdrop-blur-md border-b border-white/10 px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-tokyo-violet rounded-lg flex items-center justify-center neon-glow">
            <Globe className="text-white w-5 h-5" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white">
            {strings.title}
          </h1>
        </div>
        
        <button 
          onClick={toggleLang}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-tokyo-violet/20 border border-tokyo-violet/50 text-tokyo-neon text-sm font-medium hover:bg-tokyo-violet/30 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          {strings.switchLang}
        </button>
      </header>

      {/* Hero Section */}
      <section className="px-4 py-8 text-center bg-gradient-to-b from-tokyo-violet/10 to-transparent">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-extrabold text-white mb-2"
        >
          <FuriganaText text={strings.title} />
        </motion.h2>
        <p className="text-slate-400 max-w-md mx-auto">
          <FuriganaText text={strings.subtitle} />
        </p>
      </section>

      {/* Tabs */}
      <nav className="px-4 mb-6">
        <div className="flex p-1 bg-tokyo-card rounded-xl border border-white/5">
          <button
            onClick={() => setActiveTab('quiz')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'quiz' 
                ? 'bg-tokyo-violet text-white shadow-lg' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <FuriganaText text={strings.quizTab} />
          </button>
          <button
            onClick={() => setActiveTab('interview')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'interview' 
                ? 'bg-tokyo-violet text-white shadow-lg' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <FuriganaText text={strings.interviewTab} />
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 px-4 pb-20 max-w-2xl mx-auto w-full">
        <AnimatePresence mode="wait">
          {activeTab === 'quiz' ? (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
              {!quizState.started ? (
                <div className="glass-card p-8 text-center space-y-6">
                  <div className="w-16 h-16 bg-tokyo-blue/20 rounded-full flex items-center justify-center mx-auto">
                    <Trophy className="text-tokyo-blue w-8 h-8" />
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-white">
                      <FuriganaText text={strings.selectCategory} />
                    </h3>
                    <div className="grid grid-cols-1 gap-3">
                      <button
                        onClick={() => startQuiz(null)}
                        className="p-4 bg-tokyo-bg border border-white/10 rounded-xl text-white hover:border-tokyo-violet transition-all text-left flex justify-between items-center"
                      >
                        <FuriganaText text={strings.all} />
                        <ChevronRight className="w-4 h-4 text-tokyo-neon" />
                      </button>
                      <button
                        onClick={() => startQuiz('Vocabulary')}
                        className="p-4 bg-tokyo-bg border border-white/10 rounded-xl text-white hover:border-tokyo-violet transition-all text-left flex justify-between items-center"
                      >
                        <FuriganaText text={strings.vocabulary} />
                        <ChevronRight className="w-4 h-4 text-tokyo-neon" />
                      </button>
                      <button
                        onClick={() => startQuiz('Grammar')}
                        className="p-4 bg-tokyo-bg border border-white/10 rounded-xl text-white hover:border-tokyo-violet transition-all text-left flex justify-between items-center"
                      >
                        <FuriganaText text={strings.grammar} />
                        <ChevronRight className="w-4 h-4 text-tokyo-neon" />
                      </button>
                      <button
                        onClick={() => startQuiz('Kanji')}
                        className="p-4 bg-tokyo-bg border border-white/10 rounded-xl text-white hover:border-tokyo-violet transition-all text-left flex justify-between items-center"
                      >
                        <FuriganaText text={strings.kanji} />
                        <ChevronRight className="w-4 h-4 text-tokyo-neon" />
                      </button>
                    </div>
                  </div>
                </div>
              ) : quizState.showResult ? (
                <div className="glass-card p-8 text-center space-y-6">
                  <h3 className="text-2xl font-bold text-white">{strings.score}</h3>
                  <div className="text-6xl font-black text-tokyo-violet">
                    {quizState.score} / {filteredQuestions.length}
                  </div>
                  <button
                    onClick={() => setQuizState(prev => ({ ...prev, started: false }))}
                    className="w-full py-3 border border-tokyo-violet text-tokyo-neon font-bold rounded-xl hover:bg-tokyo-violet/10 transition-all"
                  >
                    Back to Categories
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex justify-between items-end text-[10px] font-bold text-tokyo-neon uppercase tracking-widest">
                    <div className="space-y-1">
                      <span className="block opacity-60">{filteredQuestions[quizState.currentQuestion].category}</span>
                      <span className="text-white">Question {quizState.currentQuestion + 1} / {filteredQuestions.length}</span>
                    </div>
                    <div className="flex flex-col items-end space-y-1">
                      <span className="opacity-60">Success Rate</span>
                      <span className="text-tokyo-blue">{quizState.score} / {filteredQuestions.length}</span>
                    </div>
                  </div>

                  {/* Progress Bar Container */}
                  <div className="relative h-2 w-full bg-tokyo-card rounded-full overflow-hidden border border-white/5">
                    {/* Background Track */}
                    <div className="absolute inset-0 bg-white/5" />
                    
                    {/* Progress Fill */}
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${((quizState.currentQuestion + 1) / filteredQuestions.length) * 100}%` }}
                      transition={{ duration: 0.5, ease: "circOut" }}
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-tokyo-violet to-tokyo-blue shadow-[0_0_8px_rgba(139,92,246,0.4)]"
                    />
                  </div>
                  
                  <div className="glass-card p-6 space-y-6">
                    <h3 className="text-lg font-semibold text-white leading-relaxed">
                      <FuriganaText text={filteredQuestions[quizState.currentQuestion].question[lang]} />
                    </h3>

                    <div className="space-y-3">
                      {filteredQuestions[quizState.currentQuestion].options[lang].map((option, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleOptionSelect(idx)}
                          disabled={quizState.selectedOption !== null}
                          className={`w-full p-4 text-left rounded-xl border transition-all ${
                            quizState.selectedOption === idx
                              ? quizState.isCorrect 
                                ? 'bg-green-500/20 border-green-500 text-green-400' 
                                : 'bg-red-500/20 border-red-500 text-red-400'
                              : quizState.selectedOption !== null && idx === filteredQuestions[quizState.currentQuestion].correctIndex
                                ? 'bg-green-500/20 border-green-500 text-green-400'
                                : 'bg-tokyo-bg border-white/10 text-slate-300 hover:border-tokyo-violet/50'
                          }`}
                        >
                          <FuriganaText text={option} />
                        </button>
                      ))}
                    </div>

                    {quizState.selectedOption !== null && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 bg-tokyo-blue/10 border border-tokyo-blue/30 rounded-xl space-y-2"
                      >
                        <div className="flex items-center gap-2 text-tokyo-blue font-bold text-sm">
                          <Lightbulb className="w-4 h-4" />
                          <FuriganaText text={strings.explanation} />
                        </div>
                        <p className="text-sm text-slate-300 italic">
                          <FuriganaText text={filteredQuestions[quizState.currentQuestion].explanation[lang]} />
                        </p>
                        <button
                          onClick={nextQuestion}
                          className="mt-4 w-full py-2 bg-tokyo-blue text-white font-bold rounded-lg flex items-center justify-center gap-2"
                        >
                          {quizState.currentQuestion < filteredQuestions.length - 1 ? strings.next : strings.finish}
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </motion.div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="interview"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col h-[60vh] glass-card overflow-hidden"
            >
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {chatHistory.map((msg, i) => (
                  <div 
                    key={i} 
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[85%] p-3 rounded-2xl flex gap-3 ${
                      msg.role === 'user' 
                        ? 'bg-tokyo-violet text-white rounded-tr-none' 
                        : 'bg-tokyo-bg border border-white/10 text-slate-200 rounded-tl-none'
                    }`}>
                      <div className="shrink-0 mt-1">
                        {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-tokyo-neon" />}
                      </div>
                      <div className="text-sm whitespace-pre-wrap">
                        <FuriganaText text={msg.text} />
                      </div>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-tokyo-bg border border-white/10 p-3 rounded-2xl rounded-tl-none flex gap-2">
                      <div className="w-1.5 h-1.5 bg-tokyo-neon rounded-full animate-bounce" />
                      <div className="w-1.5 h-1.5 bg-tokyo-neon rounded-full animate-bounce [animation-delay:0.2s]" />
                      <div className="w-1.5 h-1.5 bg-tokyo-neon rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              <div className="p-4 border-t border-white/10 bg-tokyo-card">
                <div className="relative">
                  <textarea
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    placeholder={strings.chatPlaceholder}
                    className="w-full bg-tokyo-bg border border-white/10 rounded-xl p-3 pr-12 text-sm text-slate-200 focus:outline-none focus:border-tokyo-violet/50 resize-none h-20"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!userInput.trim() || isTyping}
                    className="absolute right-2 bottom-2 p-2 bg-tokyo-violet text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-tokyo-violet/90 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Info */}
      <footer className="p-4 text-center text-[10px] text-slate-500 uppercase tracking-widest">
        NihonNode Prep &copy; 2026 • Built for Global IT Careers
      </footer>
    </div>
  );
}
