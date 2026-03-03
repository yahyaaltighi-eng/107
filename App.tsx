import React, { useState, useEffect, useRef } from 'react';
import { 
  Printer, Edit3, Image as ImageIcon, Upload, Trash2, 
  Settings2, Type, Layout, Save, FolderOpen, Plus, FileText,
  AlignRight, AlignCenter, AlignLeft, AlignJustify, Bold, Italic, Underline,
  QrCode, CheckCircle, Sparkles, Minus, Download, Frame, Camera,
  ChevronRight, ChevronLeft, FilePlus
} from 'lucide-react';

// ==========================================
// CONSTANTS & DEFAULTS
// ==========================================
const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;
const A4_PIXEL_WIDTH = 794; 
const CURRENT_YEAR = new Date().getFullYear();

const DEFAULT_PAGE_CONTENT = '<div style="text-align: right;"><b>نحيل إليكم صورة من قرار معالي السيد/ وزير التعليم التقني والفني رقم ( 345 ) لسنة 2025 م بشأن شروط قبول الطلاب بالمعاهد الفنية المتوسطة للعام الدراسي 2025 - 2026 م .</b><br><br>نأمل منكم الاطلاع والتعميم على كافة الجهات التابعة لكم.</div>';

const DEFAULT_DATA = {
  headerRight1: 'دولة ليبيا',
  headerRight2: 'وزارة التربية والتعليم',
  headerRight3: 'مراقبة التربية والتعليم سلوق',
  headerLeft1: 'STATE OF LIBYA',
  headerLeft2: 'MINISTRY OF EDUCATION',
  headerLeft3: 'Suluq Office Of Education',
  mainLogo: '', 
  signatureImg: '',
  date: `02 / 03 / ${CURRENT_YEAR} م`,
  refNum: `م.ت.س / 1 / ${CURRENT_YEAR}`,
  addressee: 'السادة المحترمين / مدراء مكاتب المعاهد الفنية المتوسطة بالمناطق',
  greeting: 'بعد التحية ،،،',
  pages: [DEFAULT_PAGE_CONTENT],
  closing: 'تفضلوا بالاستلام وذلك لوضع القرار موضع التنفيذ',
  signatorName: 'أ. صلاح الدين سلامة السائح',
  signatorTitle: 'مدير إدارة المعاهد الفنية المتوسطة',
  ccList: 'السيد المحترم / رئيس قسم شؤون المعاهد\nالسيد المحترم / رئيس قسم المتابعة وتقييم الأداء\nالملف الدوري العام\nم.أمال الجواب',
  footerRight: 'هاتف: 218923304033\nهاتف: 218911947794',
  footerCenter: 'الموقع الإلكتروني : www.tve.gov.ly\nالبريد الإلكتروني : info@tve.gov.ly',
  footerLeft: 'سلوق - ليبيا\nSuluq - Libya',
};

const DEFAULT_SETTINGS = {
  fonts: {
    header: 'Cairo',
    title: 'Cairo',
    body: 'Amiri',
    sign: 'Cairo',
    cc: 'Tajawal',
    footer: 'Cairo'
  },
  sizes: {
    header: 18,
    title: 24,
    body: 22,
    signName: 22,
    signTitle: 18,
    cc: 11,
    footer: 11
  },
  lineHeight: 1.8, 
  watermarkOpacity: 4,
  showQR: true,
  frameStyle: 1, 
  offsets: {
    headerRight: 0, headerLeft: 0, dateRef: 0, content: 0, signature: 0, cc: 0, footer: 0
  },
  formatting: {
    addressee: { bold: true, italic: false, align: 'center' },
    signatorName: { bold: true, italic: false, align: 'center' },
    signatorTitle: { bold: true, italic: false, align: 'center' },
    ccList: { bold: true, italic: false, align: 'right' },
    footer: { bold: true, italic: false }
  }
};

const FONTS_LIST = [
  { id: 'Amiri', name: 'الأميري (رسمي)' },
  { id: 'Cairo', name: 'كايرو (عصري)' },
  { id: 'Tajawal', name: 'تجوال (دقيق)' },
  { id: 'Almarai', name: 'المراعي (هندسي)' },
  { id: 'Readex Pro', name: 'ريدكس برو (حكومي)' },
  { id: 'Aref Ruqaa', name: 'عارف رقعة (توقيع)' },
  { id: 'Noto Naskh Arabic', name: 'نوتو نسخ (مطبعي)' },
];

const getFontFamily = (fontName: string) => {
  const sansFonts = ['Cairo', 'Tajawal', 'Almarai', 'Readex Pro'];
  return `"${fontName}", ${sansFonts.includes(fontName) ? 'sans-serif' : 'serif'}`;
};

// ==========================================
// ADVANCED UI COMPONENTS
// ==========================================

const RichTextEditor = ({ value, onChange, dir = "rtl" }: any) => {
  const editorRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (editorRef.current && (value || '') !== editorRef.current.innerHTML) {
      editorRef.current.innerHTML = value || '';
    }
  }, [value]);
  const execCmd = (command: string, arg: string | undefined = undefined) => {
    document.execCommand(command, false, arg as any);
    editorRef.current?.focus();
    onChange(editorRef.current?.innerHTML);
  };
  return (
    <div className="border border-slate-700/50 rounded-lg overflow-hidden bg-slate-800/80 shadow-inner">
      <div className="flex flex-wrap items-center gap-1 p-2 bg-slate-900 border-b border-slate-700/50">
        <button onClick={() => execCmd('bold')} className="p-1.5 rounded text-slate-400 hover:text-amber-400 transition-colors"><Bold size={14} /></button>
        <button onClick={() => execCmd('italic')} className="p-1.5 rounded text-slate-400 hover:text-amber-400 transition-colors"><Italic size={14} /></button>
        <button onClick={() => execCmd('underline')} className="p-1.5 rounded text-slate-400 hover:text-amber-400 transition-colors"><Underline size={14} /></button>
        <div className="w-[1px] h-4 bg-slate-700 mx-1"></div>
        <button onClick={() => execCmd('justifyRight')} className="p-1.5 rounded text-slate-400 hover:text-amber-400 transition-colors"><AlignRight size={14} /></button>
        <button onClick={() => execCmd('justifyCenter')} className="p-1.5 rounded text-slate-400 hover:text-amber-400 transition-colors"><AlignCenter size={14} /></button>
        <button onClick={() => execCmd('justifyLeft')} className="p-1.5 rounded text-slate-400 hover:text-amber-400 transition-colors"><AlignLeft size={14} /></button>
        <button onClick={() => execCmd('justifyFull')} className="p-1.5 rounded text-slate-400 hover:text-amber-400 transition-colors"><AlignJustify size={14} /></button>
      </div>
      <div ref={editorRef} contentEditable onInput={() => onChange(editorRef.current?.innerHTML)} onBlur={() => onChange(editorRef.current?.innerHTML)} className="w-full p-4 min-h-[120px] outline-none text-[14px] text-slate-100 font-cairo leading-relaxed" style={{ direction: dir }} />
    </div>
  );
};

