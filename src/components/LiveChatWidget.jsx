import React, { useState, useRef, useEffect } from 'react';
import {
  MessageSquare,
  X,
  Send,
  ExternalLink,
  Headphones,
  FileText,
} from 'lucide-react';
import { CHAT_QUICK_TOPICS } from '../data/portfolioData';
import { useSiteSettings } from '../context/SiteSettingsContext';

function generateAutoReply(input, lineId) {
  const msg = input.toLowerCase();

  if (msg.includes('เว็บไซต์') || msg.includes('landing') || msg.includes('เซลส์เพจ')) {
    return 'เว็บไซต์ธุรกิจ / Sales Landing Page เริ่มต้นที่ 15,000 บาทครับ ใช้เวลาพัฒนาประมาณ 2–3 สัปดาห์ รองรับมือถือ 100% พร้อมติดตั้ง Pixel ยิงแอดได้ทันที ไม่ทราบว่าธุรกิจของคุณเป็นประเภทไหนครับ?';
  }
  if (msg.includes('หลังบ้าน') || msg.includes('สต็อก') || msg.includes('pos') || msg.includes('crm') || msg.includes('คิว')) {
    return 'ระบบจัดการหลังบ้าน / Web Application เฉพาะทาง เริ่มต้นที่ 35,000 บาทครับ ออกแบบฐานข้อมูลตามขั้นตอนงานจริงของธุรกิจ เชื่อมแจ้งเตือน LINE OA และแบ่งสิทธิ์พนักงานได้ ท่านสามารถกด “ดูรายละเอียด” ในส่วนผลงานบนหน้าเว็บเพื่อทดลองใช้งานระบบตัวอย่างได้เลยครับ';
  }
  if (msg.includes('แอป') || msg.includes('มือถือ') || msg.includes('kiosk') || msg.includes('nfc') || msg.includes('ios') || msg.includes('android')) {
    return 'บริการพัฒนาแอปพลิเคชันมือถือ (Flutter รองรับทั้ง iOS/Android) รวมถึงระบบตู้ Kiosk และเชื่อมต่ออุปกรณ์ฮาร์ดแวร์/NFC เริ่มต้นที่ 50,000 บาทครับ ต้องการให้เชื่อมต่อกับอุปกรณ์หรือระบบหลังบ้านเดิมด้วยไหมครับ?';
  }
  if (msg.includes('เวลา') || msg.includes('กี่วัน') || msg.includes('งวด') || msg.includes('ชำระ') || msg.includes('จ่าย')) {
    return 'ระยะเวลาพัฒนาขึ้นอยู่กับขอบเขตงานครับ (เว็บไซต์ 2–3 สัปดาห์ / ระบบ Web App 4–8 สัปดาห์) โดยแบ่งชำระเป็น 3 งวดตามความคืบหน้าจริง (40% / 30% / 30%) และมีลิงก์ Client Portal ให้ติดตามงานได้ตลอด 24 ชม. ครับ';
  }
  if (msg.includes('source') || msg.includes('โค้ด') || msg.includes('ประกัน') || msg.includes('บั๊ก')) {
    return 'ทุกโปรเจกต์เราส่งมอบ Source Code 100% เป็นกรรมสิทธิ์ของลูกค้า ไม่มีค่าผูกมัดรายเดือน พร้อมรับประกันแก้ไขบั๊กฟรี 90 วันหลังขึ้นระบบจริงครับ';
  }
  if (msg.includes('ราคา') || msg.includes('เท่าไร') || msg.includes('งบ')) {
    return 'เรามีราคาเริ่มต้นชัดเจน 3 ระดับครับ: เว็บไซต์ธุรกิจ 15,000 บ. / ระบบหลังบ้าน Web App 35,000 บ. / แอปมือถือและเชื่อมต่อฮาร์ดแวร์ 50,000 บ. เล่าฟีเจอร์คร่าวๆ ให้ทีมช่วยประเมินงบจริงให้ฟรีได้เลยครับ';
  }

  return `ได้รับข้อความเรียบร้อยครับ ทีมวิศวกร SahaiTech ยินดีช่วยวางโครงสร้างและประเมินราคาให้ฟรี หากต้องการส่งไฟล์บรีฟหรือรูปตัวอย่างเพิ่มเติม สามารถกด “คุยต่อใน LINE OA (${lineId})” หรือไปที่ฟอร์มขอใบเสนอราคาด้านบนได้เลยครับ`;
}

