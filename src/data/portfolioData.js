/**
 * ศูนย์รวมข้อมูลเว็บไซต์ SahaiTech
 * แก้ไขราคา ผลงาน ช่องทางติดต่อ หรือข้อมูล Client Portal ได้จากไฟล์นี้ไฟล์เดียว
 */

export const BRAND_CONFIG = {
  name: 'SahaiTech',
  tagline: 'Custom Software & Automation Studio',
  domain: 'sahaitech.co.th',
  email: 'contact@sahaitech.co.th',
  phone: '02-096-4418',
  mobile: '089-412-8890',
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
    'ออกแบบและพัฒนาครบวงจร ตั้งแต่วางโครงสร้างฐานข้อมูล UI/UX จนถึงขึ้นระบบจริงและดูแลหลังการขาย เพื่อให้ทีมทำงานเร็วขึ้น ลดงานเอกสาร และขยายธุรกิจได้โดยไม่ต้องเพิ่มคน',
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
    category: 'ค้าส่ง & อีคอมเมิร์ซ (Wholesale / E-Commerce)',
    title: 'ระบบจัดการคลังสินค้าและตัดสต็อกอัตโนมัติเชื่อม LINE OA',
    deliveryTime: 'พัฒนา 5 สัปดาห์',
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
    image: '/images/case-stock-oms.jpg',
    imageAlt: 'หน้าจอระบบจัดการคลังสินค้าและตัดสต็อกอัตโนมัติพร้อมเครื่องสแกนบาร์โค้ด',
    recommendedPackage: 'ระบบจัดการหลังบ้าน / Web Application',
    recommendedBudget: '35,000 – 50,000 บาท',
    demoType: 'stock',
  },
  {
    id: 'kiosk-nfc',
    code: 'CASE 02',
    category: 'ร้านอาหาร & ศูนย์อาหารองค์กร (F&B / Hardware)',
    title: 'แอป Kiosk สั่งซื้อสินค้าและชำระเงินด้วยบัตรพนักงาน NFC',
    deliveryTime: 'พัฒนา 7 สัปดาห์',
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
    image: '/images/case-kiosk-nfc.jpg',
    imageAlt: 'ตู้ Kiosk หน้าจอสัมผัสสั่งซื้อเครื่องดื่มพร้อมการแตะบัตรพนักงาน NFC ชำระเงิน',
    recommendedPackage: 'แอปพลิเคชันมือถือ & ระบบเชื่อมต่อฮาร์ดแวร์',
    recommendedBudget: '50,000 – 150,000 บาท',
    demoType: 'kiosk',
  },
  {
    id: 'clinic-queue',
    code: 'CASE 03',
    category: 'คลินิกทันตกรรม & ความงาม (Healthcare SME)',
    title: 'ระบบจองคิวนัดหมายแพทย์และจัดการประวัติผู้รับบริการ',
    deliveryTime: 'พัฒนา 6 สัปดาห์',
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
    image: '/images/case-clinic-queue.jpg',
    imageAlt: 'หน้าจอระบบจองคิวและตารางนัดหมายแพทย์บนแท็บเล็ตคู่กับหน้าจอยืนยันคิวบนมือถือ',
    recommendedPackage: 'ระบบจัดการหลังบ้าน / Web Application',
    recommendedBudget: '35,000 – 50,000 บาท',
    demoType: 'clinic',
  },
  {
    id: 'classroom-engine',
    code: 'CASE 04',
    category: 'สถาบันฝึกอบรม & การศึกษา (EdTech / Corporate Training)',
    title: 'แพลตฟอร์มจัดการห้องเรียน สุ่มผู้เรียน และแบ่งกลุ่มเรียลไทม์',
    deliveryTime: 'พัฒนา 4 สัปดาห์',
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
    image: '/images/case-classroom-engine.jpg',
    imageAlt: 'แพลตฟอร์มจัดการห้องเรียนและแบ่งกลุ่ม Workshop แบบเรียลไทม์บนหน้าจอแล็ปท็อป',
    recommendedPackage: 'ระบบจัดการหลังบ้าน / Web Application',
    recommendedBudget: '35,000 – 50,000 บาท',
    demoType: 'classroom',
  },
];

