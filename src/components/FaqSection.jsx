import React, { useState } from 'react';
import { ChevronDown, MessageSquare } from 'lucide-react';
import { FAQ_ITEMS } from '../data/portfolioData';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleIndex = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section
      id="faq"
      className="py-14 sm:py-18 lg:py-20 bg-slate-50 text-slate-900 border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Heading */}
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono text-xs font-medium text-blue-600">05 — คำถามที่พบบ่อย</p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-950 tracking-[-0.02em] leading-[1.25]">
              เรื่องที่เจ้าของธุรกิจมักถามก่อนเริ่มพัฒนา
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              สรุปเงื่อนไขสำคัญแบบตรงไปตรงมา หากมีคำถามเฉพาะเจาะจงเกี่ยวกับระบบของบริษัทคุณ สามารถทักปรึกษาทีมวิศวกรได้ฟรี
            </p>
            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>มีคำถามเพิ่มเติม? ทักสอบถามฟรี</span>
              </a>
            </div>
          </div>

          {/* Right Accordion List */}
          <div className="lg:col-span-8 divide-y divide-slate-200 rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-2xs">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => toggleIndex(idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors focus-ring"
                  >
                    <span className="text-sm sm:text-[15px] font-semibold text-slate-950 leading-snug">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-blue-600' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 text-[13px] sm:text-sm text-slate-600 leading-[1.7] border-t border-slate-100 pt-3.5 bg-slate-50/40">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