function getCurrentTimeLabel() {
  return new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
}

export function LiveChatWidget({ isOpen: controlledOpen, onOpenChange }) {
  const { brandConfig } = useSiteSettings();
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = typeof controlledOpen === 'boolean' ? controlledOpen : internalOpen;
  const setIsOpen = (next) => {
    const value = typeof next === 'function' ? next(isOpen) : next;
    if (onOpenChange) onOpenChange(value);
    else setInternalOpen(value);
  };

  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [messages, setMessages] = useState(() => [
    {
      id: 'welcome-1',
      sender: 'team',
      text: 'สวัสดีครับ ทีมวิศวกร SahaiTech ยินดีให้คำปรึกษาครับ สามารถเลือกหัวข้อด่วนด้านล่าง หรือพิมพ์รายละเอียดโปรเจกต์ที่ต้องการสอบถามได้เลยครับ',
      time: getCurrentTimeLabel(),
    },
  ]);
  const [draft, setDraft] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolledPastHero(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const isMobileViewport = window.innerWidth < 768;
    const prevOverflow = document.body.style.overflow;
    if (isMobileViewport) {
      document.body.style.overflow = 'hidden';
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      if (isMobileViewport) {
        document.body.style.overflow = prevOverflow;
      }
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  const sendMessage = (text) => {
    const clean = text.trim();
    if (!clean) return;

    const time = getCurrentTimeLabel();
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, sender: 'user', text: clean, time }]);
    setDraft('');
    setIsTyping(true);

    setTimeout(() => {
      const replyTime = getCurrentTimeLabel();
      setMessages((prev) => [
        ...prev,
        {
          id: `t-${Date.now()}`,
          sender: 'team',
          text: generateAutoReply(clean, brandConfig.lineId),
          time: replyTime,
        },
      ]);
      setIsTyping(false);
    }, 420);
  };

  const handleSendForm = (e) => {
    e.preventDefault();
    sendMessage(draft);
  };

  const handleJumpToQuote = () => {
    setIsOpen(false);
    setTimeout(() => {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
      }
    }, 80);
  };

  return (
    <div
      className={`fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] right-3 sm:bottom-5 sm:right-5 flex flex-col items-end ${
        isOpen ? 'z-50' : 'z-40'
      }`}
    >
      {/* Mobile-Only Dismissible Backdrop when Chat is Open */}
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
          className="md:hidden fixed inset-0 bg-black/55 backdrop-blur-[1px] z-[-1]"
        />
      )}

      {/* Direct Monochrome Chat Window (No Pre-Chat Form Gate) */}
      {isOpen && (
        <div
          className="mb-0 md:mb-3 w-[calc(100vw-1.5rem)] sm:w-[380px] max-w-[390px] max-h-[82dvh] bg-white rounded-2xl shadow-[0_24px_60px_rgba(22,22,22,0.32)] border border-[#E5E5E5] overflow-hidden flex flex-col"
          role="dialog"
          aria-label="ปรึกษาทีมวิศวกร SahaiTech"
        >
          {/* Header */}
          <div className="bg-[#161616] text-white px-4 py-3.5 flex items-center justify-between gap-2 border-b border-white/[0.1] shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="relative w-8 h-8 rounded-md bg-white/[0.08] border border-white/[0.14] text-blue-400 flex items-center justify-center shrink-0">
                <Headphones className="w-4 h-4" />
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#161616]" />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-[13px] text-white leading-tight truncate">
                  ทีมวิศวกร SahaiTech
                </p>
                <p className="text-[11px] text-emerald-400 truncate">
                  ออนไลน์ · ตอบกลับเบื้องต้นทันที
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="ปิดหน้าต่างแชท"
              className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-md text-[#B9B9B9] hover:text-white hover:bg-white/[0.1] transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Direct Action Shortcut Strip: Quote Form + LINE OA */}
          <div className="px-3.5 py-2 bg-white border-b border-[#EBEBEB] flex items-center justify-between gap-2 text-[11px] shrink-0">
            <button
              type="button"
              onClick={handleJumpToQuote}
              className="inline-flex items-center gap-1.5 text-[#161616] hover:text-[#2563EB] font-semibold transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-[#505050]" />
              <span>ขอใบเสนอราคาฟรี</span>
            </button>
            <a
              href={brandConfig.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 rounded-md bg-[#06C755] hover:bg-[#05b34c] text-white font-semibold shrink-0 inline-flex items-center gap-1 transition-colors"
            >
              <span>คุยต่อใน LINE OA</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Active Live Chat Body */}
          <div className="flex flex-col h-[390px] max-h-[64dvh] bg-[#F5F5F5]">
            {/* Message Feed */}
            <div className="flex-1 p-4 overflow-y-auto thin-scroll space-y-3">
              {messages.map((msg) => {
                const isUser = msg.sender === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                        isUser
                          ? 'bg-[#161616] text-white rounded-br-sm'
                          : 'bg-white border border-[#E5E5E5] text-[#161616] rounded-bl-sm shadow-[0_2px_8px_rgba(22,22,22,0.04)]'
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="text-[10px] font-mono text-[#878787] mt-1 px-1">
                      {msg.time}
                    </span>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex items-start">
                  <div className="px-3.5 py-2 rounded-2xl rounded-bl-sm bg-white border border-[#E5E5E5] text-xs text-[#505050]">
                    กำลังพิมพ์คำตอบ...
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Topic Chips */}
            <div className="px-3 py-2 bg-white border-t border-[#EBEBEB] flex gap-1.5 overflow-x-auto thin-scroll shrink-0">
              {CHAT_QUICK_TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => sendMessage(topic)}
                  className="shrink-0 px-2.5 py-1.5 rounded-md bg-[#F5F5F5] hover:bg-[#161616] text-[#161616] hover:text-white border border-[#E2E2E2] hover:border-[#161616] text-[11px] font-medium transition-colors"
                >
                  {topic}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSendForm}
              className="p-3 bg-white border-t border-[#EBEBEB] flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="พิมพ์คำถามที่ต้องการสอบถาม..."
                className="flex-1 rounded-lg border border-[#D4D4D4] bg-[#F5F5F5] focus:bg-white px-3.5 py-2 text-base sm:text-xs text-[#161616] placeholder:text-[#878787] focus:border-[#161616] focus:outline-none transition-colors"
              />
              <button
                type="submit"
                disabled={!draft.trim()}
                aria-label="ส่งข้อความ"
                className="w-9 h-9 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-[#EBEBEB] disabled:text-[#878787] text-white flex items-center justify-center shrink-0 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Floating Trigger Button (hidden on mobile when MobileActionBar is active OR when chat window is open) */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'ปิดหน้าต่างปรึกษาทีมวิศวกร' : 'เปิดหน้าต่างปรึกษาทีมวิศวกร'}
        className={`${
          scrolledPastHero || isOpen ? 'hidden md:flex' : 'flex'
        } bg-[#161616] hover:bg-[#222222] text-white border border-white/[0.16] px-3.5 py-2.5 rounded-md shadow-[0_12px_32px_rgba(22,22,22,0.38)] items-center gap-2.5 transition-all focus-ring`}
      >
        <div className="relative w-7 h-7 rounded bg-[#2563EB] text-white flex items-center justify-center shrink-0">
          {isOpen ? <X className="w-3.5 h-3.5" /> : <MessageSquare className="w-3.5 h-3.5" />}
          {!isOpen && (
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#161616]" />
          )}
        </div>
        <div className="text-left hidden sm:block pr-1">
          <p className="text-xs font-semibold text-white leading-tight">ปรึกษาทีมวิศวกร</p>
          <p className="text-[10px] text-emerald-400 mt-0.5">ออนไลน์ · ประเมินราคาฟรี</p>
        </div>
      </button>
    </div>
  );
}
