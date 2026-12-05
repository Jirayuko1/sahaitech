/**
 * ศูนย์รวมข้อมูลเว็บไซต์ SahaiTech
 * แก้ไขราคา ผลงาน ช่องทางติดต่อ หรือข้อมูล Client Portal ได้จากไฟล์นี้ไฟล์เดียว
 */

export const BRAND_CONFIG = {
  name: 'SahaiTech',
  tagline: 'Custom Software & Automation Studio',
  domain: 'sahaitech.com',
  email: 'contact@sahaitech.com',
  mobile: '091-928-1756',
  lineId: '@sahaitech',
  lineUrl: 'https://line.me/R/ti/p/@sahaitech',
  // หากมีรูป QR Code ของ LINE OA จริง ให้วางไฟล์ที่ public/images/line-qr.png แล้วใส่ '/images/line-qr.png'
  lineQrImage: '',
  location: 'กรุงเทพมหานคร (รับพัฒนาและดูแลลูกค้าทั่วประเทศ)',
  workingHours: 'จันทร์ – เสาร์ 09:00 – 18:30 น.',
  responseSla: 'ตอบกลับและประเมินราคาเบื้องต้นภายใน 24 ชม.',
  copyrightYear: '2026',
};

export const NAV_LINKS = [
  { label: 'บริการ & ราคา', href: '#services' },
  { label: 'ผลงานที่ผ่านมา', href: '#portfolio' },
  { label: 'ขั้นตอนการทำงาน', href: '#process' },
  { label: 'ติดต่อเรา', href: '#contact' },
];

export const HERO_CONTENT = {
  badge: 'รับพัฒนา Web App, Mobile App และระบบตามสั่งครบวงจร',
  headlineLead: 'เปลี่ยนงานซ้ำซ้อนในธุรกิจ',
  headlineHighlight: 'ให้กลายเป็นระบบอัตโนมัติที่ทำงานแทนคุณ',
  subheadline:
    'รับพัฒนาเว็บไซต์ ระบบจัดการหลังบ้าน และแอปมือถือตามสั่ง ครบวงจรจนขึ้นระบบจริง',
  primaryCta: 'ประเมินราคาโปรเจกต์ฟรี',
  secondaryCta: 'ดูตัวอย่างผลงาน',
  mockupCaption: 'ตัวอย่างผลงานจริงที่พัฒนาให้ลูกค้า',
  mockupImage: '/images/hero-showcase.jpg',
  mockupAlt: 'ตัวอย่างหน้าจอระบบ Web Backoffice Dashboard บนแล็ปท็อปคู่กับ Mobile App บนสมาร์ตโฟนที่ SahaiTech พัฒนาให้ลูกค้า',
  // หากต้องการเปลี่ยนวิดีโอพื้นหลังหน้าแรก ให้วางไฟล์ .mp4 ทับที่ public/videos/hero-bg.mp4
  heroVideo: '/videos/hero-bg.mp4',
  heroPoster: '/images/hero-video-poster.jpg',
  trustHighlights: [
    {
      label: 'ส่งมอบ Source Code 100%',
      detail: 'กรรมสิทธิ์โค้ดเป็นของคุณเต็มสิทธิ์',
    },
    {
      label: 'อัปเดตงานให้ดูทุกสัปดาห์',
      detail: 'เช็กความคืบหน้าได้ผ่านระบบออนไลน์',
    },
    {
      label: 'รับประกันแก้บั๊กฟรี 90 วัน',
      detail: 'ทีมวิศวกรดูแลต่อหลังขึ้นระบบจริง',
    },
  ],
};

export const SERVICE_PACKAGES = [
  {
    id: 'landing-web',
    formValue: 'เว็บไซต์ธุรกิจ / Landing Page',
    recommendedBudget: '15,000 – 35,000 บาท',
    bestFor: 'เหมาะกับธุรกิจที่ต้องการเว็บปิดการขายสำหรับยิงแอด',
    name: 'เว็บไซต์ธุรกิจ / Landing Page',
    subtitle: 'หน้าเว็บโหลดไว โครงสร้างชัดเจน ออกแบบเพื่อเปลี่ยนคนคลิกโฆษณา Google / Facebook ให้ทักขอราคา',
    startingPrice: '15,000',
    unit: 'บาท',
    duration: 'ระยะเวลา 2 – 3 สัปดาห์',
    popular: false,
    iconName: 'Globe',
    features: [
      'ออกแบบ UI/UX ใหม่ตามเอกลักษณ์แบรนด์ รองรับมือถือ 100%',
      'โครงสร้างเว็บโหลดเร็วพิเศษ (Core Web Vitals 90+) พร้อม SEO พื้นฐาน',
      'รองรับติดตั้ง Google Tag, Meta Pixel และ Conversion Tracking',
      'ระบบหลังบ้านสำหรับแก้ไขข้อความ รูปภาพ และบทความได้เอง',
      'รับประกันดูแลแก้ไขบั๊กฟรี 90 วัน พร้อมส่งมอบ Source Code',
    ],
  },
  {
    id: 'web-application',
    formValue: 'ระบบจัดการหลังบ้าน / Web Application',
    recommendedBudget: '35,000 – 50,000 บาท',
    bestFor: 'เหมาะกับ SME ที่อยากเลิกใช้ Excel และทำงานอัตโนมัติ',
    name: 'ระบบจัดการหลังบ้าน / Web Application',
    subtitle: 'เปลี่ยนไฟล์เอกสารและงานแอดมินซ้ำซ้อน ให้เป็นระบบฐานข้อมูลกลางที่เช็กยอดและอนุมัติงานได้ทุกที่',
    startingPrice: '35,000',
    unit: 'บาท',
    duration: 'ระยะเวลา 4 – 8 สัปดาห์',
    popular: true,
    popularLabel: 'ยอดนิยม',
    iconName: 'Layers',
    features: [
      'พัฒนาระบบตามขั้นตอนงานจริง เช่น สต็อกสินค้า, POS, จองคิว, CRM, ERP ขนาดย่อม',
      'Dashboard สรุปยอดขาย ต้นทุน และรายงานส่งออก Excel / PDF อัตโนมัติ',
      'เชื่อมต่อแจ้งเตือนออเดอร์และสถานะงานผ่าน LINE OA / Messaging API',
      'ระบบจัดการสิทธิ์ผู้ใช้งานหลายระดับ (Admin, Staff, Manager) พร้อมบันทึก Log',
      'เข้าใช้งานห้องติดตามงาน Client Portal ได้ 24 ชม. พร้อมอัปเดตรายสัปดาห์',
    ],
  },
  {
    id: 'mobile-hardware',
    formValue: 'แอปพลิเคชันมือถือ & ระบบเชื่อมต่อฮาร์ดแวร์',
    recommendedBudget: '50,000 – 150,000 บาท',
    bestFor: 'เหมาะกับธุรกิจที่มีหน้าร้าน ตู้ Kiosk หรือทีมภาคสนาม',
    name: 'แอปพลิเคชันมือถือ & ระบบเชื่อมต่อฮาร์ดแวร์',
    subtitle: 'พัฒนาแอป iOS / Android, หน้าจอตู้ Kiosk และระบบเชื่อมต่ออุปกรณ์หน้างานแบบเรียลไทม์',
    startingPrice: '50,000',
    unit: 'บาท',
    duration: 'ระยะเวลา 6 – 12 สัปดาห์',
    popular: false,
    iconName: 'Smartphone',
    features: [
      'พัฒนาแอปพลิเคชัน Cross-Platform (Flutter) รองรับทั้ง iOS และ Android',
      'เชื่อมต่อเครื่องอ่านบัตร NFC, สแกนบาร์โค้ด/QR, เครื่องพิมพ์ใบเสร็จ และ IoT',
      'ซิงก์ข้อมูลระหว่างหน้างานกับระบบหลังบ้านบน Cloud แบบเรียลไทม์',
      'รองรับการทำงานโหมด Offline-first เมื่อสัญญาณอินเทอร์เน็ตไม่เสถียร',
      'ดูแลขั้นตอนการนำแอปขึ้น App Store และ Google Play พร้อมอบรมทีมงาน',
    ],
  },
];

export const CASE_STUDY_FILTERS = [
  { key: 'all', label: 'ทั้งหมด' },
  { key: 'stock', label: 'คลัง & ออเดอร์' },
  { key: 'kiosk', label: 'Kiosk & NFC' },
  { key: 'clinic', label: 'คลินิก & จองคิว' },
  { key: 'classroom', label: 'ห้องเรียน EdTech' },
];

