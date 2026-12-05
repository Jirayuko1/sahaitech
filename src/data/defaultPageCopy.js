/**
 * โครงสร้างข้อความเริ่มต้นทั้งหมดบนหน้าเว็บหลัก SahaiTech (8 โซน)
 * สามารถแก้ไขทุกตัวอักษรได้จากหน้า /admin -> ตั้งค่าเว็บ & เนื้อหา -> ข้อความทั้งหน้าเว็บ
 */
export const DEFAULT_PAGE_COPY = {
  navbar: {
    linkServices: 'บริการ & ราคา',
    linkPortfolio: 'ผลงานที่ผ่านมา',
    linkProcess: 'ขั้นตอนการทำงาน',
    linkContact: 'ติดต่อเรา',
    linkFaq: 'คำถามที่พบบ่อย (FAQ)',
    portalButton: 'ติดตามสถานะงาน',
    primaryCta: 'ปรึกษาฟรี',
    mobilePortalButton: 'ติดตามสถานะงาน (Client Portal)',
    mobileCallButton: 'โทรปรึกษา',
  },
  hero: {
    headlineLead: 'เปลี่ยนงานซ้ำซ้อนในธุรกิจ',
    headlineHighlight: 'ให้กลายเป็นระบบอัตโนมัติที่ทำงานแทนคุณ',
    subheadline:
      'รับพัฒนาเว็บไซต์ ระบบจัดการหลังบ้าน และแอปมือถือตามสั่ง ครบวงจรจนขึ้นระบบจริง',
    primaryCta: 'ประเมินราคาโปรเจกต์ฟรี',
  },
  services: {
    headingLine1: 'บริการพัฒนาและ',
    headingLine2Lead: 'ราคาเริ่มต้นที่',
    headingHighlight: 'ชัดเจน',
    selectPackageCta: 'เลือกแพ็กเกจนี้',
    estimatorTitle: 'คำนวณงบประมาณและระยะเวลาเบื้องต้นใน 15 วินาที',
    estimatorSubtitle:
      'เลือกประเภทระบบและฟีเจอร์ที่ต้องการ เพื่อดูช่วงงบประมาณและส่งต่อเข้าฟอร์มขอราคาได้ทันที',
    estimatorCta: 'ส่งสเปกนี้เข้าฟอร์มขอใบเสนอราคา',
    estimatorFootnote:
      '*ตัวเลขเป็นการประเมินเบื้องต้น รวม Source Code 100% และประกันแก้บั๊ก 90 วันแล้ว',
  },
  portfolio: {
    headingLead: 'ตัวอย่างผลงานจริงที่ออกแบบจาก',
    headingHighlight: 'ปัญหาหน้างานธุรกิจ',
    cardCta: 'ดูรายละเอียด',
  },
  portalShowcase: {
    headingPart1: 'เช็ก',
    headingBold1: 'ความคืบหน้าโปรเจกต์',
    headingPart2: 'ได้',
    headingPart3: 'ตลอด 24 ชม.',
    headingBold2: 'ผ่านห้องติดตามงานส่วนตัว',
    primaryCta: 'เข้าสู่ห้องติดตามงาน',
    secondaryCta: 'ดูวิธีการใช้งาน',
    highlights: [
      {
        title: 'อัปเดตงานแบบเรียลไทม์',
        description: 'ติดตามความคืบหน้าและไทม์ไลน์ได้ตลอด 24 ชม.',
      },
      {
        title: 'ปลอดภัยด้วยรหัส PIN 4 หลัก',
        description: 'เข้าถึงเฉพาะผู้เกี่ยวข้อง พร้อมลิงก์ตรวจงานจริง',
      },
      {
        title: 'รวมไฟล์และบรีฟในที่เดียว',
        description: 'แนบเอกสารและส่งฟีดแบ็กถึงทีมวิศวกรได้ทันที',
      },
    ],
    guideTitle: 'วิธีใช้งานห้องติดตามงาน (Client Portal)',
    guideSubtitle: '3 ขั้นตอนง่ายๆ ในการตรวจสอบความคืบหน้าโครงการ',
    guideSteps: [
      {
        step: '01',
        title: 'รับรหัสโครงการและรหัส PIN 4 หลัก',
        detail:
          'ลูกค้าทุกโครงการจะได้รับลิงก์ส่วนตัว (/track) พร้อมรหัสผ่านเฉพาะตั้งแต่วันแรกที่เริ่มพัฒนา',
      },
      {
        step: '02',
        title: 'ตรวจความคืบหน้าและทดสอบระบบบน Staging Link',
        detail:
          'เช็กเปอร์เซ็นต์การทำงานครบทั้ง 4 เฟส และคลิกเปิดระบบจริงรุ่นทดสอบได้ทุกสัปดาห์ก่อนส่งมอบ',
      },
      {
        step: '03',
        title: 'แนบไฟล์และฝากคอมเมนต์ถึงทีมวิศวกรโดยตรง',
        detail:
          'รวบรวมเอกสารบรีฟ รูปภาพ และประวัติการอัปเดตทั้งหมดไว้ในไทม์ไลน์เดียว ไม่ตกหล่นในแชท',
      },
    ],
  },
  process: {
    headingLead: 'ขั้นตอนการทำงาน 4 ขั้นตอน',
    headingHighlight: 'ที่ตรวจสอบได้จริง',
    laptopBadgeTitle: 'อัปเดตความคืบหน้า',
    laptopBadgeSubtitle: 'ทุกสัปดาห์',
    steps: [
      {
        step: '01',
        title: 'วิเคราะห์ความต้องการและประเมินราคา',
        description:
          'สรุปปัญหาหน้างาน ขอบเขตระบบ (Scope of Work) ระยะเวลา และใบเสนอราคาที่ชัดเจนก่อนเริ่มพัฒนา',
        deliverable: 'Scope of Work + ใบเสนอราคา',
      },
      {
        step: '02',
        title: 'ออกแบบ UI/UX และโครงสร้างระบบ',
        description:
          'จัดทำหน้าจอและขั้นตอนการใช้งานจริง (Prototype) ให้ทีมของคุณตรวจสอบและอนุมัติก่อนเริ่มเขียนโค้ด',
        deliverable: 'UI Prototype + โครงสร้างฐานข้อมูล',
      },
      {
        step: '03',
        title: 'พัฒนาและรายงานความคืบหน้ารายสัปดาห์',
        description:
          'แบ่งการพัฒนาเป็นรอบชัดเจน พร้อมเปิดลิงก์ระบบทดสอบ (Staging) ให้ตรวจสอบผ่าน Client Portal ทุกสัปดาห์',
        deliverable: 'Staging Link + รายงานรายสัปดาห์',
      },
      {
        step: '04',
        title: 'ทดสอบระบบ ส่งมอบ และอบรมใช้งาน',
        description:
          'ติดตั้งขึ้นเซิร์ฟเวอร์จริง อบรมทีมงาน ส่งมอบ Source Code 100% พร้อมรับประกันแก้ไขข้อผิดพลาด 90 วัน',
        deliverable: 'Source Code 100% + คู่มือใช้งาน',
      },
    ],
    whyTitle: 'ทำไมต้องเลือกเรา?',
    whyDescription:
      'มาตรฐานการทำงานระดับบริษัทที่ดูแลทุกโครงการอย่างใกล้ชิดและตรวจสอบได้จริง',
    whyItems: [
      {
        title: 'แบ่งชำระตามผลงานจริง',
        line1: '3 งวด (40% / 30% / 30%)',
        line2: 'ตามความคืบหน้าแต่ละเฟส',
      },
      {
        title: 'ส่งมอบ Source Code 100%',
        line1: 'เป็นเจ้าของโค้ดเต็มรูปแบบ',
        line2: 'ไม่มีค่าใช้จ่ายผูกมัดรายเดือน',
      },
      {
        title: 'รับประกันแก้ไขบั๊ก 90 วัน',
        line1: 'ทีมวิศวกรดูแลหลังส่งมอบ',
        line2: 'แก้ไขข้อผิดพลาดภายใน 90 วัน',
      },
    ],
    whyCta: 'ปรึกษาโปรเจกต์ของคุณวันนี้',
    whySubCta: 'หรือนัดหมายคุยรายละเอียดได้ฟรี',
  },
  faq: {
    headingLead: 'เรื่องที่เจ้าของธุรกิจ',
    headingHighlight: 'มักถามก่อนเริ่มพัฒนา',
    contactLinkText: 'มีคำถามเพิ่มเติม? ทักสอบถามฟรี',
  },
  contactFooter: {
    headingLead: 'ปรึกษาโปรเจกต์และ',
    headingHighlight: 'ขอใบเสนอราคาฟรี',
    ndaTitle: 'รักษาความลับข้อมูลธุรกิจ 100% (NDA Ready)',
    ndaSubtitle: 'ข้อมูลและเอกสารทุกโครงการถูกรักษาเป็นความลับ',
    lineCardTitle: 'ต้องการส่งบรีฟหรือปรึกษาด่วนทาง LINE?',
    lineCardCta: 'เปิดแชท LINE OA',
    phoneCardTitle: 'โทรปรึกษาทีมงานโดยตรง',
    phoneCardCta: 'โทรออกทันที',
    submitButtonText: 'ส่งข้อมูลเพื่อขอใบเสนอราคาฟรี',
    formFootnote:
      'ไม่มีค่าใช้จ่ายในการประเมินราคา และคุ้มครองข้อมูลตามนโยบายความเป็นส่วนตัว',
    footerDescription:
      'ทีมวิศวกรซอฟต์แวร์รับพัฒนาเว็บไซต์ ระบบหลังบ้าน แอปมือถือ และระบบเชื่อมต่อฮาร์ดแวร์สำหรับธุรกิจ SME และองค์กร',
    footerTagline: 'Source Code 100% · Weekly Updates · 90-Day Bug Warranty',
  },
  _styles: {},
};

