import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, ExternalLink, Headphones } from 'lucide-react';
import { BRAND_CONFIG, CHAT_QUICK_TOPICS } from '../data/portfolioData';

function generateAutoReply(input) {
  const msg = input.toLowerCase();

  if (msg.includes('เว็บไซต์') || msg.includes('landing') || msg.includes('เซลส์เพจ')) {
    return 'เว็บไซต์ธุรกิจ / Sales Landing Page เริ่มต้นที่ 15,000 บาทครับ ใช้เวลาพัฒนาประมาณ 2–3 สัปดาห์ รองรับมือถือ 100% พร้อมติดตั้ง Pixel ยิงแอดได้ทันที ไม่ทราบว่าธุรกิจของคุณเป็นประเภทไหนครับ?';
  }
  if (msg.includes('หลังบ้าน') || msg.includes('สต็อก') || msg.includes('pos') || msg.includes('crm') || msg.includes('คิว')) {
    return 'ระบบจัดการหลังบ้าน / Web Application เฉพาะทาง เริ่มต้นที่ 35,000 บาทครับ ออกแบบฐานข้อมูลตามขั้นตอนงานจริงของธุรกิจ เชื่อมแจ้งเตือน LINE OA และแบ่งสิทธิ์พนักงานได้ คุณสามารถกด “ทดลองเล่น Live Demo” บนหน้าเว็บเพื่อดูตัวอย่างการทำงานได้เลยครับ';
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

export function LiveChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [leadName, setLeadName] = useState('');
  const [leadContact, setLeadContact] = useState('');
  const [activeVisitorLabel, setActiveVisitorLabel] = useState('');

  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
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

  const handleSkipDemo = () => {
    enterChatRoom('ผู้เยี่ยมชม (โหมดทดลองแชท)');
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
    <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div
          className="mb-3 w-[calc(100vw-1.5rem)] sm:w-[380px] max-w-[390px] bg-[#0E1013] rounded-xl shadow-[0_24px_60px_rgba(0,0,0,0.85)] border border-white/[0.12] overflow-hidden flex flex-col"
          role="dialog"
          aria-label="แชทด่วนกับทีม SahaiTech"
        >
          {/* Header */}
          <div className="bg-[#0B0C0E] text-[#F7F8F8] px-4 py-3 flex items-center justify-between gap-2 border-b border-white/[0.08]">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="relative w-8 h-8 rounded-lg bg-white/[0.05] border border-white/[0.1] text-[#8A94FF] flex items-center justify-center shrink-0">
                <Headphones className="w-4 h-4" />
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#0B0C0E]" />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-[13px] text-[#F7F8F8] leading-tight truncate">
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
                className="p-1.5 rounded-md text-[#9DA3AE] hover:text-[#F7F8F8] hover:bg-white/[0.06] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Step 1: Pre-chat Lead Capture Form */}
          {!leadSubmitted ? (
            <div className="p-5 bg-[#08090A] space-y-4">
              <div className="rounded-lg bg-[#0E1013] border border-white/[0.08] p-3 text-xs text-[#9DA3AE] leading-relaxed">
                กรอกชื่อและช่องทางติดต่อสั้นๆ เพื่อเริ่มแชทกับทีมพัฒนา หากคุณปิดหน้าเว็บก่อน ทีมงานจะส่งข้อมูลประเมินราคากลับให้ได้ต่อเนื่อง
              </div>

              <form onSubmit={handlePreChatSubmit} className="space-y-3">
                <div>
                  <label htmlFor="chat-lead-name" className="block text-xs font-medium text-[#D0D6E0] mb-1">
                    ชื่อ / ชื่อบริษัท <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="chat-lead-name"
                    type="text"
                    required
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    placeholder="เช่น คุณธนพล / บจก. สหพัฒน์"
                    className="w-full rounded-lg border border-white/[0.1] bg-[#0E1013] px-3 py-2 text-base sm:text-xs text-[#F7F8F8] placeholder:text-[#8C929C] focus:border-[#5E6AD2] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="chat-lead-contact" className="block text-xs font-medium text-[#D0D6E0] mb-1">
                    เบอร์โทร หรือ LINE ID <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="chat-lead-contact"
                    type="text"
                    required
                    value={leadContact}
                    onChange={(e) => setLeadContact(e.target.value)}
                    placeholder="เช่น 089-xxx-xxxx หรือ @lineid"
                    className="w-full rounded-lg border border-white/[0.1] bg-[#0E1013] px-3 py-2 text-base sm:text-xs text-[#F7F8F8] placeholder:text-[#8C929C] focus:border-[#5E6AD2] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full h-9 px-4 rounded-lg bg-[#5E6AD2] hover:bg-[#6E7BF2] text-white text-xs font-semibold transition-colors"
                >
                  เริ่มพูดคุยกับทีมงาน
                </button>
              </form>

              <div className="text-center pt-0.5">
                <button
                  type="button"
                  onClick={handleSkipDemo}
                  className="text-[11px] text-[#8C929C] hover:text-[#D0D6E0] underline underline-offset-2"
                >
                  ข้ามเพื่อทดลองแชท (โหมดสาธิต)
                </button>
              </div>
            </div>
          ) : (
            /* Step 2: Active Live Chat Room */
            <div className="flex flex-col h-[390px] max-h-[68dvh] bg-[#08090A]">
              {/* Visitor Info Strip + LINE Handoff */}
              <div className="px-3.5 py-2 bg-[#0E1013] border-b border-white/[0.07] flex items-center justify-between gap-2 text-[11px]">
                <span className="text-[#9DA3AE] truncate">
                  ผู้ติดต่อ: <strong className="text-[#F7F8F8] font-medium">{activeVisitorLabel}</strong>
                </span>
                <a
                  href={BRAND_CONFIG.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 font-medium shrink-0 inline-flex items-center gap-1"
                >
                  <span>คุยต่อใน LINE OA</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Message Feed */}
              <div className="flex-1 p-4 overflow-y-auto thin-scroll space-y-3 bg-[#08090A]">
                {messages.map((msg) => {
                  const isUser = msg.sender === 'user';
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[84%] px-3.5 py-2.5 rounded-xl text-xs leading-relaxed ${
                          isUser
                            ? 'bg-[#5E6AD2] text-white rounded-br-sm'
                            : 'bg-[#0E1013] border border-white/[0.09] text-[#D0D6E0] rounded-bl-sm'
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className="text-[10px] font-mono text-[#8C929C] mt-1 px-1">
                        {msg.time}
                      </span>
                    </div>
                  );
                })}

                {isTyping && (
                  <div className="flex items-start">
                    <div className="px-3.5 py-2 rounded-xl rounded-bl-sm bg-[#0E1013] border border-white/[0.08] text-xs text-[#9DA3AE]">
                      กำลังพิมพ์คำตอบ...
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Topic Chips */}
              <div className="px-3 py-2 bg-[#0B0C0E] border-t border-white/[0.07] flex gap-1.5 overflow-x-auto thin-scroll">
                {CHAT_QUICK_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => sendMessage(topic)}
                    className="shrink-0 px-2.5 py-1 rounded-md bg-white/[0.04] hover:bg-[#5E6AD2]/20 text-[#D0D6E0] hover:text-[#F7F8F8] border border-white/[0.08] hover:border-[#5E6AD2]/45 text-[11px] font-medium transition-colors"
                  >
                    {topic}
                  </button>
                ))}
              </div>

              {/* Input Form */}
              <form
                onSubmit={handleSendForm}
                className="p-3 bg-[#0E1013] border-t border-white/[0.08] flex items-center gap-2"
              >
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="พิมพ์คำถามที่ต้องการสอบถาม..."
                  className="flex-1 rounded-lg border border-white/[0.1] bg-[#08090A] px-3 py-2 text-base sm:text-xs text-[#F7F8F8] placeholder:text-[#8C929C] focus:border-[#5E6AD2] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!draft.trim()}
                  aria-label="ส่งข้อความ"
                  className="w-8 h-8 rounded-lg bg-[#5E6AD2] hover:bg-[#6E7BF2] disabled:bg-white/[0.06] disabled:text-[#8C929C] text-white flex items-center justify-center shrink-0 transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          )}
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'ปิดหน้าต่างแชทด่วน' : 'เปิดแชทด่วนกับทีมพัฒนา'}
        className="bg-[#0D0F12] hover:bg-[#14171C] text-[#F7F8F8] border border-white/[0.14] px-3.5 py-2.5 rounded-full shadow-[0_12px_32px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.08)] flex items-center gap-2.5 transition-all focus-ring"
      >
        <div className="relative w-7 h-7 rounded-full bg-[#F7F8F8] text-[#08090A] flex items-center justify-center shrink-0">
          {isOpen ? <X className="w-3.5 h-3.5" /> : <MessageSquare className="w-3.5 h-3.5" />}
          {!isOpen && (
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#0D0F12]" />
          )}
        </div>
        <div className="text-left hidden sm:block pr-1">
          <p className="text-xs font-medium text-[#F7F8F8] leading-tight">แชทด่วนกับทีม Dev</p>
          <p className="text-[10px] text-[#9DA3AE] mt-0.5">ออนไลน์ · สอบถามราคา</p>
        </div>
      </button>
    </div>
  );
}
