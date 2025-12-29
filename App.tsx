
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { SAMPLE_COURSES, SAMPLE_USERS } from './constants';
import { UserProfile } from './types';
import { 
  Sparkles, Send, CheckCircle, Lock, Zap, Users, ArrowLeft, 
  ChevronRight, Bell, ArrowRight, Globe, Award, Compass, 
  PenTool, Ruler, Maximize2, Search, Info,
  Building2, Target, Lightbulb
} from 'lucide-react';

const Logo: React.FC<{ size?: number; className?: string }> = ({ size = 48, className = "" }) => (
  <div className={`relative group ${className}`} style={{ width: size, height: size }}>
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-xl transition-transform group-hover:scale-110 duration-500">
      <path d="M20 75C20 85 80 85 80 75C80 70 75 67 70 65L50 80L30 65C25 67 20 70 20 75Z" fill="url(#goldGrad)" />
      <rect x="35" y="20" width="12" height="55" rx="1" fill="#6B0D0D" />
      <rect x="52" y="10" width="15" height="65" rx="1" fill="#6B0D0D" />
      <path d="M67 10L78 20V75H67V10Z" fill="#500909" />
      <rect x="82" y="25" width="4" height="40" rx="1" fill="#C5A021" />
      <defs>
        <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#C5A021" />
          <stop offset="100%" stopColor="#8C6F13" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'landing' | 'student' | 'auth'>('landing');
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('signup');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleSearch = async (query: string) => {
    if (!query) return;
    setIsSearching(true);
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `ابحث عن معلومات دقيقة حول: ${query} في سياق العمارة في السودان.`,
        config: { tools: [{ googleSearch: {} }] },
      });
      setSearchResults(response.candidates?.[0]?.groundingMetadata?.groundingChunks || []);
    } catch (e) { console.error(e); } finally { setIsSearching(false); }
  };

  const onFinishAuth = () => {
    setUser(SAMPLE_USERS[0]);
    setActiveTab('student');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen relative selection:bg-[#6B0D0D]/20">
      
      {/* Spotlight Effect */}
      <div 
        className="fixed pointer-events-none z-[1] w-[600px] h-[600px] rounded-full opacity-10 blur-[120px]"
        style={{ 
          background: 'radial-gradient(circle, #C5A021 0%, transparent 70%)',
          left: mousePos.x - 300, top: mousePos.y - 300,
          transition: 'transform 0.15s ease-out'
        }}
      />

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-[100] bg-white/90 backdrop-blur-xl border-b border-[#C5A021]/15 h-20 md:h-24 flex items-center px-6 lg:px-12">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-3 md:gap-4 cursor-pointer" onClick={() => setActiveTab('landing')}>
            <Logo size={48} />
            <div className="flex flex-col">
              <h1 className="text-xl md:text-2xl font-black text-[#6B0D0D] leading-none tracking-tighter">بيت <span className="text-[#C5A021]">المعماريين</span></h1>
              <span className="text-[7px] md:text-[9px] font-bold text-slate-400 uppercase tracking-[0.25em] mt-1">Architects House Sudan</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8 lg:gap-12 font-bold text-xs lg:text-sm">
             <a href="#about" className="text-slate-500 hover:text-[#6B0D0D] transition-colors">من نحن</a>
             <a href="#targets" className="text-slate-500 hover:text-[#6B0D0D] transition-colors">الفئات</a>
             <a href="#courses" className="text-slate-500 hover:text-[#6B0D0D] transition-colors">الدورات</a>
             <button onClick={() => {setAuthMode('login'); setActiveTab('auth');}} className="text-[#6B0D0D] font-black">دخول</button>
             <button onClick={() => {setAuthMode('signup'); setActiveTab('auth');}} className="bg-[#6B0D0D] text-[#C5A021] px-6 py-2.5 rounded-xl border border-[#C5A021]/20 hover:bg-black transition-all font-black text-xs">طلب مفتاح</button>
          </div>
        </div>
      </nav>

      {activeTab === 'landing' && (
        <div className="animate-in fade-in duration-1000">
          
          {/* Hero Section - Adjusted Font Sizes */}
          <section className="pt-40 md:pt-48 pb-20 md:pb-28 px-6 relative bg-[#121212] min-h-screen flex items-center">
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 md:gap-20 items-center relative z-10">
              <div className="space-y-6 md:space-y-10 text-right">
                <div className="inline-flex items-center gap-3 bg-[#6B0D0D]/40 border border-[#C5A021]/30 px-4 py-2 rounded-full text-[9px] font-black text-[#C5A021] tracking-wider">
                  <Sparkles size={12} className="animate-pulse" />
                  بيت المعماريين ليس اسماً، بل ناس وأفكار...
                </div>
                {/* Title Reduced: text-8xl/9xl to text-6xl/7xl */}
                <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight text-white tracking-tighter">
                   ليلة <br/> <span className="shimmer-gold">المعماريين</span>
                </h2>
                {/* Paragraph Reduced: text-2xl to text-xl */}
                <p className="text-base md:text-lg lg:text-xl text-slate-400 leading-relaxed max-w-lg font-medium italic border-r-4 border-[#C5A021] pr-5 md:pr-7">
                   "لكل معماري يرى أن الحوار أهم من الصمت.. نحن في انتظارك، لأن وجودك يصنع الفرق."
                </p>
                <div className="flex flex-wrap gap-5 pt-2">
                  {/* Button Font Reduced: text-2xl to text-xl */}
                  <button onClick={() => {setAuthMode('signup'); setActiveTab('auth');}} className="px-10 py-4 md:px-12 md:py-5 bg-[#6B0D0D] text-[#C5A021] rounded-2xl font-black text-lg md:text-xl shadow-2xl hover:scale-105 transition-all border-2 border-[#C5A021]/20">
                    احجز مقعدك الآن
                  </button>
                  <div className="flex flex-col justify-center border-r border-white/10 pr-5">
                     <p className="text-[#C5A021] font-black text-[10px] md:text-xs tracking-widest uppercase">الورشة القادمة</p>
                     <p className="text-white font-bold text-[9px] md:text-[10px] opacity-60 mt-0.5 italic">السبت | 8:00 مساءً | Google Meet</p>
                  </div>
                </div>
              </div>
              <div className="relative group hidden lg:block">
                 <div className="absolute -inset-10 bg-[#C5A021]/5 rounded-full blur-[100px]"></div>
                 <div className="relative aspect-square bg-[#1A1A1A] rounded-[3.5rem] border-[10px] border-[#121212] overflow-hidden shadow-2xl flex items-center justify-center">
                    <div className="text-center space-y-4">
                       <Logo size={150} />
                       <h4 className="text-[#C5A021] text-2xl font-black tracking-[0.25em] uppercase italic">Architects Night</h4>
                       <div className="w-12 h-[1px] bg-[#C5A021]/30 mx-auto rounded-full"></div>
                    </div>
                 </div>
              </div>
            </div>
          </section>

          {/* Section: Who We Are */}
          <section id="about" className="py-24 md:py-40 px-6 bg-white relative overflow-hidden">
             <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 md:gap-24 items-center">
                <div className="space-y-10">
                   <div className="inline-block px-8 py-2.5 bg-[#6B0D0D]/5 border-r-4 border-[#6B0D0D] text-[#6B0D0D] font-black text-xl md:text-2xl tracking-tight">من نحن؟</div>
                   <h3 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 leading-[1.3] tracking-tight">بيت المعماريين هو مجتمع مهني يجمع المهندسين من مختلف المراحل.</h3>
                   <p className="text-lg md:text-xl lg:text-2xl text-slate-500 leading-relaxed font-medium italic opacity-80">حيث نطور المهارات، ونبتكر أفكاراً جديدة، ونبني مستقبل الهندسة المعمارية معاً.</p>
                   
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
                      <div className="bg-slate-50 p-8 md:p-10 rounded-[2.5rem] border border-slate-100 shadow-sm transition-transform hover:-translate-y-2">
                         <h5 className="font-black text-[#6B0D0D] text-lg md:text-xl mb-3">نشأة الفكرة</h5>
                         <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-bold opacity-90">تأسس البيت ليخلق مجتمعاً معمارياً متكاملاً يحوي كافة الفئات لتمكينهم في سوق العمل بأساليب غير تقليدية.</p>
                      </div>
                      <div className="bg-[#6B0D0D] p-8 md:p-10 rounded-[2.5rem] text-[#C5A021] shadow-xl transition-transform hover:-translate-y-2">
                         <h5 className="font-black text-white text-lg md:text-xl mb-3">تطوير الابتكار</h5>
                         <p className="text-xs md:text-sm text-white/70 leading-relaxed font-bold">نعمل على تثبيت أسس العمارة وتكوين مدرسة تناسب تطلعات المستقبل وتخدم بلادنا ومجتمعاتنا.</p>
                      </div>
                   </div>
                </div>
                <div className="relative bg-slate-900 rounded-[3rem] p-10 md:p-16 overflow-hidden min-h-[500px] flex items-center justify-center border-[10px] border-white shadow-2xl">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1449156001931-82803f33e7d5?auto=format&fit=crop&q=80&w=1000')] opacity-25 bg-cover bg-center"></div>
                    <div className="relative z-10 text-center space-y-10 w-full">
                       <h4 className="text-white text-3xl md:text-4xl lg:text-5xl font-black underline decoration-[#C5A021] underline-offset-[12px] decoration-4">أهدافنا الاستراتيجية</h4>
                       <div className="space-y-4">
                          {[
                            "تطوير المهارات المعمارية لكل فئة.",
                            "تقديم ورش تدريبية ودورات متخصصة.",
                            "تمكين الأعضاء من مواكبة سوق العمل.",
                            "بناء مدرسة معمارية تناسب المستقبل."
                          ].map((goal, i) => (
                            <div key={i} className="flex items-center gap-4 bg-white/10 backdrop-blur-md px-6 py-4 rounded-xl border border-white/20 text-white font-black text-xs md:text-sm text-right">
                               <CheckCircle className="text-[#C5A021]" size={20} />
                               {goal}
                            </div>
                          ))}
                       </div>
                    </div>
                </div>
             </div>
          </section>

          {/* Section: Targets */}
          <section id="targets" className="py-24 md:py-40 px-6 bg-slate-50 relative">
             <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20 space-y-4">
                   <h3 className="text-4xl md:text-6xl font-black text-[#6B0D0D] tracking-tight">من يسكن بيتنا؟</h3>
                   <p className="text-[#C5A021] font-black uppercase tracking-[0.35em] text-[10px] md:text-[12px]">نخدم كافة مستويات المجتمع المعماري</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                   {[
                     { 
                       title: "1. راغبي المجال", 
                       icon: <Building2 size={38} />, 
                       list: ["طلاب ما قبل الجامعة.", "طلاب المستوى الأول والثاني.", "من له رغبة من خارج التخصص."]
                     },
                     { 
                       title: "2. دارسي المجال", 
                       icon: <PenTool size={38} />, 
                       list: ["طلاب المستوى الثالث (عمارة).", "طلاب المستوى الرابع (تخطيط).", "طلاب المستوى الخامس (تخرج)."]
                     },
                     { 
                       title: "3. سوق العمل", 
                       icon: <Award size={38} />, 
                       list: ["حديثي التخرج.", "من بدأ بدخول سوق العمل.", "ممارسون للمهنة بخبرات."]
                     }
                   ].map((cat, idx) => (
                     <div key={idx} className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm hover:shadow-2xl transition-all group border-b-[8px] border-b-slate-200 hover:border-b-[#6B0D0D]">
                        <div className="w-20 h-20 bg-[#6B0D0D]/5 rounded-2xl flex items-center justify-center mb-8 text-[#6B0D0D] group-hover:bg-[#6B0D0D] group-hover:text-[#C5A021] transition-all">
                           {cat.icon}
                        </div>
                        <h4 className="text-xl md:text-2xl font-black text-slate-900 mb-6">{cat.title}</h4>
                        <ul className="space-y-4 text-slate-500 font-bold text-sm md:text-base opacity-90">
                           {cat.list.map((li, i) => (
                             <li key={i} className="flex gap-3 items-start">
                                <span className="w-1.5 h-1.5 bg-[#C5A021] rounded-full mt-2 shrink-0"></span>
                                {li}
                             </li>
                           ))}
                        </ul>
                     </div>
                   ))}
                </div>
             </div>
          </section>

          {/* Section: Courses */}
          <section id="courses" className="py-24 md:py-40 px-6 bg-white">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row items-center justify-between mb-16 md:mb-24 gap-8">
                 <div className="text-center md:text-right">
                   <h3 className="text-4xl md:text-6xl font-black text-[#6B0D0D] tracking-tighter">المخططات التعليمية</h3>
                   <div className="h-1.5 w-32 md:w-48 bg-[#C5A021] mt-5 mx-auto md:mr-0 rounded-full"></div>
                 </div>
                 <button className="px-10 py-4 bg-[#6B0D0D] text-[#C5A021] rounded-xl font-black text-base md:text-lg hover:bg-black transition-all shadow-xl">تصفح الكل</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
                {SAMPLE_COURSES.map(course => (
                  <div key={course.id} className="bg-white rounded-[3.5rem] border border-slate-100 p-8 md:p-10 shadow-sm hover:shadow-2xl transition-all group relative">
                     <div className="aspect-[16/9] rounded-[2.5rem] overflow-hidden relative mb-10 shadow-xl">
                        <img src={course.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]" alt={course.title} />
                        <div className="absolute top-6 left-6 bg-[#C5A021] text-[#6B0D0D] px-6 py-2 rounded-xl text-[10px] font-black shadow-2xl tracking-widest uppercase">
                           {course.category}
                        </div>
                     </div>
                     <div className="space-y-6">
                        <h4 className="text-2xl md:text-3xl lg:text-4xl font-black text-[#6B0D0D] leading-tight group-hover:translate-x-3 transition-all tracking-tight">{course.title}</h4>
                        <div className="flex items-center justify-between pt-8 border-t border-slate-50">
                           <div className="flex flex-col">
                             <span className="text-[10px] text-slate-300 font-black uppercase tracking-[0.2em] mb-1">الاستثمار</span>
                             <p className="text-3xl md:text-4xl font-black text-[#6B0D0D] tracking-tight">{course.price.toLocaleString()} <span className="text-xs font-medium">SDG</span></p>
                           </div>
                           <button onClick={() => {setAuthMode('signup'); setActiveTab('auth');}} className="w-16 h-16 bg-[#6B0D0D] text-[#C5A021] rounded-2xl flex items-center justify-center hover:scale-105 shadow-xl border border-[#C5A021]/30">
                             <ArrowRight size={28} />
                           </button>
                        </div>
                     </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="bg-[#121212] text-white py-24 md:py-40 px-6 border-t-[15px] border-[#6B0D0D] relative">
             <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 md:gap-24 relative z-10">
                <div className="lg:col-span-2 space-y-10">
                   <div className="flex items-center gap-5">
                      <Logo size={80} />
                      <div className="flex flex-col">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tighter italic leading-none">بيت <span className="text-[#C5A021]">المعماريين</span></h2>
                        <p className="text-[10px] font-bold text-[#C5A021]/60 tracking-[0.4em] uppercase mt-2">Architects House Group</p>
                      </div>
                   </div>
                   <p className="text-lg md:text-xl lg:text-2xl text-white/40 leading-[1.6] max-w-lg font-medium italic border-r-8 border-[#6B0D0D] pr-8 md:pr-10">
                      نحن نعمل على إثراء العلوم المعمارية ونظريات العمارة وتكوين مدرسة معمارية تناسب المستقبل وإضفاء الأفكار التي تخدمها وتخدم بلادنا ومجتمعاتنا.
                   </p>
                </div>
                <div className="space-y-10">
                   <h5 className="font-black text-[#C5A021] text-2xl lg:text-3xl italic tracking-tight underline decoration-[#6B0D0D] decoration-4">تواصل معنا</h5>
                   <ul className="space-y-6 text-white/50 text-base md:text-lg font-bold">
                      <li className="flex items-center gap-5 hover:text-[#C5A021] transition-all cursor-pointer group">
                        <div className="w-12 h-12 bg-[#6B0D0D] rounded-xl flex items-center justify-center text-[#C5A021] shadow-xl group-hover:scale-110 transition-all"><Send size={22} /></div>
                        +249 96 948 5590
                      </li>
                      <li className="flex items-center gap-5 hover:text-[#C5A021] transition-all cursor-pointer group">
                        <div className="w-12 h-12 bg-[#6B0D0D] rounded-xl flex items-center justify-center text-[#C5A021] shadow-xl group-hover:scale-110 transition-all"><Globe size={22} /></div>
                        الخرطوم، السودان
                      </li>
                   </ul>
                </div>
                <div className="space-y-10">
                   <h5 className="font-black text-[#C5A021] text-2xl lg:text-3xl italic tracking-tight underline decoration-[#6B0D0D] decoration-4">روابط سريعة</h5>
                   <ul className="space-y-4 text-white/30 text-sm md:text-base font-bold">
                      <li className="hover:text-white transition-all cursor-pointer">سياسة الخصوصية</li>
                      <li className="hover:text-white transition-all cursor-pointer">الشروط والأحكام</li>
                      <li className="hover:text-white transition-all cursor-pointer">الأسئلة الشائعة</li>
                      <li className="hover:text-white transition-all cursor-pointer">تحقق من الشهادة</li>
                   </ul>
                </div>
             </div>
             <div className="max-w-7xl mx-auto mt-24 md:mt-40 pt-12 border-t border-white/5 text-center">
               <p className="text-white/20 text-[10px] md:text-[12px] font-black uppercase tracking-[0.8em]">تنسيقية بيت المعماريين © 2024</p>
             </div>
          </footer>
        </div>
      )}

      {/* بوابة الدخول */}
      {activeTab === 'auth' && (
        <div className="min-h-screen flex items-center justify-center p-6 pt-24 animate-in zoom-in duration-500 relative bg-[#121212]">
           <div className="w-full max-w-6xl bg-white rounded-[4rem] shadow-2xl border-[12px] border-[#6B0D0D] overflow-hidden grid md:grid-cols-2 min-h-[800px]">
              <div className="bg-[#6B0D0D] p-16 md:p-24 text-white flex flex-col justify-between relative overflow-hidden">
                 <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')]"></div>
                 <div className="relative z-10 space-y-10">
                    <button onClick={() => setActiveTab('landing')} className="flex items-center gap-4 text-white/50 hover:text-[#C5A021] transition-all font-black text-[10px] uppercase tracking-widest">
                       <ArrowLeft size={16} /> العودة للمخطط الرئيسي
                    </button>
                    <Logo size={120} />
                    <h3 className="text-5xl md:text-6xl font-black leading-tight italic tracking-tighter">طلب <br/> <span className="text-[#C5A021]">المفتاح</span></h3>
                    <p className="text-white/60 text-lg md:text-xl font-medium leading-relaxed max-w-xs italic border-r-4 border-[#C5A021] pr-6">
                       "نحن لا نبني حسابات مستخدمين، نحن نوثق هويات معمارية."
                    </p>
                 </div>
              </div>
              <div className="p-12 md:p-20 flex flex-col justify-center items-center bg-[#FFFDFB]">
                 <div className="w-full max-w-sm space-y-10">
                    <div className="text-center">
                       <h4 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#6B0D0D] mb-3 italic">{authMode === 'signup' ? 'استلام المفتاح' : 'فتح البوابة'}</h4>
                       <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em]">Architects House Portal</p>
                    </div>
                    <div className="space-y-8">
                       {authMode === 'signup' && (
                         <div className="space-y-2">
                            <label className="text-[10px] font-black text-[#6B0D0D] uppercase tracking-widest px-3 opacity-50">الاسم المعماري الكامل</label>
                            <input type="text" placeholder="الاسم الرباعي" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-5 pr-6 pl-6 text-sm outline-none focus:border-[#6B0D0D] transition-all font-bold" />
                         </div>
                       )}
                       <div className="space-y-2">
                          <label className="text-[10px] font-black text-[#6B0D0D] uppercase tracking-widest px-3 opacity-50">الهوية الرقمية</label>
                          <input type="email" placeholder="email@architect.sd" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-5 pr-6 pl-6 text-sm outline-none focus:border-[#6B0D0D] transition-all font-bold" />
                       </div>
                       <div className="space-y-2">
                          <label className="text-[10px] font-black text-[#6B0D0D] uppercase tracking-widest px-3 opacity-50">كود الدخول</label>
                          <input type="password" placeholder="••••••••" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-5 pr-6 pl-6 text-sm outline-none focus:border-[#6B0D0D] transition-all font-bold" />
                       </div>
                       <button onClick={onFinishAuth} className="w-full py-6 md:py-7 bg-[#6B0D0D] text-[#C5A021] rounded-[2rem] font-black text-xl md:text-2xl shadow-xl hover:bg-black transition-all flex items-center justify-center gap-5 border-2 border-[#C5A021]/30">
                          {authMode === 'signup' ? 'تأكيد الطلب' : 'فتح البوابة'}
                          <ChevronRight size={28} />
                       </button>
                       <button onClick={() => setAuthMode(authMode === 'signup' ? 'login' : 'signup')} className="w-full text-center text-xs font-black text-slate-400 hover:text-[#6B0D0D] transition-all mt-4">
                          {authMode === 'signup' ? 'تملك مفتاحاً مسبقاً؟ ادخل هنا' : 'مستخدم جديد؟ اطلب مفتاحك'}
                       </button>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* Student Dashboard */}
      {activeTab === 'student' && user && (
        <div className="min-h-screen pt-32 pb-20 px-6 lg:px-12 max-w-7xl mx-auto space-y-16 md:space-y-24 animate-in fade-in duration-700">
           <div className="bg-[#121212] p-16 md:p-24 rounded-[4rem] text-white relative overflow-hidden border-[12px] border-[#6B0D0D] shadow-2xl">
              <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')]"></div>
              <div className="relative z-10 space-y-10 text-right">
                 <h2 className="text-4xl md:text-6xl lg:text-7xl font-black italic tracking-tighter">أهلاً مهندس <span className="shimmer-gold">{user.name}</span></h2>
                 <p className="text-white/40 text-lg md:text-2xl font-medium max-w-xl italic pr-8 border-r-4 border-[#C5A021] leading-relaxed">أنت الآن تشغل منصب <span className="text-[#C5A021] font-black uppercase tracking-widest text-sm md:text-lg">معماري متميز</span> في بيتنا المتواضع.</p>
                 <div className="flex flex-wrap gap-6">
                    <button className="bg-[#6B0D0D] text-[#C5A021] px-10 py-4 md:px-12 md:py-5 rounded-xl font-black text-base md:text-xl border-2 border-[#C5A021]/20 shadow-xl flex items-center gap-4 transition-transform hover:scale-105">
                       <Maximize2 size={24} /> متابعة المخططات
                    </button>
                    <button onClick={() => {setUser(null); setActiveTab('landing');}} className="bg-white/5 backdrop-blur-md px-10 py-4 md:px-12 md:py-5 rounded-xl font-black text-base md:text-xl border border-white/10 flex items-center gap-4 text-rose-400 transition-colors hover:bg-white/10">
                       مغادرة البيت
                    </button>
                 </div>
              </div>
              <Logo size={400} className="absolute -bottom-32 -left-32 opacity-10 rotate-12" />
           </div>

           <div className="space-y-12">
              <div className="flex flex-col md:flex-row items-center justify-between border-b border-slate-100 pb-8 gap-4">
                 <div>
                    <h3 className="text-3xl md:text-5xl font-black text-[#6B0D0D] italic tracking-tight">مكتبة المخططات</h3>
                    <p className="text-slate-400 font-bold tracking-[0.3em] text-[10px] md:text-[11px] uppercase mt-2">Available Masterclasses & Technical Files</p>
                 </div>
                 <div className="flex gap-4">
                    <button className="p-3 bg-slate-50 rounded-xl text-slate-300 hover:text-[#6B0D0D] transition-colors"><Search size={24} /></button>
                 </div>
              </div>
              <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
                 {SAMPLE_COURSES.map(course => (
                   <div key={course.id} className="group bg-white rounded-[4rem] border-2 border-slate-50 p-10 hover:shadow-2xl transition-all relative">
                      <div className="aspect-[16/10] rounded-[2.5rem] overflow-hidden relative mb-10 shadow-2xl">
                         <img src={course.image} className="w-full h-full object-cover group-hover:scale-