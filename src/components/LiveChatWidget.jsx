import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, ExternalLink, Headphones } from 'lucide-react';
import { BRAND_CONFIG, CHAT_QUICK_TOPICS } from '../data/portfolioData';

function generateAutoReply(input) {
  const msg = input.toLowerCase();

  if (msg.includes('เว็บไซต์') || msg.includes('landing') || msg.includes('เซลส์เพจ')) {
    return 'เว็บไซต์ธุรกิจ / Sales Landing Page เริ่มต้นที่ 15,000 บาทครับ ใช้เวลาพัฒนาประมาณ 2–3 สัปดาห์ รองรับมือถือ 100% พร้อมติดตั้ง Pixel ยิงแอดได้ทันที ไม่ทราบว่าธุรกิจของคุณเป็นประเภทไหนครับ?';
  }
  if (msg.includes('หลังบ้าน') || msg.includes('สต็อก') || msg.includes('pos') || msg.includes('crm') || msg.includes('คิว')) {
    return 'ระบบจัดการหลังบ้าน / Web Application เฉพาะทาง เริ่มต้นที่ 35,000 บาทครับ ออกแบบฐานข้อมูลตามขั้นตอนงานจริงของธุรกิจ เชื่อมแจ้งเตือน LINE OA และแบ่งสิทธิ์พนักงานได้ ท่านสามารถกด “ทดลองใช้งานระบบตัวอย่าง” ในส่วนผลงานบนหน้าเว็บเพื่อตรวจสอบรูปแบบการทำงานจริงได้เลยครับ';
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

  return `ได้รับข้อความเรียบร้อยครับ ทีมวิศวกร SahaiTech จะตรวจสอบรายละเอียดและติดต่อกลับตามช่องทางที่คุณระบุไว้โดยเร็วที่สุด หากต้องการส่งไฟล์บรีฟหรือรูปตัวอย่างเพิ่มเติม สามารถกดปุ่ม “คุยต่อใน LINE OA (${BRAND_CONFIG.lineId})” ด้านบนได้เลยครับ`;
}

export function LiveChatWidget({ isOpen: controlledOpen, onOpenChange }) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = typeof controlledOpen === 'boolean' ? controlledOpen : internalOpen;
  const setIsOpen = (next) => {
    const value = typeof next === 'function' ? next(isOpen) : next;
    if (onOpenChange) onOpenChange(value);
    else setInternalOpen(value);
  };

  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [leadName, setLeadName] = useState('');
  const [leadContact, setLeadContact] = useState('');
  const [activeVisitorLabel, setActiveVisitorLabel] = useState('');

  const [messages, setMessages] = useState([]);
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
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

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

  const enterChatRoom = (visitorLabel) => {
    setActiveVisitorLabel(visitorLabel);
    setLeadSubmitted(true);
    if (messages.length === 0) {
      setMessages([
        {
          id: 'welcome-1',
          sender: 'team',
          text: 'สวัสดีครับ ทีมวิศวกร SahaiTech ยินดีให้คำปรึกษาครับ สามารถเลือกหัวข้อด่วนด้านล่าง หรือพิมพ์รายละเอียดโปรเจกต์ที่ต้องการสอบถามได้เลยครับ',
          time: new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }
  };

  const handlePreChatSubmit = (e) => {
    e.preventDefault();
    if (!leadName.trim() || !leadContact.trim()) return;
    enterChatRoom(`${leadName.trim()} (${leadContact.trim()})`);
  };

  const handleStartQuickChat = () => {
    enterChatRoom('ผู้ติดต่อทั่วไป');
  };

  const sendMessage = (text) => {
    const clean = text.trim();
    if (!clean) return;

    const time = new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, sender: 'user', text: clean, time }]);
    setDraft('');
    setIsTyping(true);

    setTimeout(() => {
      const replyTime = new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
      setMessages((prev) => [
        ...prev,
        {
          id: `t-${Date.now()}`,
          sender: 'team',
          text: generateAutoReply(clean),
          time: replyTime,
        },
      ]);
      setIsTyping(false);
    }, 450);
  };

  const handleSendForm = (e) => {
    e.preventDefault();
    sendMessage(draft);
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

      {/* Chat Window */}
      {isOpen && (
        <div
          className="mb-0 md:mb-3 w-[calc(100vw-1.5rem)] sm:w-[380px] max-w-[390px] max-h-[82dvh] bg-white rounded-2xl shadow-[0_24px_60px_rgba(15,23,42,0.28)] border border-slate-200 overflow-hidden flex flex-col"
          role="dialog"
          aria-label="ปรึกษาทีมวิศวกร SahaiTech"
        >
          {/* Header */}
          <div className="bg-[#161616] text-white px-4 py-3.5 flex items-center justify-between gap-2 border-b border-white/[0.1]">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="relative w-8 h-8 rounded-md bg-white/[0.08] border border-white/[0.12] text-blue-400 flex items-center justify-center shrink-0">
                <Headphones className="w-4 h-4" />
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#161616]" />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-[13px] text-white leading-tight truncate">
                  ทีมวิศวกร SahaiTech
                </p>
                <p className="text-[11px] text-emerald-400 truncate">ออนไลน์ · ตอบกลับเบื้องต้นทันที</p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <a
                href={BRAND_CONFIG.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-7 px-2.5 rounded-md bg-[#06C755] hover:bg-[#05b34c] text-white text-[11px] font-semibold inline-flex items-center gap-1 transition-colors"
              >
                <span>LINE OA</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="ปิดหน้าต่างแชท"
                className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-md text-slate-300 hover:text-white hover:bg-white/[0.1] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Step 1: Pre-chat Lead Capture Form */}
          {!leadSubmitted ? (
            <div className="p-5 bg-slate-50 space-y-4">
              <div className="rounded-xl bg-white border border-slate-200 p-3.5 text-xs text-slate-600 leading-relaxed">
                กรอกชื่อและช่องทางติดต่อเบื้องต้นเพื่อเริ่มสนทนากับทีมวิศวกร เพื่อให้ทีมงานสามารถจัดส่งสรุปขอบเขตและประเมินราคาให้ท่านได้อย่างต่อเนื่อง
              </div>

              <form onSubmit={handlePreChatSubmit} className="space-y-3">
                <div>
                  <label htmlFor="chat-lead-name" className="block text-xs font-semibold text-slate-800 mb-1">
                    ชื่อ / ชื่อบริษัท <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="chat-lead-name"
                    type="text"
                    required
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    placeholder="เช่น คุณธนพล / บจก. สหพัฒน์"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base sm:text-xs text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="chat-lead-contact" className="block text-xs font-semibold text-slate-800 mb-1">
                    เบอร์โทร หรือ LINE ID <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="chat-lead-contact"
                    type="text"
                    required
                    value={leadContact}
                    onChange={(e) => setLeadContact(e.target.value)}
                    placeholder="เช่น 089-xxx-xxxx หรือ @lineid"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base sm:text-xs text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[42px] sm:h-9 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors"
                >
                  เริ่มสนทนากับทีมวิศวกร
                </button>
              </form>

              <div className="text-center pt-0.5">
                <button
                  type="button"
                  onClick={handleStartQuickChat}
                  className="text-[11px] text-slate-500 hover:text-blue-600 underline underline-offset-2"
                >
                  เริ่มสนทนาเบื้องต้นโดยยังไม่ระบุเบอร์โทร
                </button>
              </div>
            </div>
          ) : (
            /* Step 2: Active Live Chat Room */
            <div className="flex flex-col h-[390px] max-h-[68dvh] bg-slate-50">
              {/* Visitor Info Strip + LINE Handoff */}
              <div className="px-3.5 py-2 bg-white border-b border-slate-200 flex items-center justify-between gap-2 text-[11px]">
                <span className="text-slate-600 truncate">
                  ผู้ติดต่อ: <strong className="text-slate-950 font-semibold">{activeVisitorLabel}</strong>
                </span>
                <a
                  href={BRAND_CONFIG.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 hover:text-emerald-800 font-semibold shrink-0 inline-flex items-center gap-1"
                >
                  <span>คุยต่อใน LINE OA</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Message Feed */}
              <div className="flex-1 p-4 overflow-y-auto thin-scroll space-y-3 bg-slate-50">
                {messages.map((msg) => {
                  const isUser = msg.sender === 'user';
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[84%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                          isUser
                            ? 'bg-blue-600 text-white rounded-br-sm'
                            : 'bg-white border border-slate-200 text-slate-800 rounded-bl-sm shadow-2xs'
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 mt-1 px-1">
                        {msg.time}
                      </span>
                    </div>
                  );
                })}

                {isTyping && (
                  <div className="flex items-start">
                    <div className="px-3.5 py-2 rounded-2xl rounded-bl-sm bg-white border border-slate-200 text-xs text-slate-500">
                      กำลังพิมพ์คำตอบ...
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Topic Chips */}
              <div className="px-3 py-2 bg-white border-t border-slate-200 flex gap-1.5 overflow-x-auto thin-scroll">
                {CHAT_QUICK_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => sendMessage(topic)}
                    className="shrink-0 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-blue-200 text-[11px] font-medium transition-colors"
                  >
                    {topic}
                  </button>
                ))}
              </div>

              {/* Input Form */}
              <form
                onSubmit={handleSendForm}
                className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
              >
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="พิมพ์คำถามที่ต้องการสอบถาม..."
                  className="flex-1 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white px-3.5 py-2 text-base sm:text-xs text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!draft.trim()}
                  aria-label="ส่งข้อความ"
                  className="w-9 h-9 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 text-white flex items-center justify-center shrink-0 transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          )}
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
