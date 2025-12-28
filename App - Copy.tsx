
import React, { useState, useEffect } from 'react';
import { AppView, UserSession } from './types';
import Auth from './components/Auth';
import VideoCourses from './components/VideoCourses';
import DailyTasks from './components/DailyTasks';
import Recitations from './components/Recitations';
import Articles from './components/Articles';
import IframeExporter from './components/IframeExporter';
import { Home, PlayCircle, ClipboardList, MessageSquare, LogOut, Sparkles, Trophy, Zap, Mic, BookOpen, Share2, CheckCircle, User, X, Code } from 'lucide-react';
import { assistantService } from './services/gemini';

const App: React.FC = () => {
  const [session, setSession] = useState<UserSession | null>(null);
  const [activeView, setActiveView] = useState<AppView | 'exporter'>('home');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([]);
  const [isBotTyping, setIsBotTyping] = useState(false);
  const [showCopyAlert, setShowCopyAlert] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('user_session');
    if (saved) {
      try {
        setSession(JSON.parse(saved));
      } catch (e) {
        localStorage.removeItem('user_session');
      }
    }
  }, []);

  const handleLogin = (newSession: UserSession) => {
    setSession(newSession);
    localStorage.setItem('user_session', JSON.stringify(newSession));
    setIsAuthOpen(false);
  };

  const handleLogout = () => {
    setSession(null);
    localStorage.removeItem('user_session');
  };

  const handleShare = () => {
    const url = window.location.href.split('#')[0];
    navigator.clipboard.writeText(url).then(() => {
      setShowCopyAlert(true);
      setTimeout(() => setShowCopyAlert(false), 3000);
    });
  };

  const sendChatMessage = async () => {
    if (!chatInput.trim()) return;
    const msg = chatInput;
    setChatInput('');
    setChatMessages(prev => [...prev, { role: 'user', text: msg }]);
    setIsBotTyping(true);
    const response = await assistantService.askQuestion(msg);
    setChatMessages(prev => [...prev, { role: 'bot', text: response }]);
    setIsBotTyping(false);
  };

  const renderView = () => {
    switch (activeView) {
      case 'home':
        return (
          <div className="p-6 space-y-8 page-transition pb-24">
            <header className="flex justify-between items-center py-2">
              <div>
                <h1 className="text-2xl font-black text-emerald-400 tracking-tighter">أكاديمية علاء حامد</h1>
                <div className="flex items-center gap-1.5 mt-1">
                   <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                   <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">المجالس العلمية مفتوحة</p>
                </div>
              </div>
              <div className="flex gap-2 relative">
                <button 
                  onClick={handleShare}
                  className="w-11 h-11 rounded-2xl bg-slate-900 flex items-center justify-center text-emerald-400 border border-emerald-900/20 active:scale-90 transition-transform"
                >
                  <Share2 className="w-5 h-5" />
                </button>
                {showCopyAlert && (
                  <div className="absolute top-14 left-0 bg-emerald-500 text-white text-[10px] font-black py-2 px-4 rounded-xl shadow-2xl animate-float z-[100] whitespace-nowrap flex items-center gap-2">
                    <CheckCircle size={12} />
                    تم نسخ الرابط
                  </div>
                )}
                
                {session ? (
                  <button onClick={handleLogout} className="w-11 h-11 rounded-2xl bg-slate-900 flex items-center justify-center text-red-400 border border-emerald-900/20 active:scale-90 transition-transform">
                    <LogOut className="w-5 h-5" />
                  </button>
                ) : (
                  <button onClick={() => setIsAuthOpen(true)} className="bg-emerald-500/10 border border-emerald-500/20 px-4 rounded-2xl text-[10px] font-black text-emerald-400 flex items-center gap-2 active:scale-90 transition-transform">
                    <User size={14} />
                    دخول
                  </button>
                )}
              </div>
            </header>

            <div className="relative overflow-hidden rounded-[35px] emerald-gradient p-8 text-white shadow-2xl border border-white/10">
               <Sparkles className="absolute top-4 left-4 text-yellow-300 w-6 h-6 animate-pulse" />
               <div className="relative z-10">
                 <h2 className="font-amiri text-lg mb-3 text-yellow-200 opacity-80 italic">زاد الطريق</h2>
                 <p className="font-amiri text-xl leading-relaxed mb-6 font-bold">
                   مرحباً بك في واحتك الإيمانية. تعلّم، تزكّ، وارتقِ في درجات العلم.
                 </p>
                 <button 
                  onClick={() => setActiveView('courses')}
                  className="bg-white text-emerald-900 px-6 py-3 rounded-2xl text-[10px] font-black flex items-center gap-2 shadow-lg active:scale-95"
                 >
                   <PlayCircle className="w-4 h-4" />
                   تصفح السلاسل العلمية
                 </button>
               </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-900/80 p-5 rounded-[32px] border border-emerald-900/20 flex flex-col items-center gap-2 shadow-inner">
                 <Trophy className="w-5 h-5 text-emerald-500" />
                 <span className="text-[9px] text-slate-400 font-black uppercase tracking-tighter">نسبة الإنجاز</span>
                 <span className="text-xl font-black text-white">{session ? '٨٥٪' : '--'}</span>
              </div>
              <div className="bg-slate-900/80 p-5 rounded-[32px] border border-emerald-900/20 flex flex-col items-center gap-2 shadow-inner">
                 <Zap className="w-5 h-5 text-blue-500" />
                 <span className="text-[9px] text-slate-400 font-black uppercase tracking-tighter">نقاط الهمة</span>
                 <span className="text-xl font-black text-white">{session ? '١,٢٥٠' : '--'}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <MenuCard onClick={() => setActiveView('courses')} Icon={PlayCircle} label="الدورات" color="text-emerald-500" />
              <MenuCard onClick={() => setActiveView('recitations')} Icon={Mic} label="التلاوات" color="text-blue-500" />
              <MenuCard onClick={() => setActiveView('exporter')} Icon={Code} label="استخراج الأكواد" color="text-amber-500" />
              <MenuCard onClick={() => setActiveView('tasks')} Icon={ClipboardList} label="المهام اليومية" color="text-purple-500" />
            </div>
          </div>
        );
      case 'courses': return <VideoCourses />;
      case 'recitations': return <Recitations />;
      case 'tasks': return session ? <DailyTasks /> : (
        <div className="flex flex-col items-center justify-center h-full p-10 text-center space-y-6">
           <ClipboardList size={60} className="text-slate-800" />
           <p className="text-slate-400 font-bold">يرجى تسجيل الدخول لمتابعة مهامك اليومية</p>
           <button onClick={() => setIsAuthOpen(true)} className="emerald-gradient px-8 py-3 rounded-2xl text-white font-black text-xs">تسجيل الدخول</button>
        </div>
      );
      case 'articles': return <Articles />;
      case 'exporter': return <IframeExporter onBack={() => setActiveView('home')} />;
      default: return null;
    }
  };

  return (
    <div className="fixed inset-0 flex flex-col bg-slate-950 font-tajawal overflow-hidden max-w-md mx-auto border-x border-white/5 shadow-2xl">
      <main className="flex-1 overflow-y-auto no-scrollbar scroll-smooth">
        {renderView()}
      </main>

      {/* Auth Modal */}
      {isAuthOpen && (
        <div className="fixed inset-0 z-[1000] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4">
           <div className="relative w-full max-w-sm">
             <button onClick={() => setIsAuthOpen(false)} className="absolute -top-12 left-0 text-white p-2">
               <X size={28} />
             </button>
             <Auth onLogin={handleLogin} />
           </div>
        </div>
      )}

      {/* Chat Bot Button */}
      <button 
        onClick={() => setIsChatOpen(true)}
        className="absolute bottom-28 left-6 emerald-gradient text-white p-5 rounded-full shadow-[0_20px_50px_rgba(16,185,129,0.3)] z-40 active:scale-90 transition-all border-4 border-white/5"
      >
        <MessageSquare className="w-7 h-7" />
      </button>

      {/* Chat Bot Drawer */}
      {isChatOpen && (
        <div className="fixed inset-0 z-[600] bg-black/80 backdrop-blur-md flex items-end justify-center p-4">
          <div className="bg-slate-900 w-full max-w-md h-[85vh] rounded-[45px] flex flex-col overflow-hidden border border-white/10 shadow-2xl animate-float">
            <header className="emerald-gradient p-7 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <Sparkles className="text-yellow-300 w-6 h-6 animate-pulse" />
                <h3 className="text-white font-black text-sm">المساعد الإيماني</h3>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="text-white text-xs font-black bg-white/20 px-4 py-2 rounded-xl active:scale-95">إغلاق</button>
            </header>
            <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar bg-slate-950/50">
              {chatMessages.map((m, idx) => (
                <div key={idx} className={`flex ${m.role === 'user' ? 'justify-start' : 'justify-end'}`}>
                  <div className={`p-5 rounded-[25px] text-[13px] leading-loose max-w-[85%] font-bold shadow-lg ${m.role === 'user' ? 'bg-slate-800 text-slate-200' : 'emerald-gradient text-white'}`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {isBotTyping && <div className="text-[10px] text-emerald-500 font-black animate-pulse pr-4">جاري التحضير...</div>}
            </div>
            <div className="p-6 border-t border-white/5 flex gap-2 bg-slate-900">
              <input 
                className="flex-1 bg-slate-950 rounded-2xl px-5 py-4 text-xs text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 border border-white/5"
                placeholder="اسأل سؤالاً شرعياً..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendChatMessage()}
              />
              <button onClick={sendChatMessage} className="emerald-gradient px-7 rounded-2xl text-white font-black text-xs active:scale-90 transition-transform">إرسال</button>
            </div>
          </div>
        </div>
      )}

      <nav className="glass px-6 py-5 flex justify-around items-center z-50 rounded-t-[45px] border-t border-white/10">
        <NavButton active={activeView === 'home'} onClick={() => setActiveView('home')} Icon={Home} label="الرئيسية" />
        <NavButton active={activeView === 'courses'} onClick={() => setActiveView('courses')} Icon={PlayCircle} label="الدورات" />
        <NavButton active={activeView === 'recitations'} onClick={() => setActiveView('recitations')} Icon={Mic} label="تلاوات" />
        <NavButton active={activeView === 'articles'} onClick={() => setActiveView('articles')} Icon={BookOpen} label="مقالات" />
        <NavButton active={activeView === 'tasks'} onClick={() => setActiveView('tasks')} Icon={ClipboardList} label="المهام" />
      </nav>
    </div>
  );
};

const MenuCard = ({ onClick, Icon, label, color }: any) => (
  <div onClick={onClick} className="bg-slate-900 p-6 rounded-[35px] flex flex-col items-center gap-3 cursor-pointer border border-white/5 active:scale-95 transition-all group shadow-xl">
    <div className={`p-4 rounded-2xl bg-white/5 ${color} group-hover:scale-110 transition-transform`}>
      <Icon className="w-8 h-8" />
    </div>
    <span className="font-black text-[11px] text-slate-200">{label}</span>
  </div>
);

const NavButton = ({ active, onClick, Icon, label }: any) => (
  <button onClick={onClick} className={`flex flex-col items-center gap-1.5 transition-all ${active ? 'scale-110' : 'opacity-30 hover:opacity-50'}`}>
    <div className={`p-3 rounded-2xl ${active ? 'emerald-gradient text-white shadow-[0_10px_20px_rgba(16,185,129,0.3)]' : 'text-slate-400'}`}>
      <Icon size={22} />
    </div>
    <span className={`text-[9px] font-black ${active ? 'text-emerald-400' : 'text-slate-500'}`}>{label}</span>
  </button>
);

export default App;