export const CASE_STUDIES = [
  {
    id: 'stock-order',
    code: 'CASE 01',
    clientLabel: 'WHOLESALE & E-COMMERCE',
    shortBadge: 'WEB APPLICATION · OMS',
    category: 'ค้าส่ง & อีคอมเมิร์ซ (Wholesale / E-Commerce)',
    title: 'ระบบจัดการคลังสินค้าและตัดสต็อกอัตโนมัติเชื่อม LINE OA',
    shortSummary:
      'ศูนย์กลางจัดการออเดอร์และสต็อกเรียลไทม์ ช่วยลดงานเอกสารแอดมิน 3.5 ชม./วัน และลดสต็อกคลาดเคลื่อนเหลือ 0%',
    deliveryTime: 'พัฒนา 5 สัปดาห์',
    readTime: 'อ่าน 3 นาที',
    scopeLine: 'WEB APPLICATION · LINE MESSAGING API · POSTGRESQL · 5 สัปดาห์',
    techTags: ['React', 'Node.js', 'Supabase', 'LINE API'],
    painPoint:
      'ทีมแอดมิน 4 คนใช้ไฟล์ Excel แยกกันบันทึกออเดอร์จากหลายช่องทาง ทำให้สต็อกไม่ตรงกัน เกิดปัญหาขายสินค้าเกินคลังเป็นประจำ และใช้เวลากว่า 3 ชั่วโมงต่อวันในการสรุปใบปะหน้าพัสดุ',
    solution:
      'ออกแบบ Web Application กลางสำหรับรับออเดอร์และตัดสต็อกแบบเรียลไทม์ เชื่อมแจ้งเตือนสต็อกใกล้หมดเข้ากลุ่ม LINE ของผู้จัดการอัตโนมัติ พร้อมระบบออกใบเสร็จและใบปะหน้าในคลิกเดียว',
    result: 'ลดเวลาทำงานเอกสารแอดมินลง 3.5 ชม./วัน และลดข้อผิดพลาดสต็อกตกหล่นเหลือ 0%',
    metrics: [
      { label: 'เวลาที่ประหยัดได้', value: '3.5 ชม./วัน' },
      { label: 'สต็อกคลาดเคลื่อน', value: '0%' },
    ],
    clientOverview: [
      'ธุรกิจค้าส่งและจำหน่ายสินค้าออนไลน์ที่มีคำสั่งซื้อเข้ามาพร้อมกันหลายช่องทางทั้งหน้าร้าน LINE OA และมาร์เก็ตเพลส โดยมีทีมแอดมินและพนักงานคลังสินค้าร่วมกันทำงานตลอดทั้งวัน',
      'เดิมทีมงานต้องคัดลอกออเดอร์ลงไฟล์ Excel แยกเครื่องและอัปเดตยอดคงเหลือด้วยมือ ส่งผลให้ข้อมูลล่าช้า ตรวจย้อนหลังยาก และเกิดปัญหาสินค้าขาดสต็อกโดยไม่รู้ตัวเมื่อมียอดสั่งซื้อจำนวนมาก',
    ],
    challengeHeadline: 'สิ่งที่ทีมปฏิบัติงานต้องการแก้ไขเร่งด่วน',
    challengeIntro:
      'เมื่อปริมาณคำสั่งซื้อเติบโตขึ้น ระบบเอกสารเดิมไม่สามารถรองรับการทำงานพร้อมกันของหลายแผนกได้อย่างแม่นยำ',
    challenges: [
      {
        code: 'CHALLENGE 01',
        title: 'สต็อกไม่ตรงกันระหว่างช่องทางขาย',
        description:
          'แอดมิน 4 คนอัปเดตไฟล์แยกกัน ทำให้เกิดปัญหาขายสินค้าเกินจำนวนที่มีจริงในคลังและต้องคอยแจ้งยกเลิกออเดอร์ลูกค้า',
      },
      {
        code: 'CHALLENGE 02',
        title: 'เสียเวลาทำเอกสารและใบปะหน้าซ้ำซ้อน',
        description:
          'ต้องใช้เวลากว่า 3 ชั่วโมงต่อวันในการรวบรวมรายชื่อจัดส่ง พิมพ์ใบเสร็จ และกระทบยอดโอนเงินช่วงเย็น',
      },
      {
        code: 'CHALLENGE 03',
        title: 'ไม่มีระบบแจ้งเตือนและตรวจสอบย้อนหลัง',
        description:
          'ผู้บริหารไม่สามารถดูยอดขายและจุดสั่งซื้อซ้ำแบบเรียลไทม์ได้ รวมถึงตรวจสอบไม่ได้ว่าใครเป็นผู้แก้ไขยอดสินค้า',
      },
    ],
    whatWeDidHeadline: 'ออกแบบระบบจัดการสต็อกและออเดอร์ครบวงจรทุกขั้นตอน',
    whatWeDidIntro:
      'ทีมวิศวกร SahaiTech ทำงานร่วมกับฝ่ายคลังสินค้าและแอดมินเพื่อแปลงขั้นตอนหน้างานจริงให้เป็น Web Application กลางที่ใช้งานง่ายและตรวจสอบย้อนหลังได้ทุกการเคลื่อนไหว',
    workAreas: [
      {
        areaCode: 'AREA 01 · DATABASE & SYNC',
        tag: 'ARCHITECTURE',
        title: 'ฐานข้อมูลกลางตัดสต็อกเรียลไทม์แบบ Atomic',
        description:
          'ออกแบบโครงสร้าง PostgreSQL ที่รองรับการบันทึกออเดอร์พร้อมกันหลายคนโดยไม่เกิดยอดติดลบหรือข้อมูลชนกัน พร้อมบันทึก Audit Log ทุกครั้งที่มีการปรับยอด',
      },
      {
        areaCode: 'AREA 02 · ORDER WORKFLOW',
        tag: 'UX / UI DESIGN',
        title: 'หน้าจอรับออเดอร์และออกใบปะหน้าในคลิกเดียว',
        description:
          'ออกแบบหน้าจอ Backoffice ที่ลดขั้นตอนการกรอกข้อมูลซ้ำซ้อน รองรับการสแกนบาร์โค้ดหยิบสินค้าและส่งออกรายงาน Excel / PDF ได้ทันที',
      },
      {
        areaCode: 'AREA 03 · LINE AUTOMATION',
        tag: 'INTEGRATION',
        title: 'เชื่อมต่อแจ้งเตือนเข้า LINE OA อัตโนมัติ',
        description:
          'ส่งแจ้งเตือนทันทีเมื่อสินค้าต่ำกว่าจุดสั่งซื้อ (Reorder Point) พร้อมสรุปยอดขายและสถานะการจัดส่งรายวันตรงเข้ากลุ่มผู้บริหาร',
      },
      {
        areaCode: 'AREA 04 · ROLE & HANDOVER',
        tag: 'SECURITY & LAUNCH',
        title: 'แบ่งสิทธิ์พนักงาน 3 ระดับพร้อมอบรมใช้งานจริง',
        description:
          'กำหนดสิทธิ์ Owner, Manager และ Staff แยกตามหน้าที่ ขึ้นระบบ Production บน Cloud พร้อมส่งมอบ Source Code 100% และดูแลหลังการขาย 90 วัน',
      },
    ],
    impactQuote:
      '“ลดเวลาทำงานเอกสารของทีมแอดมินลง 3.5 ชั่วโมงต่อวัน และควบคุมยอดสต็อกได้แม่นยำ 100% โดยไม่ต้องเพิ่มจำนวนพนักงาน”',
    impactSubtext: 'ผลลัพธ์จริงหลังเปิดใช้งานระบบในสายงานค้าส่งและคลังสินค้า',
    image: '/images/case-stock-oms.jpg',
    imageAlt: 'หน้าจอระบบจัดการคลังสินค้าและตัดสต็อกอัตโนมัติพร้อมเครื่องสแกนบาร์โค้ด',
    previewVideo: '/videos/case-stock-oms.mp4',
    recommendedPackage: 'ระบบจัดการหลังบ้าน / Web Application',
    recommendedBudget: '35,000 – 50,000 บาท',
    demoType: 'stock',
  },
  {
    id: 'kiosk-nfc',
    code: 'CASE 02',
    clientLabel: 'F&B & CORPORATE CANTEEN',
    shortBadge: 'KIOSK APP · NFC HARDWARE',
    category: 'ร้านอาหาร & ศูนย์อาหารองค์กร (F&B / Hardware)',
    title: 'แอป Kiosk สั่งซื้อสินค้าและชำระเงินด้วยบัตรพนักงาน NFC',
    shortSummary:
      'ตู้สั่งอาหารและเครื่องดื่มหน้าจอสัมผัสแตะบัตร NFC จบใน 12 วินาที รองรับผู้ใช้ช่วงพักเที่ยงเพิ่มขึ้น 2.2 เท่า',
    deliveryTime: 'พัฒนา 7 สัปดาห์',
    readTime: 'อ่าน 3 นาที',
    scopeLine: 'FLUTTER KIOSK · NFC READER · THERMAL PRINTER · CLOUD SYNC · 7 สัปดาห์',
    techTags: ['Flutter', 'NFC Reader', 'Thermal Printer', 'Cloud Sync'],
    painPoint:
      'ช่วงพักเที่ยง 12:00 – 13:00 น. มีพนักงานต่อคิวรอจ่ายเงินยาวเกิน 15 นาที แคชเชียร์ทอนเงินไม่ทัน และฝ่ายบัญชีต้องมานั่งกระทบยอดเงินสดด้วยมือทุกสิ้นเดือน',
    solution:
      'พัฒนาแอปตู้ Kiosk หน้าจอสัมผัสเชื่อมต่อเครื่องอ่านบัตร NFC ประจำตัวพนักงานและเครื่องพิมพ์บัตรคิว ตัดวงเงินอัตโนมัติพร้อมส่งรายการเข้าหน้าจอครัวและสรุปยอดบัญชีบน Cloud ทันที',
    result: 'ทำรายการสั่งซื้อและชำระเงินเสร็จใน 12 วินาที รองรับลูกค้าช่วงพีคเพิ่มขึ้น 2.2 เท่า',
    metrics: [
      { label: 'เวลาต่อรายการ', value: '12 วินาที' },
      { label: 'รองรับลูกค้าช่วงพีค', value: '+220%' },
    ],
    clientOverview: [
      'ศูนย์อาหารและคาเฟ่สวัสดิการภายในองค์กรขนาดใหญ่ที่มีพนักงานกว่า 800 คนเข้ามาใช้บริการพร้อมกันในช่วงเวลาพักเที่ยงเพียง 1 ชั่วโมง',
      'องค์กรต้องการเปลี่ยนระบบการสั่งซื้อและหักสวัสดิการจากเงินสดและคูปองกระดาษ ให้เชื่อมต่อกับบัตรพนักงาน NFC ที่มีอยู่แล้ว ลดคิวรอและปิดงบฝ่ายบัญชีได้แบบอัตโนมัติ',
    ],
    challengeHeadline: 'โจทย์สำคัญของระบบหน้างานที่ต้องเร็วและเสถียรสูง',
    challengeIntro:
      'ระบบต้องรองรับการใช้งานต่อเนื่องช่วงเวลาเร่งด่วนโดยไม่สะดุด พร้อมเชื่อมต่ออุปกรณ์ฮาร์ดแวร์หลายชนิดพร้อมกัน',
    challenges: [
      {
        code: 'CHALLENGE 01',
        title: 'คิวรอชำระเงินหน้าเคาน์เตอร์ยาวเกิน 15 นาที',
        description:
          'ขั้นตอนการสั่งและทอนเงินสดด้วยมือทำให้ช่วงเวลา 12:00–13:00 น. เกิดคอขวด พนักงานเสียเวลาพักและร้านเสียโอกาสขาย',
      },
      {
        code: 'CHALLENGE 02',
        title: 'ต้องเชื่อมต่อฮาร์ดแวร์หลายอุปกรณ์พร้อมกัน',
        description:
          'แอปต้องสื่อสารกับหัวอ่านบัตรพนักงาน NFC เครื่องพิมพ์ใบเสร็จความร้อน และหน้าจอครัว (KDS) ได้อย่างแม่นยำในเสี้ยววินาที',
      },
      {
        code: 'CHALLENGE 03',
        title: 'ภาระการกระทบยอดสวัสดิการของฝ่ายบัญชี',
        description:
          'การรวมบิลคูปองกระดาษและตรวจสอบสิทธิ์สวัสดิการรายบุคคลทุกสิ้นเดือนใช้เวลานานและเสี่ยงต่อความคลาดเคลื่อน',
      },
    ],
    whatWeDidHeadline: 'พัฒนาแอป Kiosk เชื่อมต่อฮาร์ดแวร์และระบบบัญชีบน Cloud',
    whatWeDidIntro:
      'เราออกแบบทั้งประสบการณ์หน้าจอสัมผัสสำหรับผู้ใช้ทั่วไป และสถาปัตยกรรมเชื่อมต่ออุปกรณ์หน้างานที่รองรับการทำงานต่อเนื่องแม้สัญญาณอินเทอร์เน็ตช้า',
    workAreas: [
      {
        areaCode: 'AREA 01 · KIOSK UX/UI',
        tag: 'TOUCH INTERFACE',
        title: 'ออกแบบหน้าจอสัมผัสสั่งซื้อง่ายใน 3 ขั้นตอน',
        description:
          'ปรับขนาดปุ่ม ฟอนต์ และขั้นตอนการเลือกเมนูให้พนักงานทุกคนใช้งานได้ทันทีโดยไม่ต้องมีเจ้าหน้าที่คอยยืนแนะนำ',
      },
      {
        areaCode: 'AREA 02 · HARDWARE BRIDGE',
        tag: 'NFC & PRINTER',
        title: 'เชื่อมต่อหัวอ่านบัตร NFC และเครื่องพิมพ์บัตรคิวอัตโนมัติ',
        description:
          'เขียนโมดูลสื่อสารกับเครื่องอ่านบัตรพนักงานและเครื่องพิมพ์ Thermal 80mm ตรวจสอบวงเงินคงเหลือและตัดยอดในเวลาไม่ถึง 1 วินาที',
      },
      {
        areaCode: 'AREA 03 · OFFLINE-FIRST SYNC',
        tag: 'RELIABILITY',
        title: 'ส่งออเดอร์เข้าจอครัวพร้อมซิงก์ข้อมูลบน Cloud',
        description:
          'ออกแบบระบบคิวออเดอร์ที่ส่งรายการตรงเข้าครัวทันที และเก็บแคชสำรองเมื่อสัญญาณ Wi-Fi แกว่งเพื่อไม่ให้หน้าร้านหยุดชะงัก',
      },
      {
        areaCode: 'AREA 04 · ACCOUNTING EXPORT',
        tag: 'BACKOFFICE',
        title: 'รายงานสรุปสวัสดิการพร้อมส่งออกให้ฝ่ายบัญชี',
        description:
          'สร้างเว็บหลังบ้านสำหรับจัดการเมนู เติมวงเงินพนักงาน และส่งออกไฟล์สรุปยอดประจำเดือนเข้าสู่ระบบบัญชีได้ทันที',
      },
    ],
    impactQuote:
      '“สั่งซื้อและชำระเงินผ่านบัตรพนักงาน NFC เสร็จภายใน 12 วินาที รองรับผู้ใช้ช่วงพักเที่ยงได้เพิ่มขึ้น 2.2 เท่า พร้อมปิดยอดบัญชีได้ทันทีทุกสิ้นวัน”',
    impactSubtext: 'ผลลัพธ์จริงจากการติดตั้งตู้ Kiosk ในศูนย์อาหารองค์กร',
    image: '/images/case-kiosk-nfc.jpg',
    imageAlt: 'ตู้ Kiosk หน้าจอสัมผัสสั่งซื้อเครื่องดื่มพร้อมการแตะบัตรพนักงาน NFC ชำระเงิน',
    previewVideo: '/videos/case-kiosk-nfc.mp4',
    recommendedPackage: 'แอปพลิเคชันมือถือ & ระบบเชื่อมต่อฮาร์ดแวร์',
    recommendedBudget: '50,000 – 150,000 บาท',
    demoType: 'kiosk',
  },
  {
    id: 'clinic-queue',
    code: 'CASE 03',
    clientLabel: 'HEALTHCARE & CLINIC SME',
    shortBadge: 'LINE LIFF · BOOKING SYSTEM',
    category: 'คลินิกทันตกรรม & ความงาม (Healthcare SME)',
    title: 'ระบบจองคิวนัดหมายแพทย์และจัดการประวัติผู้รับบริการ',
    shortSummary:
      'ระบบจองคิวผ่าน LINE LIFF พร้อมแจ้งเตือนก่อนนัด 24 ชม. ลดอัตราการผิดนัด (No-Show) ลงถึง 68%',
    deliveryTime: 'พัฒนา 6 สัปดาห์',
    readTime: 'อ่าน 3 นาที',
    scopeLine: 'NEXT.JS · POSTGRESQL · LINE LIFF · AUTO REMINDER · 6 สัปดาห์',
    techTags: ['Next.js', 'PostgreSQL', 'LINE LIFF', 'Auto Reminder'],
    painPoint:
      'ลูกค้าทักจองคิวผ่านแชทหลายคนพร้อมกัน ทำให้ลงตารางหมอซ้ำซ้อน และมีอัตราผู้ป่วยลืมนัด (No-Show) สูงถึง 24% ส่งผลให้ห้องตรวจว่างและเสียโอกาสสร้างรายได้',
    solution:
      'สร้างระบบจองคิวผ่าน LINE LIFF ที่เช็กตารางว่างของแพทย์แต่ละท่านได้ทันที พร้อมส่งข้อความแจ้งเตือนก่อนถึงเวลานัด 24 ชม. และหน้าจอบอร์ดเรียกคิวสำหรับเคาน์เตอร์พยาบาล',
    result: 'ลดอัตราลูกค้าไม่มาตามนัด (No-Show) ลง 68% และลดภาระแอดมินตอบคำถามตารางว่าง 60%',
    metrics: [
      { label: 'ลดการผิดนัด (No-Show)', value: '-68%' },
      { label: 'ลดงานตอบแชทจองคิว', value: '-60%' },
    ],
    clientOverview: [
      'คลินิกทันตกรรมและคลินิกความงามที่มีแพทย์ผู้เชี่ยวชาญหลายท่านประจำการหมุนเวียนตามวันและห้องตรวจ พร้อมฐานลูกค้าที่ติดต่อผ่าน LINE Official Account เป็นหลัก',
      'คลินิกต้องการยกระดับประสบการณ์นัดหมายให้คนไข้ตรวจสอบเวลาว่างและจองคิวได้ด้วยตนเองตลอด 24 ชม. พร้อมเชื่อมข้อมูลเข้าหน้าจอเคาน์เตอร์พยาบาลอย่างเป็นระบบ',
    ],
    challengeHeadline: 'ปัญหาหลักที่ทำให้คลินิกเสียโอกาสทางรายได้',
    challengeIntro:
      'การจัดการตารางแพทย์ผ่านแชทและสมุดจดทำให้เกิดข้อผิดพลาดซ้ำซ้อนและสร้างภาระให้ทีมเคาน์เตอร์อย่างหนัก',
    challenges: [
      {
        code: 'CHALLENGE 01',
        title: 'ลงตารางแพทย์ซ้ำซ้อนในช่วงเวลาเดียวกัน',
        description:
          'เมื่อแอดมินหลายคนรับจองผ่านแชทพร้อมกัน มักเกิดการนัดคนไข้ชนเวลาเดิมจนต้องโทรขอเลื่อนและกระทบภาพลักษณ์คลินิก',
      },
      {
        code: 'CHALLENGE 02',
        title: 'อัตราผู้รับบริการลืมนัด (No-Show) สูง 24%',
        description:
          'เคาน์เตอร์ไม่มีเวลาพอในการโทรคอนเฟิร์มทุกรายล่วงหน้า ทำให้เกิดช่วงเวลาห้องตรวจว่างที่เสียโอกาสรับเคสอื่น',
      },
      {
        code: 'CHALLENGE 03',
        title: 'ค้นหาประวัติการรักษาและคิวหน้าร้านล่าช้า',
        description:
          'ข้อมูลนัดหมายและประวัติหัตถการเดิมแยกอยู่คนละที่ ทำให้การต้อนรับหน้าร้านและเรียกคิวเข้าห้องตรวจไม่ต่อเนื่อง',
      },
    ],
    whatWeDidHeadline: 'เชื่อมประสบการณ์จองคิวผ่าน LINE เข้ากับระบบเคาน์เตอร์คลินิก',
    whatWeDidIntro:
      'ออกแบบระบบที่คนไข้ใช้งานได้ทันทีในแอป LINE ที่คุ้นเคย โดยไม่ต้องดาวน์โหลดแอปใหม่ และช่วยให้ทีมพยาบาลบริหารคิวหน้าร้านได้ครบในหน้าจอเดียว',
    workAreas: [
      {
        areaCode: 'AREA 01 · LINE LIFF BOOKING',
        tag: 'PATIENT JOURNEY',
        title: 'หน้าจอเช็กตารางว่างแพทย์และจองคิวผ่าน LINE',
        description:
          'แสดงช่วงเวลาว่างจริงตามประเภทหัตถการและแพทย์ผู้ตรวจ พร้อมล็อกคิวอัตโนมัติทันทีที่กดยืนยันเพื่อป้องกันการจองชนกัน',
      },
      {
        areaCode: 'AREA 02 · AUTO REMINDER',
        tag: 'RETENTION',
        title: 'ระบบแจ้งเตือนนัดหมายอัตโนมัติก่อนถึงคิว 24 ชม.',
        description:
          'ส่งข้อความแจ้งเตือนและปุ่มยืนยันหรือขอเลื่อนนัดผ่าน LINE OA อัตโนมัติ ช่วยให้คลินิกนำช่วงเวลาที่ถูกยกเลิกไปเปิดรับคิวอื่นได้ทันท่วงที',
      },
      {
        areaCode: 'AREA 03 · COUNTER QUEUE BOARD',
        tag: 'OPERATIONS',
        title: 'หน้าจอบอร์ดจัดการคิวและประวัติคนไข้สำหรับเคาน์เตอร์',
        description:
          'รวมสถานะรอตรวจ กำลังตรวจ และเสร็จสิ้นไว้ในหน้าจอเดียว เชื่อมข้อมูลหัตถการและบันทึกการนัดติดตามผลต่อเนื่อง',
      },
      {
        areaCode: 'AREA 04 · PDPA & ANALYTICS',
        tag: 'SECURITY',
        title: 'มาตรฐานความปลอดภัยข้อมูลผู้ป่วยและรายงานผู้บริหาร',
        description:
          'เข้ารหัสข้อมูลส่วนบุคคล แยกสิทธิ์การเข้าถึงตามบทบาท พร้อมรายงานอัตราการใช้ห้องตรวจและยอดนัดหมายรายเดือน',
      },
    ],
    impactQuote:
      '“ลดอัตราการผิดนัดของลูกค้าลง 68% และลดภาระแอดมินในการตอบคำถามตารางว่างได้กว่า 60% ตั้งแต่เดือนแรกที่เปิดใช้งาน”',
    impactSubtext: 'ผลลัพธ์จริงในคลินิกทันตกรรมและสถานพยาบาลเอกชน',
    image: '/images/case-clinic-queue.jpg',
    imageAlt: 'หน้าจอระบบจองคิวและตารางนัดหมายแพทย์บนแท็บเล็ตคู่กับหน้าจอยืนยันคิวบนมือถือ',
    previewVideo: '/videos/case-clinic-queue.mp4',
    recommendedPackage: 'ระบบจัดการหลังบ้าน / Web Application',
    recommendedBudget: '35,000 – 50,000 บาท',
    demoType: 'clinic',
  },
  {
    id: 'classroom-engine',
    code: 'CASE 04',
    clientLabel: 'EDTECH & CORPORATE TRAINING',
    shortBadge: 'REALTIME WEB APP · WORKSHOP',
    category: 'สถาบันฝึกอบรม & การศึกษา (EdTech / Corporate Training)',
    title: 'แพลตฟอร์มจัดการห้องเรียน สุ่มผู้เรียน และแบ่งกลุ่มเรียลไทม์',
    shortSummary:
      'ระบบห้องเรียน Workshop เรียลไทม์เข้าผ่าน QR Code ลดเวลาเตรียมกิจกรรมลง 80% และเพิ่มการมีส่วนร่วม +65%',
    deliveryTime: 'พัฒนา 4 สัปดาห์',
    readTime: 'อ่าน 2 นาที',
    scopeLine: 'REACT · WEBSOCKET · SUPABASE REALTIME · DOCKER · 4 สัปดาห์',
    techTags: ['React', 'WebSocket', 'Supabase Realtime', 'Docker'],
    painPoint:
      'วิทยากรและผู้สอนเสียเวลากว่า 20 นาทีต่อคลาสในการเช็กชื่อ แบ่งกลุ่ม Workshop และสุ่มผู้เรียนตอบคำถาม รวมถึงไม่สามารถเก็บสถิติการมีส่วนร่วมรายบุคคลได้ทันที',
    solution:
      'พัฒนา Web App ห้องเรียนแบบเรียลไทม์ที่ผู้เรียนเข้าห้องผ่าน QR Code ได้ทันทีโดยไม่ต้องโหลดแอป มีระบบสุ่มชื่อแบบไม่ซ้ำคน แบ่งกลุ่มอัตโนมัติตามจำนวนที่กำหนด และบันทึกคะแนนการมีส่วนร่วม',
    result: 'ลดเวลาจัดการกิจกรรมในห้องเรียนลง 80% และเพิ่มอัตราการมีส่วนร่วมของผู้เรียนขึ้น 65%',
    metrics: [
      { label: 'ลดเวลาเตรียมกิจกรรม', value: '-80%' },
      { label: 'การมีส่วนร่วมในคลาส', value: '+65%' },
    ],
    clientOverview: [
      'สถาบันฝึกอบรมองค์กรและผู้จัด Workshop ที่ต้องดูแลผู้เข้าอบรมครั้งละ 30–120 คนต่อรุ่น ทั้งในห้องเรียนจริงและคลาสแบบ Hybrid',
      'ทีมวิทยากรต้องการเครื่องมือที่ช่วยให้กิจกรรมในห้องเรียนลื่นไหล ทันสมัย แบ่งกลุ่มและสุ่มตอบคำถามได้โปร่งใส พร้อมเก็บสถิติการมีส่วนร่วมเพื่อสรุปส่งให้องค์กรผู้ว่าจ้าง',
    ],
    challengeHeadline: 'อุปสรรคที่ทำให้จังหวะการสอนสะดุด',
    challengeIntro:
      'การจัดการผู้เรียนจำนวนมากด้วยสเปรดชีตหรือกระดาษจับฉลากใช้เวลานานและทำให้บรรยากาศ Workshop ขาดความต่อเนื่อง',
    challenges: [
      {
        code: 'CHALLENGE 01',
        title: 'เสียเวลาจัดกลุ่มและเช็กชื่อกว่า 20 นาทีต่อคลาส',
        description:
          'เมื่อมีผู้เข้าอบรมหลายสิบคน การจับกลุ่มคละแผนกหรือปรับกลุ่มใหม่กลางคลาสทำได้ช้าและวุ่นวาย',
      },
      {
        code: 'CHALLENGE 02',
        title: 'การสุ่มผู้ตอบคำถามซ้ำคนเดิมและไม่ทั่วถึง',
        description:
          'วิทยากรไม่สามารถจดจำได้ว่าสุ่มใครไปแล้วบ้าง ทำให้ผู้เรียนบางกลุ่มไม่ได้มีส่วนร่วมในกิจกรรม',
      },
      {
        code: 'CHALLENGE 03',
        title: 'ขาดรายงานสรุปการมีส่วนร่วมรายบุคคลหลังจบคลาส',
        description:
          'ฝ่าย HR ขององค์กรผู้ว่าจ้างต้องการรายงานสรุปผลลัพธ์และคะแนนกิจกรรมหลังจบการอบรมอย่างเป็นรูปธรรม',
      },
    ],
    whatWeDidHeadline: 'สร้างแพลตฟอร์มห้องเรียนเรียลไทม์ที่ใช้งานได้ทันทีไม่ต้องโหลดแอป',
    whatWeDidIntro:
      'ออกแบบ Web Application น้ำหนักเบาที่รองรับผู้เรียนเข้าห้องพร้อมกันผ่าน QR Code และควบคุมทุกกิจกรรมจากหน้าจอวิทยากรแบบเรียลไทม์',
    workAreas: [
      {
        areaCode: 'AREA 01 · QR JOIN & REALTIME',
        tag: 'WEBSOCKET',
        title: 'เข้าห้องเรียนผ่าน QR Code และซิงก์สถานะทุกหน้าจอ',
        description:
          'ผู้เรียนสแกนเข้าห้องผ่านเบราว์เซอร์มือถือได้ทันทีใน 5 วินาที พร้อมแสดงรายชื่อและกลุ่มบนจอโปรเจกเตอร์แบบเรียลไทม์',
      },
      {
        areaCode: 'AREA 02 · FAIR RANDOMIZER',
        tag: 'ACTIVITY ENGINE',
        title: 'ระบบสุ่มรายชื่อแบบไม่ซ้ำคนจนกว่าจะครบทั้งห้อง',
        description:
          'เก็บสถานะผู้ที่ถูกสุ่มไปแล้วอัตโนมัติพร้อมปุ่มให้คะแนนทันที ช่วยให้การมีส่วนร่วมกระจายทั่วถึงทุกคน',
      },
      {
        areaCode: 'AREA 03 · SMART GROUPING',
        tag: 'WORKSHOP TOOL',
        title: 'แบ่งกลุ่ม Workshop อัตโนมัติตามจำนวนที่กำหนด',
        description:
          'คำนวณและจัดกลุ่มใหม่ได้ในคลิกเดียว รองรับทั้งการแบ่งตามจำนวนกลุ่มหรือจำนวนคนต่อกลุ่มอย่างสมดุล',
      },
      {
        areaCode: 'AREA 04 · REPORT & DOCKER',
        tag: 'DEPLOYMENT',
        title: 'ส่งออกรายงานคะแนนการมีส่วนร่วมและติดตั้งด้วย Docker',
        description:
          'สรุปสถิติผู้เข้าอบรมเป็นไฟล์ Excel/PDF หลังจบคลาสทันที พร้อมแพ็กเกจ Docker สำหรับติดตั้งบนเซิร์ฟเวอร์ของสถาบันได้ง่าย',
      },
    ],
    impactQuote:
      '“ลดเวลาจัดการกิจกรรมและแบ่งกลุ่มในห้องเรียนลง 80% พร้อมเพิ่มการมีส่วนร่วมของผู้เข้าอบรมขึ้น 65% ในทุกคลาส Workshop”',
    impactSubtext: 'ผลลัพธ์จริงในสถาบันฝึกอบรมและหลักสูตรพัฒนาบุคลากรองค์กร',
    image: '/images/case-classroom-engine.jpg',
    imageAlt: 'แพลตฟอร์มจัดการห้องเรียนและแบ่งกลุ่ม Workshop แบบเรียลไทม์บนหน้าจอแล็ปท็อป',
    previewVideo: '/videos/case-classroom-engine.mp4',
    recommendedPackage: 'ระบบจัดการหลังบ้าน / Web Application',
    recommendedBudget: '35,000 – 50,000 บาท',
    demoType: 'classroom',
  },
];

