import React, { useState, useEffect } from 'react';
import {
  X,
  Plus,
  Minus,
  RotateCcw,
  Bell,
  CheckCircle2,
  AlertTriangle,
  CreditCard,
  Receipt,
  Calendar,
  UserCheck,
  Shuffle,
  Users,
  ArrowRight,
  Monitor,
} from 'lucide-react';

/* ============================================================================
 * 1. STOCK & ORDER AUTOMATION SYSTEM PREVIEW
 * ============================================================================ */
const INITIAL_STOCK = [
  { sku: 'SKU-101', name: 'ชุดดริปกาแฟเซรามิก V60', price: 1290, stock: 7, minThreshold: 5 },
  { sku: 'SKU-204', name: 'เมล็ดกาแฟคั่วกลาง ดอยช้าง 500g', price: 480, stock: 14, minThreshold: 6 },
  { sku: 'SKU-309', name: 'เครื่องชั่งดิจิทัลจับเวลา', price: 890, stock: 4, minThreshold: 5 },
];

function StockOrderDemo() {
  const [items, setItems] = useState(INITIAL_STOCK);
  const [revenue, setRevenue] = useState(14820);
  const [orderCount, setOrderCount] = useState(11);
  const [logs, setLogs] = useState([
    {
      id: 'init-1',
      time: '12:40:12',
      type: 'info',
      message: 'เชื่อมต่อฐานข้อมูลคลังสินค้าและระบบแจ้งเตือน LINE Messaging API พร้อมใช้งาน',
    },
  ]);

  const nowTime = () =>
    new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  const handleCreateOrder = (sku) => {
    const target = items.find((i) => i.sku === sku);
    if (!target || target.stock <= 0) return;

    const nextStock = target.stock - 1;
    setItems((prev) =>
      prev.map((item) => (item.sku === sku ? { ...item, stock: nextStock } : item))
    );
    setRevenue((r) => r + target.price);
    setOrderCount((c) => c + 1);

    const newLogEntries = [
      {
        id: `ord-${Date.now()}`,
        time: nowTime(),
        type: 'success',
        message: `บันทึกรายการ #ORD-${4093 + orderCount} · ${target.name} (-1) คงเหลือ ${nextStock} ชิ้น`,
      },
    ];

    if (nextStock <= target.minThreshold) {
      newLogEntries.unshift({
        id: `alert-${Date.now() + 1}`,
        time: nowTime(),
        type: 'alert',
        message: `[แจ้งเตือนสต็อกต่ำผ่าน LINE] ${target.sku} คงเหลือ ${nextStock} ชิ้น (จุดสั่งซื้อ ${target.minThreshold})`,
      });
    }

    setLogs((prev) => [...newLogEntries, ...prev].slice(0, 6));
  };

  const handleRestock = (sku) => {
    setItems((prev) =>
      prev.map((item) => (item.sku === sku ? { ...item, stock: item.stock + 5 } : item))
    );
    setLogs((prev) =>
      [
        {
          id: `rst-${Date.now()}`,
          time: nowTime(),
          type: 'info',
          message: `รับสินค้าเข้าคลัง ${sku} จำนวน +5 ชิ้น (ปรับยอดทุกสาขาเรียบร้อย)`,
        },
        ...prev,
      ].slice(0, 6)
    );
  };

  const handleReset = () => {
    setItems(INITIAL_STOCK);
    setRevenue(14820);
    setOrderCount(11);
    setLogs([
      {
        id: `reset-${Date.now()}`,
        time: nowTime(),
        type: 'info',
        message: 'คืนค่าข้อมูลตัวอย่างเริ่มต้นเรียบร้อย',
      },
    ]);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
        <div className="rounded-xl bg-white border border-slate-200 p-2.5 sm:p-3.5">
          <div className="text-[10px] sm:text-[11px] text-slate-500">ยอดขายวันนี้</div>
          <div className="font-mono text-sm sm:text-lg font-bold text-slate-950 mt-0.5 truncate">
            ฿{revenue.toLocaleString()}
          </div>
        </div>
        <div className="rounded-xl bg-white border border-slate-200 p-2.5 sm:p-3.5">
          <div className="text-[10px] sm:text-[11px] text-slate-500">รายการขาย</div>
          <div className="font-mono text-sm sm:text-lg font-bold text-blue-600 mt-0.5 truncate">
            {orderCount} รายการ
          </div>
        </div>
        <div className="rounded-xl bg-white border border-slate-200 p-2.5 sm:p-3.5">
          <div className="text-[10px] sm:text-[11px] text-slate-500">ใกล้หมดสต็อก</div>
          <div className="font-mono text-sm sm:text-lg font-bold text-amber-600 mt-0.5 truncate">
            {items.filter((i) => i.stock <= i.minThreshold).length} SKU
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
        <div className="px-3.5 sm:px-4 py-2.5 bg-slate-100/80 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-700">
          <span>รายการสินค้าคงคลัง (คลิกบันทึกรายการขายเพื่อดูการตัดสต็อก)</span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 min-h-[32px] px-2 rounded-md text-[11px] font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 shrink-0"
          >
            <RotateCcw className="w-3 h-3" />
            คืนค่าเริ่มต้น
          </button>
        </div>

        <div className="divide-y divide-slate-200">
          {items.map((item) => {
            const isLow = item.stock <= item.minThreshold;
            const isOut = item.stock === 0;
            return (
              <div
                key={item.sku}
                className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-slate-500">{item.sku}</span>
                    {isLow && (
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-700 text-[10px] font-semibold">
                        <AlertTriangle className="w-2.5 h-2.5" />
                        {isOut ? 'สินค้าหมด' : 'ใกล้หมด'}
                      </span>
                    )}
                  </div>
                  <p className="text-[13px] font-semibold text-slate-950 truncate mt-0.5">{item.name}</p>
                  <p className="text-[11px] text-slate-500 font-mono">฿{item.price.toLocaleString()} / ชิ้น</p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
                  <div className="text-right pr-1">
                    <div
                      className={`font-mono text-sm font-bold ${
                        isOut ? 'text-rose-600' : isLow ? 'text-amber-600' : 'text-emerald-700'
                      }`}
                    >
                      {item.stock} ชิ้น
                    </div>
                    <div className="text-[10px] text-slate-500">ขั้นต่ำ {item.minThreshold}</div>
                  </div>

                  <button
                    type="button"
                    disabled={isOut}
                    onClick={() => handleCreateOrder(item.sku)}
                    className="h-8 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 text-white text-xs font-semibold transition-colors"
                  >
                    + บันทึกขาย
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRestock(item.sku)}
                    className="h-8 px-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-medium transition-colors"
                  >
                    รับเข้า +5
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl bg-[#161616] text-slate-200 border border-[#2E2E2E] p-4 space-y-2">
        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <Bell className="w-3 h-3" />
            LINE OA NOTIFICATION LOG
          </span>
          <span>REALTIME SYNC</span>
        </div>
        <div className="space-y-1.5 max-h-28 overflow-y-auto thin-scroll">
          {logs.map((entry) => (
            <div
              key={entry.id}
              className={`text-xs font-mono leading-relaxed ${
                entry.type === 'alert'
                  ? 'text-amber-300'
                  : entry.type === 'success'
                  ? 'text-emerald-400'
                  : 'text-slate-300'
              }`}
            >
              <span className="text-slate-500 mr-2">[{entry.time}]</span>
              {entry.message}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. KIOSK + NFC HARDWARE PAYMENT SYSTEM PREVIEW
 * ============================================================================ */
const KIOSK_MENU = [
  { id: 'd1', category: 'เครื่องดื่ม', name: 'อเมริกาโน่เย็น', price: 65, prep: '2 นาที' },
  { id: 'd2', category: 'เครื่องดื่ม', name: 'มัทฉะลาเต้เกรดพิธี', price: 85, prep: '3 นาที' },
  { id: 'd3', category: 'เครื่องดื่ม', name: 'ชาไทยสูตรเข้มข้น', price: 60, prep: '2 นาที' },
  { id: 'f1', category: 'อาหารจานด่วน', name: 'ข้าวกะเพราเนื้อโคขุน', price: 95, prep: '5 นาที' },
  { id: 'f2', category: 'อาหารจานด่วน', name: 'แซนด์วิชอกไก่โฮลวีต', price: 75, prep: '3 นาที' },
  { id: 'f3', category: 'อาหารจานด่วน', name: 'สลัดแซลมอนงาคั่ว', price: 115, prep: '4 นาที' },
];

function KioskNfcDemo() {
  const [category, setCategory] = useState('เครื่องดื่ม');
  const [cart, setCart] = useState([{ ...KIOSK_MENU[0], qty: 1 }]);
  const [cardBalance, setCardBalance] = useState(650);
  const [payState, setPayState] = useState('idle');
  const [queueNumber, setQueueNumber] = useState(47);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const addToCart = (product) => {
    setPayState('idle');
    setCart((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setPayState('idle');
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const handleTapNfc = () => {
    if (cart.length === 0) return;
    if (total > cardBalance) {
      setPayState('insufficient');
      return;
    }
    setPayState('scanning');
    setTimeout(() => {
      setCardBalance((b) => b - total);
      setQueueNumber((q) => q + 1);
      setPayState('paid');
      setCart([]);
    }, 550);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-[#161616] text-white p-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-emerald-400 flex items-center justify-center shrink-0">
            <CreditCard className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs sm:text-[13px] font-semibold">บัตรพนักงาน NFC #EMP-2041 (คุณกมลวรรณ)</p>
            <p className="text-[11px] text-slate-400">ยอดวงเงินสวัสดิการคงเหลือพร้อมชำระ</p>
          </div>
        </div>
        <div className="text-right shrink-0">
          <p className="font-mono text-base font-bold text-emerald-400">
            ฿{cardBalance.toLocaleString()}
          </p>
          {cardBalance < 150 && (
            <button
              type="button"
              onClick={() => setCardBalance(650)}
              className="text-[11px] text-blue-300 hover:underline"
            >
              รีเซ็ตวงเงินตัวอย่าง
            </button>
          )}
        </div>
      </div>

      <div className="flex gap-2">
        {['เครื่องดื่ม', 'อาหารจานด่วน'].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`h-9 px-4 rounded-xl text-xs font-semibold transition-colors ${
              category === cat
                ? 'bg-slate-950 text-white'
                : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-950'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {KIOSK_MENU.filter((m) => m.category === category).map((product) => (
          <button
            key={product.id}
            type="button"
            onClick={() => addToCart(product)}
            className="text-left p-3.5 rounded-xl border border-slate-200 hover:border-blue-600 bg-white transition-colors shadow-2xs"
          >
            <p className="text-[13px] font-semibold text-slate-950">{product.name}</p>
            <div className="flex items-center justify-between mt-2">
              <span className="font-mono text-xs font-bold text-blue-600">฿{product.price}</span>
              <span className="text-[10px] text-slate-500">รอ ~{product.prep}</span>
            </div>
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-3">
        {cart.length > 0 ? (
          <>
            <div className="space-y-2">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-slate-800 truncate">{item.name}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, -1)}
                      className="w-8 h-8 sm:w-7 sm:h-7 rounded-md bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-200"
                      aria-label="ลดจำนวน"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono font-semibold w-5 text-center text-slate-950">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, 1)}
                      className="w-8 h-8 sm:w-7 sm:h-7 rounded-md bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-200"
                      aria-label="เพิ่มจำนวน"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono font-semibold text-slate-950 w-12 text-right">
                      ฿{item.price * item.qty}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-baseline justify-between sm:block">
                <p className="text-[11px] text-slate-500">ยอดชำระสุทธิ</p>
                <p className="font-mono text-lg font-bold text-slate-950">฿{total.toLocaleString()}</p>
              </div>
              <button
                type="button"
                onClick={handleTapNfc}
                disabled={payState === 'scanning'}
                className="w-full sm:w-auto min-h-[44px] sm:h-10 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <CreditCard className="w-4 h-4" />
                <span>{payState === 'scanning' ? 'กำลังอ่านข้อมูลบัตร NFC...' : 'แตะบัตร NFC เพื่อชำระเงิน'}</span>
              </button>
            </div>
          </>
        ) : (
          <p className="text-xs text-slate-500 text-center py-1">
            เลือกเมนูอาหารหรือเครื่องดื่มด้านบนเพื่อทดสอบขั้นตอนการสั่งซื้อผ่านหน้าจอ Kiosk
          </p>
        )}

        {payState === 'insufficient' && (
          <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs text-rose-700 font-medium">
            วงเงินในบัตรไม่เพียงพอ กรุณารีเซ็ตวงเงินตัวอย่างหรือปรับรายการในตะกร้า
          </div>
        )}

        {payState === 'paid' && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <div className="text-xs">
                <p className="font-semibold text-emerald-900">ชำระเงินผ่านบัตร NFC สำเร็จและส่งรายการเข้าครัวแล้ว</p>
                <p className="text-emerald-700">บันทึกข้อมูลเข้าสู่ระบบบัญชีกลางเรียบร้อย</p>
              </div>
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-white border border-emerald-300 text-center shrink-0">
              <div className="text-[10px] text-slate-500 flex items-center gap-1">
                <Receipt className="w-3 h-3" /> บัตรคิว
              </div>
              <div className="font-mono text-sm font-bold text-slate-950">#K-0{queueNumber}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. CLINIC BOOKING & QUEUE MANAGEMENT SYSTEM PREVIEW
 * ============================================================================ */
const INITIAL_QUEUE = [
  { id: 'Q-01', time: '10:00', patient: 'คุณศิริพร รัตนกุล', treatment: 'ขูดหินปูน', status: 'in_room' },
  { id: 'Q-02', time: '10:30', patient: 'คุณนภัทร วงศ์สุวรรณ', treatment: 'ตรวจฟันจัดฟัน', status: 'waiting' },
];

const OPEN_SLOTS = ['11:00', '11:30', '13:30', '14:00'];

function ClinicQueueDemo() {
  const [tab, setTab] = useState('booking');
  const [queue, setQueue] = useState(INITIAL_QUEUE);
  const [selectedSlot, setSelectedSlot] = useState('11:00');
  const [patientName, setPatientName] = useState('');
  const [treatment, setTreatment] = useState('ขูดหินปูนและตรวจสุขภาพฟัน');
  const [bookedToast, setBookedToast] = useState(false);

  const takenSlots = queue.map((q) => q.time);
  const allBooked = OPEN_SLOTS.every((s) => takenSlots.includes(s));

  const handleBook = (e) => {
    e.preventDefault();
    const cleanName = patientName.trim() || 'คุณสุภัทรา เกียรติเจริญ';
    if (takenSlots.includes(selectedSlot)) return;

    const nextId = `Q-0${queue.length + 1}`;
    setQueue((prev) => [
      ...prev,
      { id: nextId, time: selectedSlot, patient: cleanName, treatment, status: 'waiting' },
    ]);
    setPatientName('');
    setBookedToast(true);
    const remaining = OPEN_SLOTS.find((s) => s !== selectedSlot && !takenSlots.includes(s));
    if (remaining) setSelectedSlot(remaining);
    setTimeout(() => setBookedToast(false), 3000);
  };

  const advanceStatus = (id) => {
    setQueue((prev) =>
      prev.map((q) => {
        if (q.id !== id) return q;
        const next = q.status === 'waiting' ? 'in_room' : 'done';
        return { ...q, status: next };
      })
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-1.5 p-1 rounded-xl bg-slate-200/80 border border-slate-200">
        <button
          type="button"
          onClick={() => setTab('booking')}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-colors ${
            tab === 'booking' ? 'bg-white text-slate-950 shadow-2xs' : 'text-slate-600 hover:text-slate-950'
          }`}
        >
          หน้าจองนัดหมาย (LINE LIFF)
        </button>
        <button
          type="button"
          onClick={() => setTab('desk')}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-colors ${
            tab === 'desk' ? 'bg-white text-slate-950 shadow-2xs' : 'text-slate-600 hover:text-slate-950'
          }`}
        >
          หน้าจัดการคิวเคาน์เตอร์ ({queue.length} คิว)
        </button>
      </div>

      {tab === 'booking' ? (
        <form onSubmit={handleBook} className="bg-white rounded-xl border border-slate-200 p-4 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-2">
              เลือกช่วงเวลาว่างวันนี้ (ทพญ. ณัฐณิชา)
            </label>
            <div className="grid grid-cols-4 gap-2">
              {OPEN_SLOTS.map((slot) => {
                const taken = takenSlots.includes(slot);
                const active = selectedSlot === slot && !taken;
                return (
                  <button
                    key={slot}
                    type="button"
                    disabled={taken}
                    onClick={() => setSelectedSlot(slot)}
                    className={`py-2.5 rounded-lg font-mono text-xs font-semibold border transition-colors ${
                      taken
                        ? 'bg-slate-100 border-slate-200 text-slate-400 line-through'
                        : active
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'bg-white border-slate-300 text-slate-800 hover:border-blue-500'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="demo-clinic-patient" className="block text-xs font-semibold text-slate-800 mb-1">
                ชื่อ-นามสกุลผู้รับบริการ
              </label>
              <input
                id="demo-clinic-patient"
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="เช่น คุณสุภัทรา เกียรติเจริญ"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base sm:text-xs text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="demo-clinic-treatment" className="block text-xs font-semibold text-slate-800 mb-1">
                รายการหัตถการ
              </label>
              <select
                id="demo-clinic-treatment"
                value={treatment}
                onChange={(e) => setTreatment(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base sm:text-xs text-slate-950 focus:border-blue-600 focus:outline-none"
              >
                <option>ขูดหินปูนและตรวจสุขภาพฟัน</option>
                <option>ปรึกษาจัดฟันใส</option>
                <option>อุดฟัน / รักษาทั่วไป</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={allBooked}
            className="w-full min-h-[42px] sm:h-10 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-500 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>
              {allBooked
                ? 'ช่วงเวลาว่างวันนี้ถูกจองครบแล้ว (สลับดูที่หน้าจัดการคิวเคาน์เตอร์)'
                : `ยืนยันการนัดหมายเวลา ${selectedSlot} น. และตั้งแจ้งเตือนผ่าน LINE`}
            </span>
          </button>

          {bookedToast && (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs text-emerald-800 flex items-center justify-between">
              <span className="font-medium">บันทึกนัดหมายสำเร็จ และอัปเดตไปยังหน้าจัดการคิวเรียบร้อย</span>
              <button
                type="button"
                onClick={() => setTab('desk')}
                className="font-semibold underline text-emerald-900 shrink-0 ml-2"
              >
                ดูตารางคิว
              </button>
            </div>
          )}
        </form>
      ) : (
        <div className="space-y-2.5">
          {queue.map((q) => (
            <div
              key={q.id}
              className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-slate-100 text-slate-800">
                  {q.time}
                </span>
                <div className="min-w-0">
                  <p className="text-xs sm:text-[13px] font-semibold text-slate-950 truncate">{q.patient}</p>
                  <p className="text-[11px] text-slate-500 truncate">{q.treatment}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span
                  className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                    q.status === 'done'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : q.status === 'in_room'
                      ? 'bg-blue-50 text-blue-700 border border-blue-200'
                      : 'bg-amber-50 text-amber-700 border border-amber-200'
                  }`}
                >
                  {q.status === 'done' ? 'เสร็จสิ้น' : q.status === 'in_room' ? 'กำลังตรวจ' : 'รอเข้าตรวจ'}
                </span>
                {q.status !== 'done' && (
                  <button
                    type="button"
                    onClick={() => advanceStatus(q.id)}
                    className="h-7 px-2.5 rounded-lg bg-slate-950 hover:bg-blue-600 text-white text-[11px] font-semibold transition-colors"
                  >
                    {q.status === 'waiting' ? 'เรียกเข้าห้องตรวจ' : 'บันทึกเสร็จสิ้น'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 4. CLASSROOM RANDOMIZER & AUTO-GROUP SYSTEM PREVIEW
 * ============================================================================ */
const INITIAL_STUDENTS = [
  { id: '01', name: 'ธนกฤต พงศ์ไพศาล', points: 2 },
  { id: '02', name: 'พิมพ์ชนก แสงอรุณ', points: 3 },
  { id: '03', name: 'ณัฐวุฒิ เจริญผล', points: 1 },
  { id: '04', name: 'กัญญาณัฐ เลิศวิไล', points: 2 },
  { id: '05', name: 'ภานุพงศ์ วัฒนากูล', points: 1 },
  { id: '06', name: 'อภิญญา ศรีสุวรรณ', points: 3 },
  { id: '07', name: 'วรเมธ อินทรโชติ', points: 2 },
  { id: '08', name: 'ชญานิศ บุญประเสริฐ', points: 1 },
];

function ClassroomEngineDemo() {
  const [mode, setMode] = useState('random');
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [pickedIds, setPickedIds] = useState([]);
  const [currentPick, setCurrentPick] = useState(null);
  const [groupCount, setGroupCount] = useState(2);
  const [groups, setGroups] = useState([]);

  const handlePickRandom = () => {
    const pool = students.filter((s) => !pickedIds.includes(s.id));
    const activePool = pool.length > 0 ? pool : students;
    const chosen = activePool[Math.floor(Math.random() * activePool.length)];
    setCurrentPick(chosen);
    setPickedIds(pool.length > 0 ? [...pickedIds, chosen.id] : [chosen.id]);
  };

  const handleAddPoint = (id) => {
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, points: s.points + 1 } : s)));
    setCurrentPick((curr) => (curr && curr.id === id ? { ...curr, points: curr.points + 1 } : curr));
  };

  const generateGroups = (n) => {
    setGroupCount(n);
    const shuffled = [...students].sort(() => Math.random() - 0.5);
    const buckets = Array.from({ length: n }, () => []);
    shuffled.forEach((student, idx) => {
      buckets[idx % n].push(student);
    });
    setGroups(buckets);
  };

  useEffect(() => {
    if (mode === 'groups' && groups.length === 0) {
      generateGroups(groupCount);
    }
  }, [mode]);

  return (
    <div className="space-y-4">
      <div className="flex gap-1.5 p-1 rounded-xl bg-slate-200/80 border border-slate-200">
        <button
          type="button"
          onClick={() => setMode('random')}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 ${
            mode === 'random' ? 'bg-white text-slate-950 shadow-2xs' : 'text-slate-600 hover:text-slate-950'
          }`}
        >
          <Shuffle className="w-3.5 h-3.5" />
          สุ่มรายชื่อแบบไม่ซ้ำ
        </button>
        <button
          type="button"
          onClick={() => setMode('groups')}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 ${
            mode === 'groups' ? 'bg-white text-slate-950 shadow-2xs' : 'text-slate-600 hover:text-slate-950'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          แบ่งกลุ่ม Workshop อัตโนมัติ
        </button>
      </div>

      {mode === 'random' ? (
        <div className="space-y-3.5">
          <div className="rounded-xl bg-[#161616] text-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-mono text-slate-400">
                สุ่มแล้ว {pickedIds.length} / {students.length} คน (ไม่สุ่มซ้ำจนกว่าจะครบทุกคน)
              </p>
              <p className="text-base font-semibold mt-1 text-white">
                {currentPick ? `#${currentPick.id} ${currentPick.name}` : 'กดปุ่มเพื่อสุ่มรายชื่อผู้เข้าอบรม'}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {currentPick && (
                <button
                  type="button"
                  onClick={() => handleAddPoint(currentPick.id)}
                  className="h-9 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold"
                >
                  +1 คะแนน
                </button>
              )}
              <button
                type="button"
                onClick={handlePickRandom}
                className="h-9 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <Shuffle className="w-3.5 h-3.5" />
                สุ่มรายชื่อ
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {students.map((s) => {
              const isPicked = pickedIds.includes(s.id);
              const isCurrent = currentPick?.id === s.id;
              return (
                <div
                  key={s.id}
                  className={`px-3.5 py-2.5 rounded-xl border text-xs flex items-center justify-between ${
                    isCurrent
                      ? 'bg-blue-50 border-blue-400 text-blue-950 font-semibold'
                      : isPicked
                      ? 'bg-slate-100 border-slate-200 text-slate-400'
                      : 'bg-white border-slate-200 text-slate-800'
                  }`}
                >
                  <span className="truncate">
                    <span className="font-mono text-[10px] mr-1.5 text-slate-400">{s.id}</span>
                    {s.name}
                  </span>
                  <span className="font-mono text-[11px] text-emerald-700 font-semibold shrink-0 ml-1">
                    {s.points} คะแนน
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700">เลือกจำนวนกลุ่มที่ต้องการ:</span>
            <div className="flex gap-1.5">
              {[2, 3, 4].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => generateGroups(n)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                    groupCount === n
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {n} กลุ่ม
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {groups.map((members, idx) => (
              <div key={idx} className="rounded-xl bg-white border border-slate-200 p-3.5">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 text-xs font-semibold text-slate-950">
                  <span>กลุ่มที่ {idx + 1}</span>
                  <span className="font-mono text-[11px] text-blue-600">{members.length} คน</span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {members.map((m) => (
                    <li key={m.id} className="flex items-center gap-1.5">
                      <UserCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{m.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * MODAL WRAPPER (Unified Dark Header + Clean Light Software Workspace)
 * ============================================================================ */
export function InteractiveSystemPreview({ demoType }) {
  return (
    <>
      {demoType === 'stock' && <StockOrderDemo />}
      {demoType === 'kiosk' && <KioskNfcDemo />}
      {demoType === 'clinic' && <ClinicQueueDemo />}
      {demoType === 'classroom' && <ClassroomEngineDemo />}
    </>
  );
}

export function LiveDemoModal({ demoItem, onClose, onRequestQuote }) {
  useEffect(() => {
    if (!demoItem) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [demoItem, onClose]);

  if (!demoItem) return null;

  return (
    <div
      className="fixed inset-0 z-[60] bg-slate-950/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="live-demo-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-[#F5F5F5] text-[#161616] rounded-t-xl sm:rounded-xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#EBEBEB] max-h-[92dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#161616] text-white px-5 sm:px-6 py-4 flex items-center justify-between gap-4 border-b border-white/[0.1] shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400">
              <Monitor className="w-3 h-3" />
              <span>INTERACTIVE SYSTEM PREVIEW</span>
            </div>
            <h3 id="live-demo-modal-title" className="font-semibold text-sm sm:text-[15px] truncate mt-0.5 text-white">
              {demoItem.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่างตัวอย่างระบบ"
            className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.1] transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-6 flex-1 overflow-y-auto thin-scroll">
          {demoItem.demoType === 'stock' && <StockOrderDemo />}
          {demoItem.demoType === 'kiosk' && <KioskNfcDemo />}
          {demoItem.demoType === 'clinic' && <ClinicQueueDemo />}
          {demoItem.demoType === 'classroom' && <ClassroomEngineDemo />}
        </div>

        <div className="px-4 sm:px-6 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] bg-white border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <p className="text-xs text-slate-600">
            ต้องการพัฒนาระบบลักษณะนี้ให้สอดคล้องกับขั้นตอนการทำงานขององค์กรคุณ?
          </p>
          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestQuote(demoItem);
            }}
            className="w-full sm:w-auto min-h-[42px] sm:min-h-0 sm:h-10 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors shrink-0"
          >
            <span>ขอประเมินราคาระบบลักษณะนี้</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