const SmartInput = ({ label, name, value, onChange, as='input', rows, nudgeKey, formattingKey, sizeKey, settings, onSettingChange }: any) => {
  const currentFmt = settings?.formatting?.[formattingKey] || {};
  const currentNudge = settings?.offsets?.[nudgeKey] || 0;
  const currentSize = settings?.sizes?.[sizeKey] || 14;

  return (
    <div className="mb-4 bg-slate-800/30 p-3 rounded-xl border border-slate-700/30">
      <div className="flex flex-wrap justify-between items-center mb-2 gap-2">
        <label className="block text-[11px] font-bold text-amber-500 uppercase tracking-wider">{label}</label>
        <div className="flex flex-wrap gap-2 items-center">
          
          {sizeKey && (
             <div className="flex gap-1 bg-slate-900 rounded-lg p-0.5 border border-slate-700" title="حجم الخط">
               <button onClick={()=>onSettingChange('sizes', { ...(settings.sizes||{}), [sizeKey]: Math.max(8, currentSize - 1) })} className="px-2 text-slate-400 hover:text-amber-400 font-bold">-</button>
               <span className="text-[10px] text-white self-center w-3 text-center">{currentSize}</span>
               <button onClick={()=>onSettingChange('sizes', { ...(settings.sizes||{}), [sizeKey]: currentSize + 1 })} className="px-2 text-slate-400 hover:text-amber-400 font-bold">+</button>
             </div>
          )}

          {formattingKey && (
            <div className="flex gap-1 bg-slate-900 rounded-lg p-0.5 border border-slate-700">
              <button onClick={()=>onSettingChange('formatting', { ...(settings.formatting||{}), [formattingKey]: { ...currentFmt, bold: !currentFmt.bold } })} className={`p-1.5 rounded ${currentFmt.bold ? 'bg-amber-500 text-slate-900' : 'text-slate-400 hover:text-amber-400'}`}><Bold size={12}/></button>
              <button onClick={()=>onSettingChange('formatting', { ...(settings.formatting||{}), [formattingKey]: { ...currentFmt, italic: !currentFmt.italic } })} className={`p-1.5 rounded ${currentFmt.italic ? 'bg-amber-500 text-slate-900' : 'text-slate-400 hover:text-amber-400'}`}><Italic size={12}/></button>
              {currentFmt.align !== undefined && (
                <>
                  <div className="w-[1px] bg-slate-700 mx-0.5"></div>
                  <button onClick={()=>onSettingChange('formatting', { ...(settings.formatting||{}), [formattingKey]: { ...currentFmt, align: 'right' } })} className={`p-1.5 rounded ${currentFmt.align==='right' ? 'bg-amber-500 text-slate-900' : 'text-slate-400 hover:text-amber-400'}`}><AlignRight size={12}/></button>
                  <button onClick={()=>onSettingChange('formatting', { ...(settings.formatting||{}), [formattingKey]: { ...currentFmt, align: 'center' } })} className={`p-1.5 rounded ${currentFmt.align==='center' ? 'bg-amber-500 text-slate-900' : 'text-slate-400 hover:text-amber-400'}`}><AlignCenter size={12}/></button>
                </>
              )}
            </div>
          )}
          {nudgeKey && (
            <div className="flex gap-1 bg-slate-900 rounded-lg p-0.5 border border-slate-700" title="إزاحة النص">
              <button onClick={()=>onSettingChange('offsets', { ...(settings.offsets||{}), [nudgeKey]: currentNudge - 5 })} className="p-1.5 text-slate-400 hover:text-amber-400"><ChevronRight size={14}/></button>
              <button onClick={()=>onSettingChange('offsets', { ...(settings.offsets||{}), [nudgeKey]: currentNudge + 5 })} className="p-1.5 text-slate-400 hover:text-amber-400"><ChevronLeft size={14}/></button>
            </div>
          )}
        </div>
      </div>
      {as === 'textarea' ? (
        <textarea name={name} value={value || ''} onChange={(e: any) => onChange(e)} rows={rows || 2} className="w-full px-3 py-2 border border-slate-700/50 rounded-lg shadow-inner focus:outline-none focus:border-amber-500 bg-slate-900/50 text-[13px] text-white resize-y" />
      ) : (
        <input type="text" name={name} value={value || ''} onChange={(e: any) => onChange(e)} className="w-full px-3 py-2 border border-slate-700/50 rounded-lg shadow-inner focus:outline-none focus:border-amber-500 bg-slate-900/50 text-[13px] text-white" />
      )}
    </div>
  );
};

// ==========================================
// 10 ROYAL SVG FRAMES ENGINE
// ==========================================
const FrameEngine = ({ styleType }: any) => {
  const goldGradient = <linearGradient id="goldG" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#c5a059" /><stop offset="50%" stopColor="#ffd700" /><stop offset="100%" stopColor="#996515" /></linearGradient>;
  
  const F1 = () => ( 
    <svg className="absolute inset-0 pointer-events-none z-0" width="100%" height="100%" viewBox="0 0 210 297" preserveAspectRatio="none">
      <defs>{goldGradient}</defs>
      <path d="M 8 8 L 81 8 A 24 24 0 0 0 129 8 L 202 8 L 202 289 L 8 289 Z" fill="none" stroke="#a37c35" strokeWidth="0.4" />
      <path d="M 10 10 L 83 10 A 22 22 0 0 0 127 10 L 200 10 L 200 287 L 10 287 Z" fill="none" stroke="url(#goldG)" strokeWidth="2.5" />
      <path d="M 10 10 L 83 10 A 22 22 0 0 0 127 10 L 200 10 L 200 287 L 10 287 Z" fill="none" stroke="#5c3a05" strokeWidth="2.5" strokeDasharray="3 2" opacity="0.5" />
      <path d="M 12 12 L 85 12 A 20 20 0 0 0 125 12 L 198 12 L 198 285 L 12 285 Z" fill="none" stroke="#a37c35" strokeWidth="0.4" />
    </svg>
  );
  const F2 = () => (
    <svg className="absolute inset-0 pointer-events-none z-0" width="100%" height="100%" viewBox="0 0 210 297" preserveAspectRatio="none">
      <defs>{goldGradient}</defs>
      <path d="M 10 10 L 200 10 L 200 287 L 10 287 Z" fill="none" stroke="url(#goldG)" strokeWidth="3" />
      <path d="M 15 15 L 195 15 L 195 282 L 15 282 Z" fill="none" stroke="#a37c35" strokeWidth="0.8" />
    </svg>
  );
  const F3 = () => (
    <svg className="absolute inset-0 pointer-events-none z-0" width="100%" height="100%" viewBox="0 0 210 297" preserveAspectRatio="none">
      <defs>{goldGradient}</defs>
      <path d="M 83 10 L 10 10 L 10 287 L 200 287 L 200 10 L 127 10" fill="none" stroke="url(#goldG)" strokeWidth="3" />
      <path d="M 81 12 L 12 12 L 12 285 L 198 285 L 198 12 L 129 12" fill="none" stroke="#a37c35" strokeWidth="0.6" />
    </svg>
  );
  const F4 = () => (
    <svg className="absolute inset-0 pointer-events-none z-0" width="100%" height="100%" viewBox="0 0 210 297" preserveAspectRatio="none">
      <defs>{goldGradient}</defs>
      <path d="M 10 15 L 15 10 L 80 10 L 90 32 L 120 32 L 130 10 L 195 10 L 200 15 L 200 282 L 195 287 L 15 287 L 10 282 Z" fill="none" stroke="url(#goldG)" strokeWidth="2.5" />
      <path d="M 13 18 L 18 13 L 78 13 L 88 35 L 122 35 L 132 13 L 192 13 L 197 18 L 197 279 L 192 284 L 18 284 L 13 279 Z" fill="none" stroke="#a37c35" strokeWidth="0.5" opacity="0.8"/>
    </svg>
  );
  const F5 = () => (
    <svg className="absolute inset-0 pointer-events-none z-0" width="100%" height="100%" viewBox="0 0 210 297" preserveAspectRatio="none">
      <path d="M 10 10 L 80 10 Q 105 20 130 10 L 200 10 L 200 287 L 10 287 Z" fill="none" stroke="#c5a059" strokeWidth="1.5" />
      <path d="M 12 12 L 80 12 Q 105 22 130 12 L 198 12 L 198 285 L 12 285 Z" fill="none" stroke="#c5a059" strokeWidth="0.5" opacity="0.6" />
    </svg>
  );
  const F6 = () => (
    <svg className="absolute inset-0 pointer-events-none z-0" width="100%" height="100%" viewBox="0 0 210 297" preserveAspectRatio="none">
      <defs>{goldGradient}</defs>
      <path d="M 10 25 L 25 10 L 75 10 L 85 32 L 125 32 L 135 10 L 185 10 L 200 25 L 200 272 L 185 287 L 25 287 L 10 272 Z" fill="none" stroke="url(#goldG)" strokeWidth="2.5" />
      <path d="M 14 27 L 27 14 L 73 14 L 83 36 L 127 36 L 137 14 L 183 14 L 196 27 L 196 270 L 183 283 L 27 283 L 14 270 Z" fill="none" stroke="#a37c35" strokeWidth="0.6" opacity="0.8"/>
    </svg>
  );
  const F7 = () => (
    <svg className="absolute inset-0 pointer-events-none z-0" width="100%" height="100%" viewBox="0 0 210 297" preserveAspectRatio="none">
       <defs>{goldGradient}</defs>
       <rect x="8" y="8" width="194" height="281" fill="none" stroke="#a37c35" strokeWidth="0.5" />
       <path d="M 12 12 L 75 12 L 75 35 L 135 35 L 135 12 L 198 12 L 198 285 L 12 285 Z" fill="none" stroke="url(#goldG)" strokeWidth="2" />
       <rect x="10" y="10" width="4" height="4" fill="#a37c35" />
       <rect x="196" y="10" width="4" height="4" fill="#a37c35" />
       <rect x="10" y="283" width="4" height="4" fill="#a37c35" />
       <rect x="196" y="283" width="4" height="4" fill="#a37c35" />
    </svg>
  );
  const F8 = () => (
    <svg className="absolute inset-0 pointer-events-none z-0" width="100%" height="100%" viewBox="0 0 210 297" preserveAspectRatio="none">
      <defs>{goldGradient}</defs>
      <path d="M 15 10 L 80 10 A 25 25 0 0 0 130 10 L 195 10 L 200 15 L 200 282 L 195 287 L 15 287 L 10 282 Z" fill="none" stroke="url(#goldG)" strokeWidth="3" />
      <path d="M 18 13 L 78 13 A 22 22 0 0 0 132 13 L 192 13 L 197 18 L 197 279 L 192 284 L 18 284 L 13 279 Z" fill="none" stroke="#c5a059" strokeWidth="1" />
      <circle cx="15" cy="15" r="2" fill="#c5a059" />
      <circle cx="195" cy="15" r="2" fill="#c5a059" />
      <circle cx="15" cy="282" r="2" fill="#c5a059" />
      <circle cx="195" cy="282" r="2" fill="#c5a059" />
    </svg>
  );
  const F9 = () => (
    <svg className="absolute inset-0 pointer-events-none z-0" width="100%" height="100%" viewBox="0 0 210 297" preserveAspectRatio="none">
      <defs>{goldGradient}</defs>
      <path d="M 10 20 Q 10 10 20 10 L 75 10 C 85 10, 85 35, 105 35 C 125 35, 125 10, 135 10 L 190 10 Q 200 10 200 20 L 200 277 Q 200 287 190 287 L 20 287 Q 10 287 10 277 Z" fill="none" stroke="url(#goldG)" strokeWidth="2.5" />
      <path d="M 13 22 Q 13 13 22 13 L 72 13 C 80 13, 82 32, 105 32 C 128 32, 130 13, 138 13 L 188 13 Q 197 13 197 22 L 197 275 Q 197 284 188 284 L 22 284 Q 13 284 13 275 Z" fill="none" stroke="#a37c35" strokeWidth="0.5" />
    </svg>
  );
  const F10 = () => (
    <svg className="absolute inset-0 pointer-events-none z-0" width="100%" height="100%" viewBox="0 0 210 297" preserveAspectRatio="none">
      <defs>{goldGradient}</defs>
      <path d="M 8 8 L 81 8 A 24 24 0 0 0 129 8 L 202 8 L 202 289 L 8 289 Z" fill="none" stroke="#c5a059" strokeWidth="0.5" />
      <path d="M 10 10 L 83 10 A 22 22 0 0 0 127 10 L 200 10 L 200 287 L 10 287 Z" fill="none" stroke="url(#goldG)" strokeWidth="2" />
      <path d="M 12 12 L 85 12 A 20 20 0 0 0 125 12 L 198 12 L 198 285 L 12 285 Z" fill="none" stroke="#c5a059" strokeWidth="0.5" />
    </svg>
  );

  switch(styleType) { 
    case 2: return <F2/>; case 3: return <F3/>; case 4: return <F4/>; case 5: return <F5/>; 
    case 6: return <F6/>; case 7: return <F7/>; case 8: return <F8/>; case 9: return <F9/>; case 10: return <F10/>; 
    default: return <F1/>; 
  }
};