export const CLIENT_PORTAL_PROJECTS = {
  'SHT-2026': {
    projectId: 'SHT-2026',
    pin: '1234',
    projectName: 'ระบบจัดการสต็อกและออเดอร์หน้าร้าน (Multi-Branch OMS)',
    clientName: 'บจก. สหพัฒน์ คอมเมิร์ซ แอนด์ ซัพพลาย',
    contactPerson: 'คุณธนพล วรโชติ',
    leadEngineer: 'คุณกิตติภพ (Lead Full-Stack)',
    startDate: '02 พ.ย. 2026',
    targetLaunchDate: '15 ธ.ค. 2026',
    dateRangeFull: '02 พฤศจิกายน 2026 – 15 ธันวาคม 2026',
    activeWeekDays: [
      { short: 'จันทร์', date: '01 ธ.ค.' },
      { short: 'อังคาร', date: '02 ธ.ค.', isToday: true },
      { short: 'พุธ', date: '03 ธ.ค.' },
      { short: 'พฤหัสบดี', date: '04 ธ.ค.' },
      { short: 'ศุกร์', date: '05 ธ.ค.' },
      { short: 'เสาร์', date: '06 ธ.ค.' },
      { short: 'อาทิตย์', date: '07 ธ.ค.' },
    ],
    overallProgress: 75,
    statusLabel: 'กำลังพัฒนา (Phase 3)',
    stagingVersion: 'v0.8.4-rc',
    stagingUrlLabel: 'staging-oms.sahaitech-preview.app',
    stagingDemoType: 'stock',
    tasks: [
      {
        id: 'oms-t1',
        title: 'สรุป ER Diagram & โครงสร้างฐานข้อมูล',
        description: 'ออกแบบตารางสินค้า สต็อกรายสาขา และสิทธิ์ผู้ใช้งาน (RBAC) ครบทั้ง 3 ระดับ',
        phaseStep: 1,
        status: 'completed',
        progress: 100,
        dayIndex: 0,
        timeSlot: 0,
        timeLabel: '09:00 – 10:30',
        dateLabel: 'จันทร์ 01 ธ.ค.',
        assignees: ['กภ', 'วร'],
        deliverable: 'Database Schema v1.0',
      },
      {
        id: 'oms-t2',
        title: 'ระบบรับออเดอร์และตัดสต็อกเรียลไทม์',
        description: 'พัฒนา API ตัดสต็อกอัตโนมัติทันทีที่มีการเปิดบิล พร้อมบันทึก Audit Log ทุกสาขา',
        phaseStep: 3,
        status: 'completed',
        progress: 100,
        dayIndex: 1,
        timeSlot: 1,
        timeLabel: '11:00 – 12:30',
        dateLabel: 'อังคาร 02 ธ.ค.',
        assignees: ['กภ', 'ธน'],
        deliverable: 'Stock Sync API v0.8',
      },
      {
        id: 'oms-t3',
        title: 'เชื่อมต่อแจ้งเตือน LINE Messaging API',
        description: 'ส่งแจ้งเตือนอัตโนมัติเข้ากลุ่มแอดมินทันทีเมื่อสินค้าต่ำกว่าจุดสั่งซื้อ (Min Stock)',
        phaseStep: 3,
        status: 'in_progress',
        progress: 75,
        dayIndex: 2,
        timeSlot: 1,
        timeLabel: '11:00 – 13:00',
        dateLabel: 'พุธ 03 ธ.ค.',
        assignees: ['กภ', 'ปว'],
        deliverable: 'LINE Webhook Service',
      },
      {
        id: 'oms-t4',
        title: 'หน้า Dashboard สรุปยอดขายและส่งออก Excel',
        description: 'แสดงกราฟยอดขายรายวัน แยกตามสาขา พร้อมปุ่ม Export รายงานเป็น CSV/Excel',
        phaseStep: 3,
        status: 'review',
        progress: 90,
        dayIndex: 3,
        timeSlot: 0,
        timeLabel: '09:00 – 10:30',
        dateLabel: 'พฤหัสบดี 04 ธ.ค.',
        assignees: ['วร', 'กภ'],
        deliverable: 'Staging Dashboard v0.8.4',
      },
      {
        id: 'oms-t5',
        title: 'ทดสอบระบบสิทธิ์พนักงาน (Owner / Staff)',
        description: 'ตรวจสอบการจำกัดสิทธิ์การแก้ไขราคาและยอดสต็อกในแต่ละสาขาบน Staging',
        phaseStep: 3,
        status: 'in_progress',
        progress: 65,
        dayIndex: 4,
        timeSlot: 1,
        timeLabel: '11:00 – 12:30',
        dateLabel: 'ศุกร์ 05 ธ.ค.',
        assignees: ['ปว', 'ธน'],
        deliverable: 'RBAC Test Report',
      },
      {
        id: 'oms-t6',
        title: 'ตรวจรับ UI หน้าจอมือถือพนักงานคลัง',
        description: 'ตรวจสอบความเร็วการสแกนบาร์โค้ดและ UX บนมือถือ iOS / Android',
        phaseStep: 2,
        status: 'completed',
        progress: 100,
        dayIndex: 0,
        timeSlot: 2,
        timeLabel: '13:30 – 15:00',
        dateLabel: 'จันทร์ 01 ธ.ค.',
        assignees: ['วร'],
        deliverable: 'Mobile UI Approved',
      },
      {
        id: 'oms-t7',
        title: 'เตรียมชุดข้อมูลทดสอบ UAT ร่วมกับลูกค้า',
        description: 'เตรียมรายการสินค้าจริง 500 SKU และคู่มือการทดสอบก่อนขึ้นระบบ Production',
        phaseStep: 4,
        status: 'pending',
        progress: 15,
        dayIndex: 5,
        timeSlot: 1,
        timeLabel: '11:00 – 12:30',
        dateLabel: 'เสาร์ 06 ธ.ค.',
        assignees: ['กภ', 'วร'],
        deliverable: 'UAT Checklist',
      },
      {
        id: 'oms-t8',
        title: 'ประชุมสรุปความคืบหน้า & Demo รอบสัปดาห์',
        description: 'นำเสนอระบบเวอร์ชัน v0.8.4-rc และเก็บฟีดแบ็กเพิ่มเติมจากทีมผู้ว่าจ้าง',
        phaseStep: 3,
        status: 'review',
        progress: 85,
        dayIndex: 3,
        timeSlot: 2,
        timeLabel: '13:30 – 15:00',
        dateLabel: 'พฤหัสบดี 04 ธ.ค.',
        assignees: ['กภ', 'ธน', 'วร'],
        deliverable: 'Weekly Demo Recording',
      },
    ],
    projectBrief: {
      kickoffDate: '02 พ.ย. 2026 · เวลา 10:00 น. (Online Meeting)',
      meetingHistory: [
        {
          id: 'mtg-3',
          round: 3,
          date: '28 พ.ย. 2026 · 14:30 น.',
          channel: 'Google Meet (Demo รอบพัฒนา)',
          tag: 'เพิ่มเติมจากเดิม',
          tagType: 'change',
          title: 'ตรวจระบบตัดสต็อก v0.8.4 & ขอเพิ่มเงื่อนไขแจ้งเตือน LINE',
          attendees: 'คุณธนพล (ผู้ว่าจ้าง), คุณกิตติภพ (Lead Dev)',
          summary:
            'ลูกค้าทดสอบการเปิดบิลและตัดสต็อกข้ามสาขาผ่าน Staging แล้วพอใจความเร็ว แต่ขอปรับเงื่อนไขแจ้งเตือนให้แยกกลุ่ม LINE ของแต่ละสาขาชัดเจน',
          decisions: [
            'อนุมัติหน้า Dashboard สรุปยอดขายและการส่งออกไฟล์ Excel',
            'เพิ่มฟีเจอร์แยก LINE Group แจ้งเตือนตามสาขา (รวมอยู่ในงวดงานเดิม ไม่มีค่าใช้จ่ายเพิ่ม)',
            'นัดส่งมอบชุดข้อมูล 500 SKU เพื่อเริ่ม UAT วันที่ 10 ธ.ค. 2026',
          ],
        },
        {
          id: 'mtg-2',
          round: 2,
          date: '12 พ.ย. 2026 · 11:00 น.',
          channel: 'Google Meet (ตรวจแบบ UI/UX)',
          tag: 'อนุมัติแบบ UI',
          tagType: 'approved',
          title: 'ตรวจรับและปรับแก้หน้าจอ Prototype ครบ 18 หน้าจอ',
          attendees: 'คุณธนพล, หัวหน้าคลังสินค้า, ทีม UX/UI SahaiTech',
          summary:
            'ไล่ตรวจหน้าจอทั้งฝั่ง Desktop ผู้บริหารและจอมือถือพนักงานคลัง ขอขยายปุ่มสแกนบาร์โค้ดให้ใหญ่ขึ้นเพื่อกดง่ายเวลาถือของ',
          decisions: [
            'ปรับขนาดปุ่มสแกนบาร์โค้ดบนมือถือให้ใหญ่ขึ้นและเพิ่มเสียงเตือนเมื่อยิงสำเร็จ',
            'ยืนยันโทนสีขาว-ดำ-น้ำเงิน และอนุมัติ Figma Prototype ทั้ง 18 หน้าจอเพื่อเริ่มเขียนโค้ด',
          ],
        },
        {
          id: 'mtg-1',
          round: 1,
          date: '02 พ.ย. 2026 · 10:00 น.',
          channel: 'Online Kickoff Meeting',
          tag: 'Kickoff รอบแรก',
          tagType: 'kickoff',
          title: 'ประชุมเริ่มต้นโครงการ เก็บ Requirement & สรุปขอบเขตงาน',
          attendees: 'คุณธนพล วรโชติ, คุณกิตติภพ (Lead Full-Stack)',
          summary:
            'รับฟังปัญหาการทำงานด้วย Excel แยก 4 สาขา ตกลงโครงสร้างฐานข้อมูล สิทธิ์พนักงาน 3 ระดับ และตารางส่งมอบงาน 4 ระยะ',
          decisions: [
            'ยืนยัน Scope หลัก 5 โมดูล และเงื่อนไขแบ่งชำระ 3 งวด (40% / 30% / 30%)',
            'กำหนดวันส่งมอบระบบจริง (Go-Live) วันที่ 15 ธ.ค. 2026',
          ],
        },
      ],
      goal: 'รวมสต็อกสินค้าทั้ง 4 สาขาและออเดอร์หน้าร้านให้อยู่ในระบบเดียว ตัดสต็อกแบบเรียลไทม์ ลดปัญหาของขาด-ของเกิน และส่งแจ้งเตือนผ่าน LINE OA อัตโนมัติ',
      painPoints: [
        'เดิมใช้ Excel แยกไฟล์แต่ละสาขา ทำให้เช็กยอดคงเหลือข้ามสาขาไม่ได้ทันที',
        'พนักงานคลังต้องส่งรูปใบเบิกในแชท LINE ทำให้ตกหล่นและตรวจสอบย้อนหลังยาก',
        'ผู้บริหารต้องรอสรุปยอดขายปลายวัน ไม่มี Dashboard ดูแบบเรียลไทม์',
      ],
      inScope: [
        'ระบบจัดการสต็อกและโอนสินค้าระหว่างสาขา (Multi-Branch OMS)',
        'หน้าจอมือถือสำหรับพนักงานคลังสแกนบาร์โค้ดรับ-จ่ายสินค้า',
        'ระบบกำหนดสิทธิ์ผู้ใช้ 3 ระดับ (Owner / Manager / Staff) พร้อม Audit Log',
        'แจ้งเตือนสินค้าต่ำกว่าจุดสั่งซื้อผ่าน LINE Messaging API',
        'รายงานสรุปยอดขายและส่งออกไฟล์ CSV / Excel',
      ],
      outOfScope: [
        'ระบบบัญชีภาษีเต็มรูปแบบ (เชื่อมต่อเฉพาะไฟล์ Export ไปยังโปรแกรมบัญชีเดิม)',
        'แอปพลิเคชันสำหรับลูกค้าปลายทาง (B2C Mobile App)',
      ],
      references: [
        {
          id: 'ref-oms-vid',
          type: 'video',
          title: 'วิดีโอ Ref. Flow การตัดสต็อกและรับออเดอร์หน้าร้าน',
          note: 'อ้างอิงความเร็วการอัปเดตตัวเลขและเลย์เอาต์ Dashboard แบบเรียลไทม์',
          src: '/videos/case-stock-oms.mp4',
          poster: '/images/case-stock-oms.jpg',
          tag: 'Video Ref.',
        },
        {
          id: 'ref-oms-img1',
          type: 'image',
          title: 'ภาพ Ref. หน้า Dashboard สรุปยอดขายและสต็อก',
          note: 'ชอบโทนสีสะอาดตา ขาว-ดำ-น้ำเงิน อ่านตัวเลขชัดเจนไม่ลายตา',
          src: '/images/case-stock-oms.jpg',
          tag: 'UI Reference',
        },
        {
          id: 'ref-oms-img2',
          type: 'image',
          title: 'ภาพ Ref. สไตล์การ์ดสถานะและตารางข้อมูล',
          note: 'อ้างอิงการจัดวางตารางรายการสินค้าและการแยกสีสถานะ',
          src: '/images/hero-showcase.jpg',
          tag: 'Layout Ref.',
        },
      ],
      referenceLinks: [
        { label: 'Figma Interactive Prototype (18 หน้าจอ)', url: '#staging' },
        { label: 'ER Diagram & Database Spec v1.0', url: '#files' },
      ],
      brandDirection: {
        mood: ['คลีน มินิมอล', 'อ่านตัวเลขง่าย', 'ใช้งานไวบนมือถือคลัง'],
        font: 'IBM Plex Sans Thai + DM Mono',
        colors: [
          { name: 'Obsidian', hex: '#161616' },
          { name: 'Cobalt Blue', hex: '#2563EB' },
          { name: 'Emerald', hex: '#10B981' },
          { name: 'Surface', hex: '#F5F5F5' },
        ],
      },
      payments: [
        { step: 'งวดที่ 1 (40%)', title: 'มัดจำเริ่มโครงการ & สรุป Scope', date: '02 พ.ย. 2026', status: 'paid' },
        { step: 'งวดที่ 2 (30%)', title: 'อนุมัติ UI/UX Prototype & Core API', date: '21 พ.ย. 2026', status: 'paid' },
        { step: 'งวดที่ 3 (30%)', title: 'ตรวจรับ UAT & ส่งมอบ Source Code 100%', date: '15 ธ.ค. 2026', status: 'upcoming' },
      ],
      accessChecklist: [
        { item: 'โลโก้บริษัทและคู่มือสีแบรนด์ (SVG / PNG)', status: 'done' },
        { item: 'ไฟล์รายการสินค้าตั้งต้น 500 SKU (.xlsx)', status: 'done' },
        { item: 'LINE Official Account Channel Token', status: 'waiting' },
        { item: 'ชื่อโดเมนหลักสำหรับขึ้นระบบ Production', status: 'waiting' },
      ],
    },
    phases: [
      {
        step: 1,
        name: 'เก็บ Requirement & วางโครงสร้าง',
        progress: 100,
        status: 'completed',
        note: 'อนุมัติ ER Diagram และ Scope เสร็จสิ้น',
        details: [
          {
            id: 'p1-d1',
            type: 'requirement',
            title: 'Requirement รอบแรก — ระบบสต็อก 4 สาขา & สิทธิ์พนักงาน 3 ระดับ',
            description: 'สรุปความต้องการหลัก: ตัดสต็อกเรียลไทม์ โอนสินค้าระหว่างสาขา และแยกสิทธิ์ Owner / Manager / Staff',
            date: '02 พ.ย. 2026',
            done: true,
          },
          {
            id: 'p1-d2',
            type: 'revision',
            title: 'ลูกค้าขอปรับแก้ — เพิ่มฟิลด์รหัส SKU ย่อยและหน่วยนับแพ็ก/ชิ้น',
            description: 'ปรับ ER Diagram ให้รองรับการแปลงหน่วยนับอัตโนมัติเวลาเบิกสินค้าระหว่างคลังใหญ่กับหน้าร้าน',
            date: '05 พ.ย. 2026',
            done: true,
          },
        ],
      },
      {
        step: 2,
        name: 'ออกแบบ UI/UX Prototype',
        progress: 100,
        status: 'completed',
        note: 'ยืนยันหน้าจอครบ 18 หน้าจอ',
        details: [
          {
            id: 'p2-d1',
            type: 'deliverable',
            title: 'ส่งมอบ Figma Interactive Prototype ครบ 18 หน้าจอ',
            description: 'ครอบคลุมทั้งหน้า Desktop Backoffice และหน้าจอมือถือพนักงานคลังสินค้า',
            date: '10 พ.ย. 2026',
            done: true,
          },
          {
            id: 'p2-d2',
            type: 'revision',
            title: 'ลูกค้าขอปรับแก้ — ขยายปุ่มสแกนบาร์โค้ดบนมือถือให้ใหญ่ขึ้น',
            description: 'ปรับขนาดปุ่มสแกนและเพิ่มเสียงเตือนเมื่อยิงบาร์โค้ดสำเร็จตามฟีดแบ็กหัวหน้าคลัง',
            date: '12 พ.ย. 2026',
            done: true,
          },
        ],
      },
      {
        step: 3,
        name: 'พัฒนาระบบ & เชื่อมต่อ API',
        progress: 75,
        status: 'in_progress',
        note: 'กำลังทดสอบแจ้งเตือน LINE Messaging API',
        details: [
          {
            id: 'p3-d1',
            type: 'deliverable',
            title: 'ระบบรับออเดอร์ ตัดสต็อกอัตโนมัติ และ Export Excel',
            description: 'อัปขึ้น Staging v0.8.4-rc ให้ลูกค้าทดลองใช้งานจริงแล้ว',
            date: '25 พ.ย. 2026',
            done: true,
          },
          {
            id: 'p3-d2',
            type: 'revision',
            title: 'ลูกค้าขอปรับแก้ — แยกกลุ่มแจ้งเตือน LINE OA ตามแต่ละสาขา',
            description: 'กำลังปรับ Webhook ให้ส่งแจ้งเตือนสินค้าใกล้หมดเข้ากลุ่ม LINE เฉพาะสาขานั้นๆ',
            date: '28 พ.ย. 2026',
            done: false,
          },
        ],
      },
      {
        step: 4,
        name: 'ทดสอบ UAT & ส่งมอบระบบจริง',
        progress: 0,
        status: 'pending',
        note: 'กำหนดเริ่มตรวจรับ 10 ธ.ค. 2026',
        details: [
          {
            id: 'p4-d1',
            type: 'note',
            title: 'แผนการตรวจรับ UAT & อบรมทีมพนักงาน',
            description: 'เตรียมชุดข้อมูล 500 SKU และคู่มือใช้งาน PDF สำหรับวันตรวจรับ',
            date: 'กำหนด 10 ธ.ค. 2026',
            done: false,
          },
        ],
      },
    ],
    initialTimeline: [
      {
        id: 'upd-3',
        weekLabel: 'สัปดาห์ที่ 3 • 28 พ.ย. 2026',
        author: 'ทีมวิศวกร SahaiTech',
        authorRole: 'team',
        title: 'อัปเดตเวอร์ชัน v0.8.4 — ระบบตัดสต็อกอัตโนมัติและสรุปยอดขายรายวัน',
        description:
          'พัฒนาโมดูลตัดสต็อกตามสาขาและหน้า Dashboard สรุปยอดขายเรียบร้อยแล้ว สามารถกดปุ่ม "เปิดระบบทดสอบ" ด้านบนเพื่อตรวจสอบการสร้างออเดอร์ได้ทันทีครับ สัปดาห์หน้าจะเริ่มเชื่อมแจ้งเตือน LINE OA',
        deliverables: ['ระบบรับออเดอร์และตัดสต็อกเรียลไทม์', 'รายงานส่งออก CSV/Excel', 'แจ้งเตือนสินค้าต่ำกว่าจุดสั่งซื้อ'],
        attachment: null,
      },
      {
        id: 'upd-2',
        weekLabel: 'สัปดาห์ที่ 2 • 21 พ.ย. 2026',
        author: 'ทีมวิศวกร SahaiTech',
        authorRole: 'team',
        title: 'วางระบบฐานข้อมูลและระบบกำหนดสิทธิ์พนักงาน (RBAC)',
        description:
          'ติดตั้งฐานข้อมูล PostgreSQL พร้อมแยกสิทธิ์ผู้ใช้งาน 3 ระดับ (Owner, Manager, Staff) และบันทึก Audit Log ทุกครั้งที่มีการปรับยอดสินค้า',
        deliverables: ['Login & Session Security', 'Role Permission Matrix', 'Audit Log Viewer'],
        attachment: null,
      },
      {
        id: 'upd-1',
        weekLabel: 'สัปดาห์ที่ 1 • 12 พ.ย. 2026',
        author: 'ทีมออกแบบ UX/UI SahaiTech',
        authorRole: 'team',
        title: 'ส่งมอบและอนุมัติ UI/UX Prototype ครบทั้งระบบ',
        description:
          'ลูกค้าตรวจสอบและอนุมัติหน้าจอการทำงานทั้งหมด ทั้งเวอร์ชัน Desktop Backoffice และหน้าจอมือถือสำหรับพนักงานคลังสินค้า',
        deliverables: ['Figma Interactive Prototype', 'Database Schema v1.0'],
        attachment: null,
      },
    ],
  },
  'SHT-2027': {
    projectId: 'SHT-2027',
    pin: '5678',
    projectName: 'ระบบจองคิวและเวชระเบียนคลินิกผ่าน LINE LIFF',
    clientName: 'เดนทัล พลัส คลินิก ทันตกรรม',
    contactPerson: 'ทพญ. ณัฐณิชา เกียรติสกุล',
    leadEngineer: 'คุณปวริศ (Senior Engineer)',
    startDate: '01 ต.ค. 2026',
    targetLaunchDate: '20 พ.ย. 2026',
    dateRangeFull: '01 ตุลาคม 2026 – 20 พฤศจิกายน 2026',
    activeWeekDays: [
      { short: 'จันทร์', date: '16 พ.ย.' },
      { short: 'อังคาร', date: '17 พ.ย.' },
      { short: 'พุธ', date: '18 พ.ย.' },
      { short: 'พฤหัสบดี', date: '19 พ.ย.' },
      { short: 'ศุกร์', date: '20 พ.ย.', isToday: true },
      { short: 'เสาร์', date: '21 พ.ย.' },
      { short: 'อาทิตย์', date: '22 พ.ย.' },
    ],
    overallProgress: 100,
    statusLabel: 'ส่งมอบแล้ว (รับประกัน 90 วัน)',
    stagingVersion: 'v1.0.0-prod',
    stagingUrlLabel: 'clinic-queue.sahaitech-preview.app',
    stagingDemoType: 'clinic',
    tasks: [
      {
        id: 'cln-t1',
        title: 'ออกแบบ Flow จองคิวผ่าน LINE LIFF',
        description: 'ออกแบบหน้าจอจองคิวและเลือกทันตแพทย์สำหรับคนไข้บน LINE OA',
        phaseStep: 2,
        status: 'completed',
        progress: 100,
        dayIndex: 0,
        timeSlot: 0,
        timeLabel: '09:00 – 10:30',
        dateLabel: 'จันทร์ 16 พ.ย.',
        assignees: ['ปว', 'วร'],
        deliverable: 'LIFF UI Prototype',
      },
      {
        id: 'cln-t2',
        title: 'เชื่อมต่อระบบเวชระเบียนและประวัติการรักษา',
        description: 'พัฒนาโมดูลบันทึกประวัติการรักษาและแจ้งเตือนนัดหมายอัตโนมัติล่วงหน้า 24 ชม.',
        phaseStep: 3,
        status: 'completed',
        progress: 100,
        dayIndex: 2,
        timeSlot: 1,
        timeLabel: '11:00 – 13:00',
        dateLabel: 'พุธ 18 พ.ย.',
        assignees: ['ปว'],
        deliverable: 'EMR Core Module',
      },
      {
        id: 'cln-t3',
        title: 'ขึ้นระบบ Production & อบรมทีมเคาน์เตอร์',
        description: 'ย้ายระบบขึ้นเซิร์ฟเวอร์จริง ส่งมอบ Source Code 100% และเริ่มรับประกัน 90 วัน',
        phaseStep: 4,
        status: 'completed',
        progress: 100,
        dayIndex: 4,
        timeSlot: 1,
        timeLabel: '11:00 – 12:30',
        dateLabel: 'ศุกร์ 20 พ.ย.',
        assignees: ['ปว', 'กภ'],
        deliverable: 'Source Code + คู่มือ PDF',
      },
    ],
    projectBrief: {
      kickoffDate: '01 ต.ค. 2026 · เวลา 14:00 น. (Online Meeting)',
      meetingHistory: [
        {
          id: 'mtg-c2',
          round: 2,
          date: '28 ต.ค. 2026 · 15:00 น.',
          channel: 'Google Meet (ตรวจรับ UI & LIFF)',
          tag: 'อนุมัติแบบ UI',
          tagType: 'approved',
          title: 'ยืนยัน Flow จองคิว 3 ขั้นตอนผ่าน LINE LIFF',
          attendees: 'ทพญ. ณัฐณิชา, หัวหน้าเคาน์เตอร์, คุณปวริศ',
          summary:
            'ทดสอบการกดจองคิวผ่านมือถือจริงและปรับข้อความแจ้งเตือนนัดหมายให้อ่านสุภาพและกระชับขึ้น',
          decisions: [
            'อนุมัติหน้าจอครบ 14 หน้าจอ และข้อความ Flex Message แจ้งเตือนก่อนนัด 24 ชม.',
          ],
        },
        {
          id: 'mtg-c1',
          round: 1,
          date: '01 ต.ค. 2026 · 14:00 น.',
          channel: 'Online Kickoff Meeting',
          tag: 'Kickoff รอบแรก',
          tagType: 'kickoff',
          title: 'ประชุมสรุปความต้องการระบบจองคิวและเวชระเบียนคลินิก',
          attendees: 'ทพญ. ณัฐณิชา เกียรติสกุล, คุณปวริศ (Senior Engineer)',
          summary:
            'สรุปขั้นตอนการรับคิวเดิมของเคาน์เตอร์พยาบาล รายการหัตถการ และตารางออกตรวจทันตแพทย์',
          decisions: [
            'ยืนยันขอบเขตการเชื่อม LINE OA + เวชระเบียนเบื้องต้น และกำหนดส่งมอบ 20 พ.ย. 2026',
          ],
        },
      ],
      goal: 'ให้คนไข้จองคิวทำฟันผ่าน LINE OA ได้เองตลอด 24 ชม. พร้อมแจ้งเตือนก่อนถึงนัดอัตโนมัติ และเชื่อมตารางแพทย์หน้าเคาน์เตอร์',
      painPoints: [
        'แอดมินตอบแชทจองคิวซ้ำๆ วันละหลายสิบเคสและเกิดคิวชนกัน',
        'คนไข้ลืมนัดบ่อยเพราะไม่มีระบบแจ้งเตือนล่วงหน้าอัตโนมัติ',
      ],
      inScope: [
        'หน้าจองคิวผ่าน LINE LIFF เลือกบริการ วัน-เวลา และทันตแพทย์ได้',
        'ระบบหลังบ้านเคาน์เตอร์จัดการคิวและเวชระเบียนเบื้องต้น',
        'แจ้งเตือนยืนยันนัดและเตือนล่วงหน้า 24 ชม. ผ่าน LINE OA',
      ],
      outOfScope: [
        'ระบบเบิกจ่ายประกันสังคมและเชื่อมต่อเครื่อง X-Ray',
      ],
      references: [
        {
          id: 'ref-cln-vid',
          type: 'video',
          title: 'วิดีโอ Ref. ระบบจองคิวคลินิกผ่าน LINE LIFF',
          note: 'อ้างอิงขั้นตอนการกดเลือกวัน-เวลาของคนไข้ใน 3 ขั้นตอน',
          src: '/videos/case-clinic-queue.mp4',
          poster: '/images/case-clinic-queue.jpg',
          tag: 'Video Ref.',
        },
        {
          id: 'ref-cln-img1',
          type: 'image',
          title: 'ภาพ Ref. หน้าจอตารางนัดหมายเคาน์เตอร์พยาบาล',
          note: 'เน้นความสะอาดตา สบายตา และมองเห็นคิวว่างชัดเจน',
          src: '/images/case-clinic-queue.jpg',
          tag: 'UI Reference',
        },
      ],
      referenceLinks: [
        { label: 'Figma UI Prototype (14 หน้าจอ)', url: '#staging' },
        { label: 'คู่มือผู้ดูแลระบบ & เอกสารรับประกัน 90 วัน', url: '#files' },
      ],
      brandDirection: {
        mood: ['สะอาด น่าเชื่อถือ', 'กดง่ายสำหรับทุกวัย', 'โทนคลินิกทันสมัย'],
        font: 'IBM Plex Sans Thai',
        colors: [
          { name: 'Charcoal', hex: '#161616' },
          { name: 'Medical Blue', hex: '#2563EB' },
          { name: 'Mint', hex: '#10B981' },
          { name: 'Clean White', hex: '#FFFFFF' },
        ],
      },
      payments: [
        { step: 'งวดที่ 1 (40%)', title: 'มัดจำเริ่มโครงการ & สรุป Scope', date: '01 ต.ค. 2026', status: 'paid' },
        { step: 'งวดที่ 2 (30%)', title: 'อนุมัติ UI/UX & เชื่อมต่อ LINE LIFF', date: '28 ต.ค. 2026', status: 'paid' },
        { step: 'งวดที่ 3 (30%)', title: 'ส่งมอบ Production & Source Code 100%', date: '20 พ.ย. 2026', status: 'paid' },
      ],
      accessChecklist: [
        { item: 'โลโก้และภาพคลินิก', status: 'done' },
        { item: 'LINE OA & LIFF App ID', status: 'done' },
        { item: 'รายชื่อทันตแพทย์และตารางออกตรวจ', status: 'done' },
        { item: 'โดเมนและ SSL Production', status: 'done' },
      ],
    },
    phases: [
      { step: 1, name: 'เก็บ Requirement & วางโครงสร้าง', progress: 100, status: 'completed', note: 'อนุมัติขอบเขตเรียบร้อย' },
      { step: 2, name: 'ออกแบบ UI/UX Prototype', progress: 100, status: 'completed', note: 'อนุมัติหน้าจอครบ 14 หน้าจอ' },
      { step: 3, name: 'พัฒนาระบบ & เชื่อมต่อ API', progress: 100, status: 'completed', note: 'เชื่อมต่อ LINE LIFF สำเร็จ' },
      { step: 4, name: 'ทดสอบ UAT & ส่งมอบระบบจริง', progress: 100, status: 'completed', note: 'ส่งมอบ Source Code & อบรมแล้ว' },
    ],
    initialTimeline: [
      {
        id: 'upd-c1',
        weekLabel: 'ส่งมอบระบบ • 20 พ.ย. 2026',
        author: 'ทีมวิศวกร SahaiTech',
        authorRole: 'team',
        title: 'ขึ้นระบบ Production พร้อมส่งมอบ Source Code และคู่มือใช้งาน',
        description:
          'ดำเนินการย้ายระบบขึ้นเซิร์ฟเวอร์จริง อบรมทีมเคาน์เตอร์พยาบาลเรียบร้อย และเริ่มนับระยะรับประกันแก้ไขบั๊กฟรี 90 วัน (ถึง 18 ก.พ. 2027)',
        deliverables: ['Source Code Repository', 'คู่มือผู้ดูแลระบบ PDF', 'เอกสารรับประกัน 90 วัน'],
        attachment: null,
      },
    ],
  },
};