/**
 * Deep-merge helper so partial saved page_copy JSON never leaves undefined fields
 */
export function mergePageCopy(saved) {
  if (!saved || typeof saved !== 'object') {
    return structuredCloneSafe(DEFAULT_PAGE_COPY);
  }

  const base = structuredCloneSafe(DEFAULT_PAGE_COPY);
  const sectionKeys = Object.keys(base).filter((k) => k !== '_styles');

  for (const key of sectionKeys) {
    const savedSec = saved[key];
    if (!savedSec || typeof savedSec !== 'object') continue;
    const baseSec = base[key];

    for (const field of Object.keys(baseSec)) {
      const val = savedSec[field];
      if (val === undefined || val === null) continue;

      if (Array.isArray(baseSec[field])) {
        if (Array.isArray(val) && val.length > 0) {
          baseSec[field] = baseSec[field].map((defaultItem, idx) =>
            val[idx] && typeof val[idx] === 'object'
              ? { ...defaultItem, ...val[idx] }
              : defaultItem
          );
        }
      } else if (typeof val === 'string') {
        baseSec[field] = val;
      }
    }
  }

  if (saved._styles && typeof saved._styles === 'object' && !Array.isArray(saved._styles)) {
    base._styles = { ...saved._styles };
  }

  return base;
}

export function structuredCloneSafe(obj) {
  return JSON.parse(JSON.stringify(obj));
}