export const CLIENT_PORTAL_SHOWCASE_MEDIA = {
  image: '/images/client-portal-preview.jpg',
  imageAlt: 'ตัวอย่างหน้าจอระบบติดตามงานลูกค้า SahaiTech Client Portal แสดงความคืบหน้า 75% และไทม์ไลน์ 4 เฟส',
};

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
    overallProgress: 75,
    statusLabel: 'กำลังพัฒนา (Phase 3)',
    stagingVersion: 'v0.8.4-rc',
    stagingUrlLabel: 'staging-oms.sahaitech-preview.app',
    stagingDemoType: 'stock',
    phases: [
      {
        step: 1,
        name: 'เก็บ Requirement & วางโครงสร้าง',
        progress: 100,
        status: 'completed',
        note: 'อนุมัติ ER Diagram และ Scope เสร็จสิ้น',
      },
      {
        step: 2,
        name: 'ออกแบบ UI/UX Prototype',
        progress: 100,
        status: 'completed',
        note: 'ยืนยันหน้าจอครบ 18 หน้าจอ',
      },
      {
        step: 3,
        name: 'พัฒนาระบบ & เชื่อมต่อ API',
        progress: 75,
        status: 'in_progress',
        note: 'กำลังทดสอบแจ้งเตือน LINE Messaging API',
      },
      {
        step: 4,
        name: 'ทดสอบ UAT & ส่งมอบระบบจริง',
        progress: 0,
        status: 'pending',
        note: 'กำหนดเริ่มตรวจรับ 10 ธ.ค. 2026',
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
    overallProgress: 100,
    statusLabel: 'ส่งมอบแล้ว (รับประกัน 90 วัน)',
    stagingVersion: 'v1.0.0-prod',
    stagingUrlLabel: 'clinic-queue.sahaitech-preview.app',
    stagingDemoType: 'clinic',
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
    title: 'คุยบรีฟ & ประเมินราคา',
    description:
      'วิเคราะห์ปัญหาและขั้นตอนการทำงานจริงของธุรกิจ สรุปรายการฟีเจอร์ (Scope of Work) ระยะเวลา และใบเสนอราคาที่โปร่งใสก่อนเริ่มงาน',
    deliverable: 'เอกสาร Scope of Work + ใบเสนอราคา',
  },
  {
    step: '02',
    title: 'ออกแบบ UI/UX',
    description:
      'ออกแบบหน้าจอและ Flow การใช้งานจริงให้ลูกค้าทดลองคลิกและปรับแก้จนลงตัวก่อนเริ่มเขียนโค้ด ลดความคลาดเคลื่อนระหว่างพัฒนา',
    deliverable: 'Interactive UI Prototype + โครงสร้างฐานข้อมูล',
  },
  {
    step: '03',
    title: 'พัฒนาและอัปเดตทุกสัปดาห์',
    description:
      'แบ่งพัฒนาเป็นรอบชัดเจน ส่งลิงก์ทดสอบระบบ (Staging Link) และอัปเดตความคืบหน้าผ่าน Client Portal ทุกสัปดาห์ ตรวจสอบได้ตลอด',
    deliverable: 'Staging Link รายสัปดาห์ + รายงานความคืบหน้า',
  },
  {
    step: '04',
    title: 'ส่งมอบและสอนใช้งาน',
    description:
      'ติดตั้งขึ้นเซิร์ฟเวอร์จริง จัดทำคู่มือ อบรมทีมงานให้ใช้งานเป็นทุกคน ส่งมอบ Source Code 100% พร้อมรับประกันแก้บั๊กฟรี 90 วัน',
    deliverable: 'Source Code 100% + คู่มือ & ประกัน 90 วัน',
  },
];

export const FAIR_TERMS = [
  {
    title: 'แบ่งชำระเป็นงวดตามผลงานจริง',
    description: 'แบ่งจ่าย 3 งวด (40% / 30% / 30%) อิงตามความคืบหน้าแต่ละเฟส มั่นใจทั้งสองฝ่าย',
  },
  {
    title: 'กรรมสิทธิ์ Source Code 100%',
    description: 'ส่งมอบโค้ดและโครงสร้างฐานข้อมูลทั้งหมดหลังจบงาน ไม่ผูกมัดรายเดือน สามารถต่อยอดเองได้',
  },
  {
    title: 'รับประกันแก้ไขบั๊กฟรี 90 วัน',
    description: 'หากพบข้อผิดพลาดจากการพัฒนาหลังขึ้นระบบจริง ทีมงานเข้าแก้ไขให้ฟรีโดยไม่มีค่าใช้จ่ายแอบแฝง',
  },
];

export const TECH_STACK = [
  {
    name: 'React',
    role: 'Web Frontend',
    benefit: 'หน้าจอตอบสนองเร็ว ดูแลและขยายฟีเจอร์ง่าย',
  },
  {
    name: 'Next.js',
    role: 'SSR & SEO Web',
    benefit: 'โหลดไว รองรับการทำ SEO และยิงโฆษณา',
  },
  {
    name: 'Node.js',
    role: 'Backend & API',
    benefit: 'เชื่อมต่อ LINE OA, Payment และระบบภายนอกเสถียร',
  },
  {
    name: 'Supabase',
    role: 'PostgreSQL & Auth',
    benefit: 'ฐานข้อมูลมาตรฐานสากล ปลอดภัยและเรียลไทม์',
  },
  {
    name: 'Flutter',
    role: 'iOS & Android',
    benefit: 'พัฒนาครั้งเดียวได้ทั้งสองระบบ ประหยัดงบลงทุน',
  },
  {
    name: 'Docker',
    role: 'Cloud Deployment',
    benefit: 'ติดตั้งขึ้นเซิร์ฟเวอร์ได้อย่างมีมาตรฐาน ย้ายคลาวด์ได้ง่าย',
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
    body: 'ท่านสามารถขอเข้าถึง แก้ไข หรือขอให้ลบข้อมูลการติดต่อของท่านออกจากระบบได้ตลอดเวลา โดยแจ้งผ่านอีเมล contact@sahaitech.co.th หรือ LINE Official Account: @sahaitech',
  },
];