export const WORK_PROCESS_STEPS = [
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
];

export const ESTIMATOR_SYSTEM_TYPES = [
  {
    id: 'landing-web',
    label: 'เว็บไซต์ธุรกิจ / Landing Page',
    shortLabel: 'เว็บไซต์ธุรกิจ',
    formValue: 'เว็บไซต์ธุรกิจ / Landing Page',
    minPrice: 15000,
    maxPrice: 30000,
    minWeeks: 2,
    maxWeeks: 3,
  },
  {
    id: 'web-application',
    label: 'ระบบหลังบ้าน / Web Application',
    shortLabel: 'ระบบหลังบ้าน',
    formValue: 'ระบบจัดการหลังบ้าน / Web Application',
    minPrice: 35000,
    maxPrice: 65000,
    minWeeks: 4,
    maxWeeks: 7,
  },
  {
    id: 'mobile-hardware',
    label: 'แอปมือถือ / ตู้ Kiosk & ฮาร์ดแวร์',
    shortLabel: 'แอปมือถือ / Kiosk',
    formValue: 'แอปพลิเคชันมือถือ & ระบบเชื่อมต่อฮาร์ดแวร์',
    minPrice: 50000,
    maxPrice: 110000,
    minWeeks: 6,
    maxWeeks: 11,
  },
];