const ElegantSwoosh = ({ isRight }: any) => (
  <svg className={`w-[50mm] h-[6mm] mt-0.5 ${isRight ? 'ml-auto' : 'mr-auto'}`} viewBox="0 0 100 15" preserveAspectRatio="none">
    {isRight ? <path d="M95,2 C70,0 40,6 5,12 C2,13 5,14 10,13 C30,9 60,6 85,8" fill="none" stroke="#c5a059" strokeWidth="1.2" strokeLinecap="round"/>
             : <path d="M5,2 C30,0 60,6 95,12 C98,13 95,14 90,13 C70,9 40,6 15,8" fill="none" stroke="#c5a059" strokeWidth="1.2" strokeLinecap="round"/>}
  </svg>
);

const WaveFooter = () => (
  <svg className="w-full h-[3mm] shrink-0" viewBox="0 0 200 6" preserveAspectRatio="none">
    <path d="M0,3 Q5,0 10,3 T20,3 T30,3 T40,3 T50,3 T60,3 T70,3 T80,3 T90,3 T100,3 T110,3 T120,3 T130,3 T140,3 T150,3 T160,3 T170,3 T180,3 T190,3 T200,3" fill="none" stroke="#c5a059" strokeWidth="0.8" />
  </svg>
);

// ==========================================
// MAIN APP COMPONENT
// ==========================================
export default function App() {
  const [data, setData] = useState(DEFAULT_DATA);
  
  const [settings, setSettings] = useState(() => {
    try {
      const savedSettings = localStorage.getItem('royal_v14_settings');
      if (savedSettings) {
        const parsed = JSON.parse(savedSettings);
        return {
          ...DEFAULT_SETTINGS,
          ...parsed,
          fonts: { ...DEFAULT_SETTINGS.fonts, ...(parsed?.fonts || {}) },
          sizes: { ...DEFAULT_SETTINGS.sizes, ...(parsed?.sizes || {}) },
          offsets: { ...DEFAULT_SETTINGS.offsets, ...(parsed?.offsets || {}) },
          formatting: {
            addressee: { ...DEFAULT_SETTINGS.formatting.addressee, ...(parsed?.formatting?.addressee || {}) },
            signatorName: { ...DEFAULT_SETTINGS.formatting.signatorName, ...(parsed?.formatting?.signatorName || {}) },
            signatorTitle: { ...DEFAULT_SETTINGS.formatting.signatorTitle, ...(parsed?.formatting?.signatorTitle || {}) },
            ccList: { ...DEFAULT_SETTINGS.formatting.ccList, ...(parsed?.formatting?.ccList || {}) },
            footer: { ...DEFAULT_SETTINGS.formatting.footer, ...(parsed?.formatting?.footer || {}) }
          }
        };
      }
    } catch(e) { console.error("Settings parse error", e); }
    return DEFAULT_SETTINGS;
  });

  const [activeTab, setActiveTab] = useState('data'); 
  const [activePageIndex, setActivePageIndex] = useState(0);
  
  const [savedDocs, setSavedDocs] = useState<any>({});
  const [externalDocs, setExternalDocs] = useState<any[]>([]);
  const [pdfRefInput, setPdfRefInput] = useState('');
  
  const [showSavedMsg, setShowSavedMsg] = useState(false);
  const [scale, setScale] = useState(1);
  const workspaceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const loadedDocs = localStorage.getItem('royal_v14_archive');
      if (loadedDocs) setSavedDocs(JSON.parse(loadedDocs));
      
      const loadedPdfs = localStorage.getItem('royal_v14_pdfs');
      if (loadedPdfs) setExternalDocs(JSON.parse(loadedPdfs));
    } catch(e) { console.error("Archive parse error", e); }

    const handleResize = () => {
      if (workspaceRef.current) {
        const availableWidth = workspaceRef.current.offsetWidth - 40;
        if (availableWidth < A4_PIXEL_WIDTH) setScale(availableWidth / A4_PIXEL_WIDTH);
        else setScale(1);
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    localStorage.setItem('royal_v14_settings', JSON.stringify(settings));
  }, [settings]);

  const handleDataChangeDirect = (name: string, value: any) => setData((prev: any) => ({ ...prev, [name]: value }));
  
  const handleSettingChange = (name: string, value: any) => {
    setSettings((prev: any) => ({ ...prev, [name]: value }));
  };

  const handlePageContentChange = (htmlContent: string) => {
    const newPages = [...data.pages];
    newPages[activePageIndex] = htmlContent;
    setData(prev => ({ ...prev, pages: newPages }));
  };

  const addPage = () => {
    setData(prev => ({ ...prev, pages: [...(prev.pages || []), ''] }));
    setActivePageIndex((data.pages || []).length);
  };
  
  const removePage = (idx: number) => {
    if ((data.pages || []).length <= 1) return;
    const newPages = data.pages.filter((_: any, i: number) => i !== idx);
    setData(prev => ({ ...prev, pages: newPages }));
    setActivePageIndex(Math.max(0, activePageIndex - 1));
  };

  const saveDocument = () => {
    if (!data.refNum) { alert("الرجاء إدخال رقم إشاري للحفظ"); return; }
    const newDocs = { ...savedDocs, [data.refNum]: { data, timestamp: new Date().toLocaleString('ar-LY') } };
    setSavedDocs(newDocs);
    localStorage.setItem('royal_v14_archive', JSON.stringify(newDocs));
    setShowSavedMsg(true);
    setTimeout(() => setShowSavedMsg(false), 3000);
  };

  const loadDocument = (ref: string) => {
    if (window.confirm('استبدال البيانات الحالية بالوثيقة المحفوظة؟')) {
      const docData = savedDocs[ref].data;
      setData({ ...DEFAULT_DATA, ...docData });
      setActivePageIndex(0);
    }
  };

  const deleteDocument = (ref: string) => {
    if (window.confirm('حذف نهائياً؟')) {
      const newDocs = { ...savedDocs };
      delete newDocs[ref];
      setSavedDocs(newDocs);
      localStorage.setItem('royal_v14_archive', JSON.stringify(newDocs));
    }
  };

  const generateSequentialRef = () => {
    let maxId = 0;
    Object.keys(savedDocs).forEach(ref => {
      const match = ref.match(/م\.ت\.س\s*\/\s*(\d+)/);
      if (match) {
        const num = parseInt(match[1], 10);
        if (num > maxId) maxId = num;
      }
    });
    const currentMatch = data.refNum.match(/م\.ت\.س\s*\/\s*(\d+)/);
    if(currentMatch) {
       const currentNum = parseInt(currentMatch[1], 10);
       if (currentNum > maxId) maxId = currentNum;
    }
    setData(prev => ({ ...prev, refNum: `م.ت.س / ${maxId + 1} / ${CURRENT_YEAR}` }));
  };

  const handleImageUpload = (e: any, field: string) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => handleDataChangeDirect(field, reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handlePdfUpload = (e: any) => {
    const file = e.target.files[0];
    if (file && file.type === "application/pdf") {
      if (!pdfRefInput) { alert("أدخل الرقم الإشاري للملف المرفق أولاً!"); return; }
      if (file.size > 2 * 1024 * 1024) {
        alert("تنبيه: الملف كبير نسبياً قد لا يتم حفظه بشكل دائم في المتصفح، لكن سيتم عرضه في الجلسة الحالية.");
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const newPdf = { ref: pdfRefInput, name: file.name, data: reader.result, date: new Date().toLocaleString('ar-LY') };
        const newDocs = [...externalDocs, newPdf];
        setExternalDocs(newDocs);
        try { localStorage.setItem('royal_v14_pdfs', JSON.stringify(newDocs)); } catch(err) { console.error(err); }
        setPdfRefInput('');
      };
      reader.readAsDataURL(file);
    }
  };

  const removePdf = (idx: number) => {
    const newDocs = externalDocs.filter((_: any, i: number) => i !== idx);
    setExternalDocs(newDocs);
    localStorage.setItem('royal_v14_pdfs', JSON.stringify(newDocs));
  }

  const handlePDFExport = () => {
    window.print();
  };

  const customStyles = `
    @import url('https://fonts.googleapis.com/css2?family=Almarai:wght@400;700;800&family=Amiri:wght@400;700;900&family=Aref+Ruqaa:wght@400;700&family=Cairo:wght@400;600;700;900&family=Noto+Naskh+Arabic:wght@400;700&family=Readex+Pro:wght@400;600;700&family=Tajawal:wght@400;500;700;900&display=swap');

    body { background-color: #020617; margin: 0; padding: 0; }
    .font-cairo { font-family: 'Cairo', sans-serif; }

    @page { size: A4; margin: 0; }

    @media print {
      body { background-color: white; }
      .no-print { display: none !important; }
      .scale-wrapper { transform: none !important; margin: 0 !important; }
      .workspace-container { padding: 0 !important; gap: 0 !important; justify-content: flex-start !important; align-items: flex-start !important; }
      
      .a4-canvas {
        margin: 0 !important;
        box-shadow: none !important;
        width: 210mm !important;
        height: 297mm !important;
        page-break-after: always;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }
      .a4-canvas:last-child { page-break-after: auto; }
    }

    .a4-canvas {
      width: ${A4_WIDTH_MM}mm;
      height: ${A4_HEIGHT_MM}mm;
      background: white;
      box-shadow: 0 25px 60px -15px rgba(0,0,0,0.8);
      position: relative;
      box-sizing: border-box;
      padding: 15mm; 
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
    
    .canvas-rich-text b, .canvas-rich-text strong { font-weight: 900; }
    .canvas-rich-text i, .canvas-rich-text em { font-style: italic; }
    .canvas-rich-text u { text-decoration: underline; }
  `;

  return (
    <div className="flex h-screen overflow-hidden font-cairo bg-slate-950 text-slate-200" dir="rtl">
      <style>{customStyles}</style>

      {/* CONTROL PANEL */}
      <div className="w-[380px] lg:w-[460px] bg-slate-900/95 backdrop-blur-2xl border-l border-slate-700/50 shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col no-print z-20 shrink-0 relative">
        
        <div className="p-5 bg-gradient-to-b from-slate-800 to-slate-900/80 flex items-center justify-between border-b border-amber-500/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.4)]">
              <Sparkles size={20} className="text-slate-900" />
            </div>
            <div>
              <h1 className="font-black text-[18px] tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">منظومة السيادة الإدارية</h1>
              <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">V14 The Immortal Engine</p>
            </div>
          </div>
          {showSavedMsg && <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 animate-pulse"><CheckCircle size={12}/> حفظ</div>}
        </div>

        <div className="flex p-2 bg-slate-900/50 gap-1 border-b border-slate-800 shrink-0 overflow-x-auto custom-scrollbar">
          {[
            { id: 'data', icon: Edit3, label: 'البيانات' },
            { id: 'design', icon: Layout, label: 'التصميم' },
            { id: 'frames', icon: Frame, label: 'الإطارات' },
            { id: 'archive', icon: FolderOpen, label: 'الأرشيف' }
          ].map(tab => (
            <button key={tab.id} className={`flex-1 min-w-[70px] py-2 rounded-lg flex flex-col items-center justify-center gap-1 transition-all ${activeTab === tab.id ? 'bg-amber-500 text-slate-900 shadow-lg font-black' : 'text-slate-400 hover:bg-slate-700 hover:text-white'}`} onClick={() => setActiveTab(tab.id)}>
              <tab.icon size={14}/> <span className="text-[10px]">{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-5 custom-scrollbar space-y-6">
          
          {/* TAB 1: DATA */}
          {activeTab === 'data' && (
             <div className="space-y-6 animate-in fade-in duration-300">
                
                {/* HEADERS & DATE SECTION */}
                <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 relative">
                   <div className="absolute -top-3 left-4 bg-slate-900 px-2 text-[10px] font-bold text-amber-500 border border-slate-700 rounded-full">الترويسة & التاريخ</div>
                   
                   <div className="flex gap-2 justify-end mb-4">
                      <div className="flex gap-1 bg-slate-900 rounded-lg p-1 border border-slate-700" title="إزاحة الترويسات اليمين">
                        <span className="text-[10px] text-slate-500 self-center px-1">يمين</span>
                        <button onClick={()=>{const n=settings?.offsets?.headerRight||0; handleSettingChange('offsets',{...(settings.offsets||{}), headerRight: n-5})}} className="p-1 hover:text-amber-400"><ChevronRight size={12}/></button>
                        <button onClick={()=>{const n=settings?.offsets?.headerRight||0; handleSettingChange('offsets',{...(settings.offsets||{}), headerRight: n+5})}} className="p-1 hover:text-amber-400"><ChevronLeft size={12}/></button>
                      </div>
                      <div className="flex gap-1 bg-slate-900 rounded-lg p-1 border border-slate-700" title="إزاحة الترويسات اليسار">
                        <span className="text-[10px] text-slate-500 self-center px-1">يسار</span>
                        <button onClick={()=>{const n=settings?.offsets?.headerLeft||0; handleSettingChange('offsets',{...(settings.offsets||{}), headerLeft: n-5})}} className="p-1 hover:text-amber-400"><ChevronRight size={12}/></button>
                        <button onClick={()=>{const n=settings?.offsets?.headerLeft||0; handleSettingChange('offsets',{...(settings.offsets||{}), headerLeft: n+5})}} className="p-1 hover:text-amber-400"><ChevronLeft size={12}/></button>
                      </div>
                   </div>

                   <div className="grid grid-cols-2 gap-4 mt-2">
                     <div>
                       <label className="block text-[11px] font-bold text-amber-500 uppercase mb-1">التاريخ</label>
                       <input type="text" value={data.date} onChange={(e) => handleDataChangeDirect('date', e.target.value)} dir="rtl" className="w-full px-3 py-2 border border-slate-700/50 rounded-lg shadow-inner focus:outline-none focus:border-amber-500 bg-slate-900/50 text-[13px] text-white" />
                     </div>
                     <div>
                       <div className="flex justify-between items-center mb-1">
                         <label className="block text-[11px] font-bold text-amber-500 uppercase">الإشاري</label>
                         <button onClick={generateSequentialRef} className="text-[9px] bg-slate-700 hover:bg-amber-500 hover:text-slate-900 text-slate-300 px-2 py-0.5 rounded-lg">تسلسل آلي</button>
                       </div>
                       <input type="text" value={data.refNum} onChange={(e) => handleDataChangeDirect('refNum', e.target.value)} dir="rtl" className="w-full px-3 py-2 border border-slate-700/50 rounded-lg shadow-inner focus:outline-none focus:border-amber-500 bg-slate-900/50 text-[13px] text-white font-bold" />
                     </div>
                   </div>
                   <div className="flex justify-end mt-2">
                     <div className="flex gap-1 bg-slate-900 rounded-lg p-1 border border-slate-700">
                        <span className="text-[10px] text-slate-500 self-center px-1">إزاحة التاريخ/الإشاري</span>
                        <button onClick={()=>{const n=settings?.offsets?.dateRef||0; handleSettingChange('offsets',{...(settings.offsets||{}), dateRef: n-5})}} className="p-1 hover:text-amber-400"><ChevronRight size={12}/></button>
                        <button onClick={()=>{const n=settings?.offsets?.dateRef||0; handleSettingChange('offsets',{...(settings.offsets||{}), dateRef: n+5})}} className="p-1 hover:text-amber-400"><ChevronLeft size={12}/></button>
                      </div>
                   </div>
                </div>
                
                {/* BODY & MESSAGE SECTION */}
                <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 relative mt-8">
                   <div className="absolute -top-3 left-4 bg-slate-900 px-2 text-[10px] font-bold text-amber-500 border border-slate-700 rounded-full">الرسالة والمحتوى</div>
                   
                   <SmartInput label="الموضوع/المخاطب" name="addressee" value={data.addressee} onChange={(e: any) => handleDataChangeDirect('addressee', e.target.value)} as="textarea" rows={2} formattingKey="addressee" sizeKey="title" nudgeKey="content" settings={settings} onSettingChange={handleSettingChange}/>
                   
                   <SmartInput label="التحية" name="greeting" value={data.greeting} onChange={(e: any) => handleDataChangeDirect('greeting', e.target.value)} sizeKey="body" settings={settings} onSettingChange={handleSettingChange} />
                   
                   <div className="mb-4 mt-4">
                     <div className="flex justify-between items-center mb-2">
                       <label className="block text-[11px] font-bold text-amber-500 uppercase">محتوى (الصفحة {activePageIndex + 1})</label>
                       <div className="flex gap-1">
                         <button onClick={addPage} className="text-[10px] flex items-center gap-1 bg-slate-700 hover:bg-amber-500 hover:text-slate-900 px-2 py-1 rounded-lg"><Plus size={10}/> صفحة فارغة</button>
                         {(data.pages || []).length > 1 && (
                           <>
                             <button onClick={() => setActivePageIndex(Math.max(0, activePageIndex-1))} className="text-[10px] bg-slate-700 px-2 rounded-lg">&lt;</button>
                             <span className="text-[10px] font-mono px-1">{activePageIndex+1}/{(data.pages || []).length}</span>
                             <button onClick={() => setActivePageIndex(Math.min((data.pages || []).length-1, activePageIndex+1))} className="text-[10px] bg-slate-700 px-2 rounded-lg">&gt;</button>
                             <button onClick={() => removePage(activePageIndex)} className="text-[10px] bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white px-2 rounded-lg"><Trash2 size={10}/></button>
                           </>
                         )}
                       </div>
                     </div>
                     <RichTextEditor value={(data.pages || [])[activePageIndex]} onChange={handlePageContentChange} />
                     <div className="flex items-center justify-end mt-2 gap-1 bg-slate-900 rounded-lg p-1 border border-slate-700 w-fit ml-auto">
                        <span className="text-[10px] text-slate-500 px-1">حجم الخط</span>
                        <button onClick={()=>handleSettingChange('sizes',{...(settings.sizes||{}), body: Math.max(10, (settings?.sizes?.body||22)-1)})} className="px-1.5 text-slate-400 hover:text-amber-400 font-bold">-</button>
                        <span className="text-[10px] text-white w-4 text-center">{settings?.sizes?.body || 22}</span>
                        <button onClick={()=>handleSettingChange('sizes',{...(settings.sizes||{}), body: (settings?.sizes?.body||22)+1})} className="px-1.5 text-slate-400 hover:text-amber-400 font-bold">+</button>
                     </div>
                   </div>
                   
                   <div className="mt-4 pt-2">
                     <SmartInput label="الخاتمة" name="closing" value={data.closing} onChange={(e: any) => handleDataChangeDirect('closing', e.target.value)} sizeKey="body" settings={settings} onSettingChange={handleSettingChange}/>
                   </div>
                </div>

                {/* SIGNATURE & CC SECTION */}
                <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 relative mt-8">
                   <div className="absolute -top-3 left-4 bg-slate-900 px-2 text-[10px] font-bold text-amber-500 border border-slate-700 rounded-full">التوقيع والنسخ</div>
                   
                   <SmartInput label="الاسم (المُوَقِّع)" name="signatorName" value={data.signatorName} onChange={(e: any) => handleDataChangeDirect('signatorName', e.target.value)} formattingKey="signatorName" sizeKey="signName" nudgeKey="signature" settings={settings} onSettingChange={handleSettingChange}/>
                   <SmartInput label="الصفة (الوظيفة)" name="signatorTitle" value={data.signatorTitle} onChange={(e: any) => handleDataChangeDirect('signatorTitle', e.target.value)} formattingKey="signatorTitle" sizeKey="signTitle" settings={settings} onSettingChange={handleSettingChange}/>
                   <SmartInput label="صورة إلى (CC)" name="ccList" value={data.ccList} onChange={(e: any) => handleDataChangeDirect('ccList', e.target.value)} as="textarea" rows={3} formattingKey="ccList" sizeKey="cc" nudgeKey="cc" settings={settings} onSettingChange={handleSettingChange}/>
                   
                   <div className="mt-4 border-t border-slate-700/50 pt-4">
                     <label className="block text-[11px] font-bold text-amber-500 mb-2 uppercase tracking-wider">توقيع حي إلكتروني (شفاف)</label>
                     {data.signatureImg ? (
                       <div className="relative h-16 bg-slate-900 rounded-lg flex items-center justify-center p-2 border border-slate-700">
                         <img src={data.signatureImg} className="max-h-full object-contain" />
                         <button onClick={() => handleDataChangeDirect('signatureImg', '')} className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full shadow-lg hover:scale-110"><Trash2 size={12}/></button>
                       </div>
                     ) : (
                       <div className="flex gap-2">
                         <label className="flex-1 flex items-center justify-center h-10 bg-slate-800/50 border border-dashed border-slate-600 rounded-lg cursor-pointer hover:border-amber-500 transition-colors">
                           <span className="text-[11px] text-slate-400 flex items-center gap-2"><Upload size={12}/> رفع ملف</span>
                           <input type="file" accept="image/*" className="hidden" onChange={(e: any) => handleImageUpload(e, 'signatureImg')} />
                         </label>
                         <label className="flex-1 flex items-center justify-center h-10 bg-slate-800/50 border border-dashed border-slate-600 rounded-lg cursor-pointer hover:border-amber-500 transition-colors">
                           <span className="text-[11px] text-slate-400 flex items-center gap-2"><Camera size={12}/> تصوير سكانر</span>
                           <input type="file" accept="image/*" capture="environment" className="hidden" onChange={(e: any) => handleImageUpload(e, 'signatureImg')} />
                         </label>
                       </div>
                     )}
                   </div>
                </div>

                {/* FOOTER SECTION */}
                <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 relative mt-8">
                   <div className="absolute -top-3 left-4 bg-slate-900 px-2 text-[10px] font-bold text-amber-500 border border-slate-700 rounded-full">الترويسة السفلية (Footer)</div>
                   
                   <SmartInput label="اليمين (العنوان)" name="footerLeft" value={data.footerLeft} onChange={(e: any) => handleDataChangeDirect('footerLeft', e.target.value)} as="textarea" rows={2} formattingKey="footer" sizeKey="footer" nudgeKey="footer" settings={settings} onSettingChange={handleSettingChange}/>
                   <SmartInput label="الوسط (الإنترنت)" name="footerCenter" value={data.footerCenter} onChange={(e: any) => handleDataChangeDirect('footerCenter', e.target.value)} as="textarea" rows={2} />
                   <SmartInput label="اليسار (أرقام الهواتف)" name="footerRight" value={data.footerRight} onChange={(e: any) => handleDataChangeDirect('footerRight', e.target.value)} as="textarea" rows={2} dir="ltr"/>
                </div>
             </div>
          )}

          {/* TAB 2: DESIGN & FONTS */}
          {activeTab === 'design' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              
              <div className="bg-slate-800/40 p-5 rounded-xl border border-slate-700/50">
                 <h3 className="text-[12px] font-bold text-amber-500 mb-4 pb-2 border-b border-slate-700/50 flex items-center gap-2"><Type size={16}/> هندسة الخطوط الاحترافية</h3>
                 <div className="grid grid-cols-1 gap-4 mb-4">
                   {[
                     { key: 'header', label: 'الترويسة والتاريخ' },
                     { key: 'title', label: 'الموضوع والمخاطب' },
                     { key: 'body', label: 'محتوى الرسالة' },
                     { key: 'sign', label: 'الاسم والصفة (التوقيع)' },
                     { key: 'cc', label: 'صورة منه' },
                     { key: 'footer', label: 'الترويسة السفلية' },
                   ].map(section => (
                     <div key={section.key} className="mb-1">
                       <label className="block text-[11px] font-bold text-slate-300 mb-1">{section.label}</label>
                       <select 
                         value={settings?.fonts?.[section.key] || 'Cairo'} 
                         onChange={(e: any) => handleSettingChange('fonts', {...(settings.fonts||{}), [section.key]: e.target.value})} 
                         className="w-full px-3 py-1.5 border border-slate-700/50 rounded-lg bg-slate-900/80 text-[12px] text-amber-500 outline-none font-bold"
                       >
                         {FONTS_LIST.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
                       </select>
                     </div>
                   ))}
                 </div>
                 
                 <div className="mt-6 border-t border-slate-700/50 pt-4 space-y-4">
                   <div className="flex items-center justify-between">
                      <label className="text-[11px] font-bold text-amber-500">التباعد العام للأسطر (Line Height)</label>
                      <div className="flex items-center gap-1 bg-slate-900 px-1 py-0.5 rounded-lg border border-slate-700">
                         <button onClick={()=>handleSettingChange('lineHeight', Math.max(1, (settings?.lineHeight||1.8)-0.1))} className="px-1.5 text-slate-400 hover:text-white">-</button>
                         <span className="text-white text-xs font-mono w-6 text-center">{(settings?.lineHeight||1.8).toFixed(1)}</span>
                         <button onClick={()=>handleSettingChange('lineHeight', (settings?.lineHeight||1.8)+0.1)} className="px-1.5 text-slate-400 hover:text-white">+</button>
                      </div>
                   </div>
                 </div>
              </div>

              <div className="bg-slate-800/40 p-5 rounded-xl border border-slate-700/50 text-center">
                 <h3 className="text-[12px] font-bold text-amber-500 mb-4">الشعار (Logo)</h3>
                 {data.mainLogo ? (
                   <div className="relative w-24 h-24 mx-auto border-2 border-amber-500 rounded-full p-1 shadow-[0_0_20px_rgba(245,158,11,0.2)] bg-white mb-4">
                     <img src={data.mainLogo} alt="Logo" className="w-full h-full object-contain rounded-full" />
                     <button onClick={() => handleDataChangeDirect('mainLogo', '')} className="absolute -top-2 -right-2 bg-red-500 text-white p-1.5 rounded-full hover:scale-110 transition-transform"><Trash2 size={14}/></button>
                   </div>
                 ) : (
                   <div className="flex gap-2">
                     <label className="flex-1 flex flex-col items-center justify-center h-20 bg-slate-800 border-2 border-dashed border-slate-600 rounded-xl cursor-pointer hover:border-amber-500 transition-colors">
                       <Upload size={18} className="text-slate-400 mb-1" />
                       <span className="text-[10px] text-slate-400">ملف صورة</span>
                       <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, 'mainLogo')} />
                     </label>
                     <label className="flex-1 flex flex-col items-center justify-center h-20 bg-slate-800 border-2 border-dashed border-slate-600 rounded-xl cursor-pointer hover:border-amber-500 transition-colors">
                       <Camera size={18} className="text-slate-400 mb-1" />
                       <span className="text-[10px] text-slate-400">كاميرا (سكانر)</span>
                       <input type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => handleImageUpload(e, 'mainLogo')} />
                     </label>
                   </div>
                 )}
                 
                 <div className="flex items-center justify-between mt-4 mb-4">
                    <label className="text-[11px] font-bold text-amber-500">شفافية الشعار المائي</label>
                     <input type="range" min="0" max="20" value={settings.watermarkOpacity || 4} onChange={(e: any)=>handleSettingChange('watermarkOpacity', parseInt(e.target.value))} className="w-24 accent-amber-500" />
                 </div>

                 <div className="flex items-center justify-between bg-slate-900 rounded-lg p-3 border border-slate-700">
                    <span className="text-[12px] font-bold text-slate-300 flex items-center gap-2"><QrCode size={16} className="text-amber-500"/> تفعيل QR Code</span>
                    <input type="checkbox" checked={settings.showQR} onChange={(e: any) => handleSettingChange('showQR', e.target.checked)} className="w-4 h-4 accent-amber-500 cursor-pointer"/>
                 </div>
              </div>
            </div>
          )}

          {/* TAB 3: FRAMES */}
          {activeTab === 'frames' && (
            <div className="space-y-4 animate-in fade-in duration-300">
               <h3 className="text-[12px] font-black text-white mb-2 pb-2 border-b border-slate-700"><Sparkles size={14} className="inline text-amber-500 mr-2"/> المعرض الملكي للإطارات (10 أنماط)</h3>
               <div className="grid grid-cols-1 gap-2">
                 {[
                   { id: 1, name: 'المدار الدائري (الكلاسيكي)' },
                   { id: 2, name: 'الجيب الملكي (العميق)' },
                   { id: 3, name: 'المقطوع الشاهق (مستقيم)' },
                   { id: 4, name: 'الهندسي الحاد (التقني)' },
                   { id: 5, name: 'الانسيابي البسيط (Minimal)' },
                   { id: 6, name: 'المضلع الماسي (أطراف مقطوعة)' },
                   { id: 7, name: 'الشبكة الهندسية المتقدمة' },
                   { id: 8, name: 'الزخرفة الإسلامية (زوايا)' },
                   { id: 9, name: 'الأقواس العثمانية (كلاسيكي)' },
                   { id: 10, name: 'الإطار الثلاثي الرسمي' }
                 ].map(frame => (
                   <button 
                     key={frame.id}
                     onClick={() => handleSettingChange('frameStyle', frame.id)}
                     className={`p-3.5 rounded-xl border text-right transition-all flex items-center justify-between ${settings.frameStyle === frame.id ? 'bg-amber-500/10 border-amber-500' : 'bg-slate-800 border-slate-700 hover:border-amber-500/50'}`}
                   >
                     <span className={`font-bold text-[13px] ${settings.frameStyle === frame.id ? 'text-amber-400' : 'text-slate-300'}`}>{frame.name}</span>
                     {settings.frameStyle === frame.id && <CheckCircle size={16} className="text-amber-500"/>}
                   </button>
                 ))}
               </div>
            </div>
          )}

          {/* TAB 4: ARCHIVE & PDFS */}
          {activeTab === 'archive' && (
             <div className="space-y-6 animate-in fade-in duration-300">
                <button onClick={saveDocument} className="w-full bg-slate-800 hover:bg-slate-700 border border-amber-500/50 text-amber-400 py-4 rounded-xl flex items-center justify-center gap-2 font-bold transition-all shadow-lg">
                  <Save size={18}/> حفظ المراسلة في الأرشيف الداخلي
                </button>
                
                {/* EXTERNAL PDF ARCHIVE */}
                <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 relative mt-4">
                  <div className="absolute -top-3 left-4 bg-slate-900 px-2 text-[10px] font-bold text-amber-500 border border-slate-700 rounded-full">مستندات خارجية (PDF)</div>
                  
                  <div className="flex gap-2 items-center mt-2 mb-3">
                    <input type="text" placeholder="الرقم الإشاري للملف..." value={pdfRefInput} onChange={(e) => setPdfRefInput(e.target.value)} className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-[12px] text-white focus:border-amber-500 outline-none" />
                    <label className="bg-amber-500 hover:bg-amber-400 text-slate-900 px-4 py-2 rounded-lg font-bold cursor-pointer transition-colors flex items-center gap-1 text-[12px]">
                      <FilePlus size={14}/> إرفاق 
                      <input type="file" accept="application/pdf" className="hidden" onChange={handlePdfUpload} />
                    </label>
                  </div>
                  
                  {externalDocs.length > 0 && (
                    <div className="space-y-2 mt-4 border-t border-slate-700/50 pt-3">
                      {externalDocs.map((doc, i) => (
                        <div key={i} className="flex justify-between items-center bg-slate-900 p-2 rounded-lg border border-slate-700">
                           <div className="flex flex-col">
                             <span className="text-[12px] font-bold text-amber-400">{doc.ref}</span>
                             <span className="text-[9px] text-slate-500 truncate max-w-[150px]">{doc.name}</span>
                           </div>
                           <div className="flex gap-2">
                             <a href={doc.data} download={doc.name} className="text-blue-400 hover:text-blue-300 p-1"><Download size={14}/></a>
                             <button onClick={() => removePdf(i)} className="text-red-400 hover:text-red-300 p-1"><Trash2 size={14}/></button>
                           </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-8 border-t border-slate-700/50 pt-6">
                  <h3 className="text-[13px] font-black text-white mb-4 flex items-center gap-2"><FolderOpen size={16} className="text-amber-500"/> السجلات الداخلية ({Object.keys(savedDocs).length})</h3>
                  {Object.keys(savedDocs).length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-10 bg-slate-800/30 rounded-xl border border-slate-700/50 border-dashed">
                      <FolderOpen size={32} className="text-slate-600 mb-2" />
                      <p className="text-[11px] text-slate-500 font-bold">الأرشيف فارغ حالياً</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {Object.entries(savedDocs).reverse().map(([ref, doc]: any) => (
                        <div key={ref} className="bg-slate-800/80 border border-slate-700 p-4 rounded-xl shadow-md hover:border-amber-500/30 transition-colors group">
                           <div className="flex justify-between items-start mb-2">
                             <span className="font-black text-amber-400 font-sans tracking-widest bg-slate-900 px-2 py-0.5 rounded text-xs" dir="rtl">{ref}</span>
                             <span className="text-[9px] text-slate-400">{doc.timestamp}</span>
                           </div>
                           <p className="text-[12px] font-bold text-slate-200 mb-4 truncate">{doc.data?.addressee}</p>
                           <div className="flex gap-2">
                             <button onClick={() => loadDocument(ref)} className="flex-1 bg-slate-700 hover:bg-slate-600 text-white text-[11px] py-1.5 rounded-lg font-bold transition-colors">استدعاء للتعديل</button>
                             <button onClick={() => deleteDocument(ref)} className="bg-slate-900 hover:bg-red-500/20 text-red-400 px-3 py-1.5 rounded-lg transition-colors border border-slate-700"><Trash2 size={12}/></button>
                           </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
             </div>
          )}
        </div>

        {/* Action Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 shrink-0 grid grid-cols-1 gap-2">
           <button onClick={handlePDFExport} className="w-full bg-gradient-to-r from-amber-500 to-amber-700 hover:from-amber-400 hover:to-amber-600 text-slate-950 py-3.5 rounded-xl font-black flex justify-center gap-2 items-center transition-all shadow-[0_0_20px_rgba(245,158,11,0.3)] active:scale-95 text-[14px]">
             <Download size={18} /> استخراج PDF وطباعة
           </button>
        </div>
      </div>

      {/* PRINT WORKSPACE */}
      <div 
        className="flex-1 flex flex-col items-center py-10 overflow-y-auto overflow-x-hidden relative workspace-container gap-10 bg-[#0f172a] shadow-inner"
        ref={workspaceRef}
      >
        <div 
          className="scale-wrapper transition-transform duration-300 ease-out origin-top flex flex-col gap-10 print:gap-0"
          style={{ transform: `scale(${scale})` }}
        >
          {(data.pages || []).map((pageContent, pageIndex) => {
             const isLastPage = pageIndex === (data.pages || []).length - 1;
             
             const titleFmt = settings?.formatting?.addressee || {};
             const signNameFmt = settings?.formatting?.signatorName || {};
             const signTitleFmt = settings?.formatting?.signatorTitle || {};
             const ccFmt = settings?.formatting?.ccList || {};
             const footerFmt = settings?.formatting?.footer || {};
             
             const headerFnt = getFontFamily(settings?.fonts?.header || 'Cairo');
             const titleFnt = getFontFamily(settings?.fonts?.title || 'Cairo');
             const bodyFnt = getFontFamily(settings?.fonts?.body || 'Amiri');
             const signFnt = getFontFamily(settings?.fonts?.sign || 'Cairo');
             const ccFnt = getFontFamily(settings?.fonts?.cc || 'Tajawal');
             const footerFnt = getFontFamily(settings?.fonts?.footer || 'Cairo');

             return (
              <div className="a4-canvas bg-white" key={pageIndex}>
                
                <FrameEngine styleType={settings.frameStyle} />
                
                <div className="absolute top-[2mm] left-[50%] translate-x-[-50%] w-[38mm] h-[38mm] flex items-center justify-center rounded-full z-20 bg-white">
                  <div className={`absolute inset-[1px] rounded-full border-[1.5px] border-[#c5a059] p-[1.5px] bg-white shadow-sm ${[4,6].includes(settings.frameStyle) ? 'rounded-none rotate-45' : ''}`}>
                    {data.mainLogo ? (
                      <img src={data.mainLogo} alt="Logo" className={`w-full h-full object-contain ${[4,6].includes(settings.frameStyle) ? '-rotate-45 scale-[1.2]' : 'rounded-full'}`} />
                    ) : (
                      <div className={`w-full h-full border-2 border-dashed border-amber-200 flex flex-col items-center justify-center opacity-60 ${[4,6].includes(settings.frameStyle) ? '-rotate-45' : 'rounded-full'}`}>
                        <ImageIcon size={18} className="text-amber-500" />
                      </div>
                    )}
                  </div>
                </div>

                <div 
                  className="absolute top-[20mm] right-[20mm] flex flex-col items-center text-black leading-tight z-10"
                  style={{ transform: `translateX(${settings?.offsets?.headerRight || 0}px)`, fontFamily: headerFnt }}
                >
                  <h1 className="font-black tracking-wide whitespace-nowrap" style={{fontSize: `${settings?.sizes?.header || 18}px`}}>{data.headerRight1}</h1>
                  <h2 className="font-bold mt-1 whitespace-nowrap" style={{fontSize: `${(settings?.sizes?.header || 18) - 2}px`}}>{data.headerRight2}</h2>
                  <h3 className="font-bold mt-1 whitespace-nowrap" style={{fontSize: `${(settings?.sizes?.header || 18) - 3}px`}}>{data.headerRight3}</h3>
                </div>

                <div 
                  className="absolute top-[20mm] left-[20mm] flex flex-col items-center text-black leading-tight z-10" dir="ltr"
                  style={{ transform: `translateX(${-(settings?.offsets?.headerLeft || 0)}px)`, fontFamily: 'Arial, sans-serif' }}
                >
                  <h1 className="font-black tracking-widest whitespace-nowrap uppercase" style={{fontSize: `${(settings?.sizes?.header || 18) - 4}px`}}>{data.headerLeft1}</h1>
                  <h2 className="font-black mt-1 tracking-wider whitespace-nowrap uppercase" style={{fontSize: `${(settings?.sizes?.header || 18) - 6}px`}}>{data.headerLeft2}</h2>
                  <h3 className="font-bold mt-1 uppercase text-gray-900 whitespace-nowrap" style={{fontSize: `${(settings?.sizes?.header || 18) - 6}px`}}>{data.headerLeft3}</h3>
                </div>

                {data.mainLogo && (
                  <div className="absolute inset-0 flex justify-center items-center pointer-events-none z-0" style={{ opacity: (settings.watermarkOpacity || 4) / 100 }}>
                    <img src={data.mainLogo} className="w-[170mm] h-[170mm] object-contain grayscale" alt="watermark" />
                  </div>
                )}

                <div className="relative z-10 flex flex-col h-full w-full pt-[48mm]">
                  
                  <div 
                    className="w-full flex justify-between relative mb-12 px-2"
                    style={{ transform: `translateX(${settings?.offsets?.dateRef || 0}px)`, fontFamily: headerFnt }}
                  >
                     <div className="relative w-[80mm] flex flex-col">
                        <div className="flex items-center gap-2 font-bold text-black z-10 relative px-2 whitespace-nowrap">
                          <span className="shrink-0" style={{fontSize: `${(settings?.sizes?.header || 18) - 2}px`}}>التاريخ :</span>
                          <span className="font-bold tracking-widest" style={{fontSize: `${settings?.sizes?.header || 18}px`}}>{data.date}</span>
                        </div>
                        <ElegantSwoosh isRight={true} />
                     </div>
                     <div className="relative w-[80mm] flex flex-col">
                        <div className="flex items-center justify-end gap-2 font-bold text-black z-10 relative px-2 whitespace-nowrap">
                          <span className="shrink-0" style={{fontSize: `${(settings?.sizes?.header || 18) - 2}px`}}>الرقم الإشاري :</span>
                          <span className="font-bold tracking-widest whitespace-nowrap" dir="rtl" style={{fontSize: `${settings?.sizes?.header || 18}px`}}>{data.refNum}</span>
                        </div>
                        <ElegantSwoosh isRight={false} />
                     </div>
                  </div>

                  <div 
                    className="flex-1 flex flex-col text-black px-6"
                    style={{ transform: `translateX(${settings?.offsets?.content || 0}px)` }}
                  >
                    {pageIndex === 0 && (
                      <>
                        <div className="w-full mb-10" style={{ textAlign: titleFmt.align || 'center', fontFamily: titleFnt }}>
                           <h2 className="leading-relaxed tracking-wide whitespace-pre-wrap" 
                               style={{ 
                                 fontSize: `${settings?.sizes?.title || 24}px`, 
                                 fontWeight: titleFmt.bold ? 900 : 'normal',
                                 fontStyle: titleFmt.italic ? 'italic' : 'normal'
                               }}>
                             {data.addressee}
                           </h2>
                        </div>
                        <div className="w-full text-right mb-6" style={{ fontFamily: bodyFnt }}>
                           <p className="font-bold" style={{ fontSize: `${settings?.sizes?.body || 22}px` }}>{data.greeting}</p>
                        </div>
                      </>
                    )}

                    <div 
                      className="px-2 canvas-rich-text text-black" 
                      style={{ 
                        fontSize: `${settings?.sizes?.body || 22}px`, 
                        lineHeight: settings?.lineHeight || 1.8,
                        fontFamily: bodyFnt
                      }}
                      dangerouslySetInnerHTML={{ __html: pageContent }}
                    />

                    {isLastPage && (
                      <div className="w-full text-center mt-12" style={{ fontFamily: bodyFnt }}>
                         <p className="font-bold" style={{ fontSize: `${settings?.sizes?.body || 22}px` }}>{data.closing}</p>
                      </div>
                    )}
                  </div>

                  {isLastPage && (
                    <div 
                      className="w-full mt-4 pt-4 pb-2 flex justify-between items-end relative px-2"
                      style={{ transform: `translateX(${settings?.offsets?.signature || 0}px)` }}
                    >
                       <div 
                         className="w-[70mm]" 
                         style={{ 
                           fontFamily: ccFnt, 
                           transform: `translateX(${settings?.offsets?.cc || 0}px)`,
                           textAlign: ccFmt.align || 'right' 
                         }}
                       >
                         <p className="font-black text-black mb-2 underline decoration-[#c5a059] underline-offset-4" style={{fontSize: `${(settings?.sizes?.cc || 11) + 2}px`}}>صورة إلى :-</p>
                         <div className="leading-[1.8] text-black whitespace-pre-wrap" 
                              style={{
                                fontSize: `${settings?.sizes?.cc || 11}px`,
                                fontWeight: ccFmt.bold ? 900 : 'normal',
                                fontStyle: ccFmt.italic ? 'italic' : 'normal'
                              }}>
                            {data.ccList.split('\n').map((line, i) => (
                              <div key={i} className="flex items-start gap-1" style={{justifyContent: ccFmt.align === 'center' ? 'center' : (ccFmt.align === 'left' ? 'flex-end' : 'flex-start')}}>
                                 <span className="text-[#c5a059] font-black" dir="rtl">-</span>
                                 <span dir="rtl">{line}</span>
                              </div>
                            ))}
                         </div>
                       </div>

                       <div className="w-[90mm] flex flex-col relative" style={{alignItems: signNameFmt.align === 'center' ? 'center' : (signNameFmt.align === 'right' ? 'flex-end' : 'flex-start'), fontFamily: signFnt}}>
                         <h3 className="tracking-wide text-black" 
                             style={{
                               fontSize: `${settings?.sizes?.signName || 22}px`, 
                               fontWeight: signNameFmt.bold ? 900 : 'normal',
                               fontStyle: signNameFmt.italic ? 'italic' : 'normal'
                             }}>
                            {data.signatorName}
                         </h3>
                         <h4 className="text-black whitespace-pre-wrap mt-1" 
                             style={{
                               fontSize: `${settings?.sizes?.signTitle || 18}px`,
                               fontWeight: signTitleFmt.bold ? 900 : 'normal',
                               fontStyle: signTitleFmt.italic ? 'italic' : 'normal',
                               textAlign: signNameFmt.align || 'center'
                             }}>
                            {data.signatorTitle}
                         </h4>
                         <div className="h-[25mm] w-full relative flex justify-center items-center mt-2">
                            {data.signatureImg && (
                              <img src={data.signatureImg} className="absolute z-30 max-h-[35mm] object-contain opacity-95 rotate-[-5deg]" style={{ mixBlendMode: 'multiply' }} />
                            )}
                         </div>
                       </div>
                    </div>
                  )}

                  <div 
                    className="w-full text-black relative z-20 bg-white flex flex-col justify-end mt-4" 
                    style={{ 
                      fontFamily: footerFnt, 
                      transform: `translateX(${settings?.offsets?.footer || 0}px)` 
                    }}
                  >
                     <WaveFooter />
                     
                     <div 
                       className="flex-1 flex justify-between items-center mt-1 mb-1 px-1"
                       style={{
                         fontSize: `${settings?.sizes?.footer || 11}px`,
                         fontWeight: footerFmt.bold ? 900 : 'normal',
                         fontStyle: footerFmt.italic ? 'italic' : 'normal'
                       }}
                     >
                       
                       <div className="w-1/3 flex items-center justify-center gap-3">
                         {settings.showQR && (
                           <div className="shrink-0 no-print">
                             <svg width="26" height="26" viewBox="0 0 100 100" className="border border-slate-300 p-[1px] bg-white">
                               <path d="M10,10 h30 v30 h-30 z M15,15 h20 v20 h-20 z M20,20 h10 v10 h-10 z M60,10 h30 v30 h-30 z M65,15 h20 v20 h-20 z M70,20 h10 v10 h-10 z M10,60 h30 v30 h-30 z M15,65 h20 v20 h-20 z M20,70 h10 v10 h-10 z M50,50 h10 v10 h-10 z M70,50 h20 v10 h-20 z M50,70 h20 v20 h-20 z M60,60 h10 v10 h-10 z M80,70 h10 v10 h-10 z" fill="#000"/>
                             </svg>
                           </div>
                         )}
                         <div className="text-center whitespace-pre-wrap leading-relaxed">{data.footerLeft}</div>
                       </div>

                       <div className="w-1/3 flex flex-col items-center justify-center border-x-[1.5px] border-[#c5a059] border-opacity-60 text-center whitespace-pre-wrap leading-relaxed">
                         {data.footerCenter}
                       </div>
                       
                       <div className="w-1/3 flex flex-col items-center justify-center text-center whitespace-pre-wrap tracking-wide leading-relaxed" dir="ltr">
                         {data.footerRight}
                       </div>
                     </div>
                     
                     {(data.pages || []).length > 1 && (
                       <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 text-[9px] text-gray-400 no-print font-cairo">
                         الصفحة {pageIndex + 1} من {data.pages.length}
                       </div>
                     )}
                  </div>

                </div>
              </div>
             );
          })}
        </div>
      </div>
    </div>
  );
}
