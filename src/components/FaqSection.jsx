import React, { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { useSiteSettings } from '../context/SiteSettingsContext';
import { StyledText } from './StyledText';

export function FaqSection() {
  const { faqItems, pageCopy } = useSiteSettings();
  const copy = pageCopy.faq;
  const [openIndex, setOpenIndex] = useState(0);

  const toggleIndex = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section
      id="faq"
      className="py-16 sm:py-22 lg:py-24 bg-[#F5F5F5] text-[#161616]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left Editorial Heading (Unified IBM Plex Sans Thai) */}
          <Reveal className="lg:col-span-4">
            <div className="space-y-4">
              <h2 className="font-hero-thai text-[28px] sm:text-3xl lg:text-[38px] tracking-[-0.02em] leading-[1.2] text-[#161616]">
                <span className="font-normal text-[#505050]">
                  <StyledText text={copy.headingLead} styleKey="faq.headingLead" />
                </span>{' '}
                <strong className="font-bold text-[#161616]">
                  <StyledText text={copy.headingHighlight} styleKey="faq.headingHighlight" />
                </strong>
              </h2>
              <div className="pt-1">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#161616] hover:text-[#2563EB] transition-colors"
                >
                  <span>
                    <StyledText text={copy.contactLinkText} styleKey="faq.contactLinkText" />
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Crisp White Accordion List */}
          <Reveal delay={90} className="lg:col-span-8">
            <div className="divide-y divide-[#EBEBEB] rounded-2xl bg-white border border-[#E5E5E5] overflow-hidden shadow-[0_10px_28px_rgba(22,22,22,0.04)]">
              {faqItems.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => toggleIndex(idx)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                      className="w-full px-5 sm:px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#FAFAFA] transition-colors focus-ring"
                    >
                      <span className="text-sm sm:text-[16px] font-semibold text-[#161616] leading-snug">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#878787] shrink-0 transition-transform duration-300 ease-out ${
                          isOpen ? 'rotate-180 text-[#2563EB]' : ''
                        }`}
                      />
                    </button>
                    <div
                      id={`faq-panel-${idx}`}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 sm:px-6 pb-6 text-[13px] sm:text-[15px] text-[#505050] leading-[1.75] border-t border-[#EBEBEB] pt-4 bg-[#FAFAFA]/60">
                          {item.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