export const ESTIMATOR_ADDONS = [
  {
    id: 'line-oa',
    label: 'เชื่อมต่อแจ้งเตือน LINE OA / LIFF',
    minPrice: 8000,
    maxPrice: 15000,
    weeks: 1,
  },
  {
    id: 'payment-billing',
    label: 'ชำระเงินออนไลน์ / ออกบิล-ใบกำกับภาษี',
    minPrice: 10000,
    maxPrice: 20000,
    weeks: 1,
  },
  {
    id: 'dashboard-export',
    label: 'Dashboard รายงาน & ส่งออก Excel/PDF',
    minPrice: 6000,
    maxPrice: 12000,
    weeks: 0.5,
  },
  {
    id: 'rbac-log',
    label: 'แบ่งสิทธิ์พนักงานหลายระดับ & Audit Log',
    minPrice: 5000,
    maxPrice: 10000,
    weeks: 0.5,
  },
  {
    id: 'hardware-bridge',
    label: 'เชื่อมต่ออุปกรณ์หน้างาน (NFC / บาร์โค้ด / เครื่องพิมพ์)',
    minPrice: 15000,
    maxPrice: 30000,
    weeks: 2,
  },
];

export const BUDGET_OPTIONS = [
  '15,000 – 35,000 บาท',
  '35,000 – 50,000 บาท',
  '50,000 – 150,000 บาท',
  'มากกว่า 150,000 บาท',
  'ยังไม่แน่ใจ ต้องการให้ทีมช่วยประเมิน',
];

export const CHAT_QUICK_TOPICS = [
  'สอบถามราคาทำเว็บไซต์',
  'ทำระบบหลังบ้าน / สต็อก',
  'พัฒนาแอปมือถือ / Kiosk',
  'ระยะเวลาพัฒนา & การแบ่งชำระ',
];

export const FAQ_ITEMS = [
  {
    question: 'การชำระเงินแบ่งจ่ายอย่างไร และออกเอกสารในนามบริษัทได้ไหม?',
    answer:
      'แบ่งชำระเป็น 3 งวดตามความคืบหน้าจริง (40% เริ่มวางโครงสร้างและออกแบบ / 30% เมื่อพัฒนาระบบหลักพร้อมทดสอบบน Staging / 30% เมื่อส่งมอบและติดตั้งระบบจริง) สามารถออกใบเสนอราคา ใบแจ้งหนี้ และใบเสร็จรับเงินในนามนิติบุคคลได้ครบถ้วนครับ',
  },
  {
    question: 'เมื่อพัฒนาเสร็จแล้ว ลูกค้าจะได้ Source Code เป็นของตัวเองเลยไหม?',
    answer:
      'ได้ 100% ครับ เราส่งมอบ Source Code ทั้งหมดผ่าน Git Repository พร้อมเอกสารโครงสร้างฐานข้อมูลและคู่มือติดตั้ง ไม่มีค่าเช่าซอฟต์แวร์ผูกมัดรายเดือน ลูกค้าสามารถให้ทีมภายในหรือนักพัฒนาในอนาคตต่อยอดได้ทันที',
  },
  {
    question: 'ไม่มีความรู้ด้านเทคนิคเลย มีแค่ปัญหาหน้างานหรือไฟล์ Excel เริ่มคุยได้ไหม?',
    answer:
      'เริ่มได้เลยครับ ลูกค้าส่วนใหญ่ของเราเป็นเจ้าของธุรกิจที่ส่งไฟล์ Excel เดิมหรือเล่าปัญหาหน้างานให้ฟัง ทีมวิศวกรจะช่วยแกะขั้นตอนการทำงาน แปลงเป็นหน้าจอ UI/UX Prototype ให้คลิกดูและอนุมัติก่อนเริ่มเขียนโค้ดจริง',
  },
  {
    question: 'ต้องเตรียมเซิร์ฟเวอร์หรือโดเมนเองไหม มีค่าใช้จ่ายรายเดือนแอบแฝงหรือเปล่า?',
    answer:
      'ทีมงานช่วยแนะนำและติดตั้ง Cloud Server / Domain ในชื่อบัญชีของลูกค้าโดยตรง เพื่อให้ลูกค้าควบคุมสิทธิ์และค่าใช้จ่ายตามจริงได้เอง (เริ่มต้นไม่กี่ร้อยบาทต่อเดือนตามขนาดการใช้งาน) SahaiTech ไม่มีการบวกค่ารายเดือนแอบแฝงครับ',
  },
  {
    question: 'ระหว่างพัฒนาตรวจสอบงานได้อย่างไร และหลังส่งมอบดูแลต่อนานแค่ไหน?',
    answer:
      'ลูกค้าทุกคนจะได้รับลิงก์ห้องติดตามงานส่วนตัว (/track) พร้อมรหัส PIN 4 หลัก เพื่อตรวจสอบความคืบหน้าและทดสอบระบบบน Staging Link ได้ทุกสัปดาห์ หลังส่งมอบระบบจริงเรารับประกันแก้ไขบั๊กฟรี 90 วัน และมีทีมซัพพอร์ตให้คำปรึกษาต่อเนื่องครับ',
  },
];

export const PRIVACY_POLICY_SECTIONS = [
  {
    heading: '1. ข้อมูลที่เราเก็บรวบรวม',
    body: 'SahaiTech เก็บรวบรวมข้อมูลที่ท่านกรอกผ่านแบบฟอร์มขอใบเสนอราคาและหน้าต่างแชทบนเว็บไซต์ ได้แก่ ชื่อ-นามสกุล เบอร์โทรศัพท์ LINE ID ประเภทระบบ งบประมาณ และรายละเอียดโปรเจกต์ เพื่อใช้ในการติดต่อกลับ ให้คำปรึกษา และจัดทำใบเสนอราคาเท่านั้น',
  },
  {
    heading: '2. การรักษาความลับทางธุรกิจ (NDA & Confidentiality)',
    body: 'ข้อมูลไอเดียธุรกิจ โครงสร้างการทำงาน เอกสารบรีฟ และไฟล์ที่ท่านแนบเข้ามาจะถูกเก็บรักษาเป็นความลับสูงสุด ไม่นำไปเปิดเผย ขาย หรือส่งต่อให้บุคคลภายนอกโดยไม่ได้รับความยินยอมเป็นลายลักษณ์อักษรจากท่าน',
  },
  {
    heading: '3. การใช้คุกกี้และเครื่องมือวัดผลโฆษณา',
    body: 'เว็บไซต์อาจมีการใช้งานคุกกี้ (Cookies) และพิกเซลวัดผล (เช่น Google Analytics, Google Ads, Meta Pixel) เพื่อวิเคราะห์สถิติการเข้าชม ปรับปรุงประสิทธิภาพเว็บไซต์ และวัดผลการโฆษณาให้ตรงกลุ่มเป้าหมาย โดยไม่ระบุตัวตนของท่านต่อบุคคลที่สาม',
  },
  {
    heading: '4. สิทธิของเจ้าของข้อมูลส่วนบุคคล (PDPA)',
    body: 'ท่านสามารถขอเข้าถึง แก้ไข หรือขอให้ลบข้อมูลการติดต่อของท่านออกจากระบบได้ตลอดเวลา โดยแจ้งผ่านอีเมล contact@sahaitech.com หรือ LINE Official Account: @sahaitech',
  },
];
