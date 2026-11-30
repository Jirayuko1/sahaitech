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
  Sparkles,
} from 'lucide-react';

/* ============================================================================
 * 1. STOCK & ORDER AUTOMATION DEMO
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
      message: 'เชื่อมต่อระบบคลังสินค้ากับ LINE Messaging API เรียบร้อย',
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
        message: `รับออเดอร์ #ORD-${4093 + orderCount} • ${target.name} (-1) คงเหลือ ${nextStock} ชิ้น`,
      },
    ];

    if (nextStock <= target.minThreshold) {
      newLogEntries.unshift({
        id: `alert-${Date.now() + 1}`,
        time: nowTime(),
        type: 'alert',
        message: `[LINE แจ้งเตือนสต็อกต่ำ] ${target.sku} เหลือ ${nextStock} ชิ้น (เกณฑ์ขั้นต่ำ ${target.minThreshold})`,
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
          message: `รับสินค้าเข้าคลัง ${sku} เพิ่ม +5 ชิ้น (ซิงก์ทุกสาขาแล้ว)`,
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
        message: 'รีเซ็ตข้อมูลตัวอย่างเรียบร้อย พร้อมทดสอบใหม่',
      },
    ]);
  };

  return (
    <div className="space-y-4">
      {/* KPI Header */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
          <div className="text-[11px] text-slate-500">ยอดขายวันนี้</div>
          <div className="font-mono text-base sm:text-lg font-bold text-slate-950 mt-0.5">
            ฿{revenue.toLocaleString()}
          </div>
        </div>
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
          <div className="text-[11px] text-slate-500">ออเดอร์ตัดสต็อก</div>
          <div className="font-mono text-base sm:text-lg font-bold text-indigo-600 mt-0.5">
            {orderCount} บิล
          </div>
        </div>
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
          <div className="text-[11px] text-slate-500">SKU ใกล้หมด</div>
          <div className="font-mono text-base sm:text-lg font-bold text-amber-600 mt-0.5">
            {items.filter((i) => i.stock <= i.minThreshold).length} รายการ
          </div>
        </div>
      </div>

      {/* Interactive Inventory Table */}
      <div className="rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-3.5 py-2.5 bg-slate-100 border-b border-slate-200 flex items-center justify-between text-xs font-semibold text-slate-700">
          <span>รายการสินค้าในคลัง (กดจำลองสั่งซื้อเพื่อดูการตัดสต็อกอัตโนมัติ)</span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-slate-900"
          >
            <RotateCcw className="w-3 h-3" />
            รีเซ็ต
          </button>
        </div>

        <div className="divide-y divide-slate-200 bg-white">
          {items.map((item) => {
            const isLow = item.stock <= item.minThreshold;
            const isOut = item.stock === 0;
            return (
              <div
                key={item.sku}
                className="px-3.5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-slate-400">{item.sku}</span>
                    {isLow && (
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-700 text-[10px] font-semibold">
                        <AlertTriangle className="w-2.5 h-2.5" />
                        {isOut ? 'สินค้าหมด' : 'ใกล้หมด'}
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-slate-900 truncate">{item.name}</p>
                  <p className="text-xs text-slate-500 font-mono">฿{item.price.toLocaleString()} / ชิ้น</p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-2.5 shrink-0">
                  <div className="text-right pr-1">
                    <div
                      className={`font-mono text-sm font-bold ${
                        isOut ? 'text-rose-600' : isLow ? 'text-amber-600' : 'text-emerald-700'
                      }`}
                    >
                      {item.stock} ชิ้น
                    </div>
                    <div className="text-[10px] text-slate-400">ขั้นต่ำ {item.minThreshold}</div>
                  </div>

                  <button
                    type="button"
                    disabled={isOut}
                    onClick={() => handleCreateOrder(item.sku)}
                    className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-200 disabled:text-slate-400 text-white text-xs font-semibold transition-colors"
                  >
                    + รับออเดอร์
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRestock(item.sku)}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium transition-colors"
                  >
                    +เติม 5
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Live LINE OA Notification Feed */}
      <div className="rounded-xl bg-slate-950 border border-slate-800 p-3.5 space-y-2">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <Bell className="w-3.5 h-3.5" />
            LINE OA EVENT LOG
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
                  ? 'text-emerald-300'
                  : 'text-slate-400'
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
 * 2. KIOSK + NFC HARDWARE PAYMENT DEMO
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
  const [payState, setPayState] = useState('idle'); // idle | scanning | paid | insufficient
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
      {/* Simulated Employee NFC Card Status */}
      <div className="rounded-xl bg-slate-950 text-white p-3.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
            <CreditCard className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-semibold">บัตรพนักงาน NFC #EMP-2041 (คุณกมลวรรณ)</p>
            <p className="text-[11px] text-slate-400">วงเงินสวัสดิการคงเหลือพร้อมแตะจ่าย</p>
          </div>
        </div>
        <div className="text-right">
          <p className="font-mono text-base font-bold text-emerald-400">฿{cardBalance.toLocaleString()}</p>
          {cardBalance < 150 && (
            <button
              type="button"
              onClick={() => setCardBalance(650)}
              className="text-[10px] text-indigo-300 underline"
            >
              เติมวงเงินจำลอง
            </button>
          )}
        </div>
      </div>

      {/* Category Switcher */}
      <div className="flex gap-2">
        {['เครื่องดื่ม', 'อาหารจานด่วน'].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              category === cat
                ? 'bg-slate-950 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {KIOSK_MENU.filter((m) => m.category === category).map((product) => (
          <button
            key={product.id}
            type="button"
            onClick={() => addToCart(product)}
            className="text-left p-3 rounded-xl border border-slate-200 hover:border-indigo-500 bg-white transition-colors"
          >
            <p className="text-sm font-semibold text-slate-900">{product.name}</p>
            <div className="flex items-center justify-between mt-2">
              <span className="font-mono text-xs font-bold text-indigo-600">฿{product.price}</span>
              <span className="text-[10px] text-slate-500">รอ ~{product.prep}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Cart & NFC Payment Action */}
      <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-3">
        {cart.length > 0 ? (
          <>
            <div className="space-y-2">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-800">{item.name}</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, -1)}
                      className="w-6 h-6 rounded bg-white border border-slate-300 flex items-center justify-center hover:bg-slate-100"
                      aria-label="ลดจำนวน"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="font-mono font-semibold w-4 text-center">{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, 1)}
                      className="w-6 h-6 rounded bg-white border border-slate-300 flex items-center justify-center hover:bg-slate-100"
                      aria-label="เพิ่มจำนวน"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <span className="font-mono font-semibold text-slate-900 w-12 text-right">
                      ฿{item.price * item.qty}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
              <div>
                <p className="text-[11px] text-slate-500">ยอดชำระสุทธิ</p>
                <p className="font-mono text-lg font-bold text-slate-950">฿{total.toLocaleString()}</p>
              </div>
              <button
                type="button"
                onClick={handleTapNfc}
                disabled={payState === 'scanning'}
                className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <CreditCard className="w-4 h-4" />
                <span>{payState === 'scanning' ? 'กำลังอ่านบัตร NFC...' : 'แตะบัตร NFC ชำระเงิน'}</span>
              </button>
            </div>
          </>
        ) : (
          <p className="text-xs text-slate-500 text-center py-1">
            เลือกเมนูอาหารหรือเครื่องดื่มด้านบนเพื่อจำลองการสั่งซื้อที่ตู้ Kiosk
          </p>
        )}

        {payState === 'insufficient' && (
          <div className="rounded-lg bg-rose-50 border border-rose-200 px-3 py-2 text-xs text-rose-700 font-medium">
            วงเงินในบัตรไม่เพียงพอ กรุณากดเติมวงเงินจำลองหรือลดรายการในตะกร้า
          </div>
        )}

        {payState === 'paid' && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <div className="text-xs">
                <p className="font-bold text-emerald-900">ชำระเงินผ่าน NFC สำเร็จและส่งเข้าครัวแล้ว</p>
                <p className="text-emerald-700">บันทึกยอดบัญชีอัตโนมัติใน 0.5 วินาที</p>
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
 * 3. CLINIC BOOKING & QUEUE MANAGEMENT DEMO
 * ============================================================================ */
const INITIAL_QUEUE = [
  { id: 'Q-01', time: '10:00', patient: 'คุณศิริพร รัตนกุล', treatment: 'ขูดหินปูน', status: 'in_room' },
  { id: 'Q-02', time: '10:30', patient: 'คุณนภัทร วงศ์สุวรรณ', treatment: 'ตรวจฟันจัดฟัน', status: 'waiting' },
];

const OPEN_SLOTS = ['11:00', '11:30', '13:30', '14:00'];

function ClinicQueueDemo() {
  const [tab, setTab] = useState('booking'); // booking | desk
  const [queue, setQueue] = useState(INITIAL_QUEUE);
  const [selectedSlot, setSelectedSlot] = useState('11:00');
  const [patientName, setPatientName] = useState('');
  const [treatment, setTreatment] = useState('ขูดหินปูนและตรวจสุขภาพฟัน');
  const [bookedToast, setBookedToast] = useState(false);

  const takenSlots = queue.map((q) => q.time);

  const handleBook = (e) => {
    e.preventDefault();
    const cleanName = patientName.trim() || 'คุณสุภัทรา (ผู้ทดสอบ)';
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
        const next =
          q.status === 'waiting' ? 'in_room' : q.status === 'in_room' ? 'done' : 'done';
        return { ...q, status: next };
      })
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 p-1 rounded-xl bg-slate-100 border border-slate-200">
        <button
          type="button"
          onClick={() => setTab('booking')}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-colors ${
            tab === 'booking' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600'
          }`}
        >
          ฝั่งคนไข้ (LINE LIFF จองคิว)
        </button>
        <button
          type="button"
          onClick={() => setTab('desk')}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-colors ${
            tab === 'desk' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600'
          }`}
        >
          ฝั่งเคาน์เตอร์คลินิก ({queue.length} คิว)
        </button>
      </div>

      {tab === 'booking' ? (
        <form onSubmit={handleBook} className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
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
                    className={`py-2 rounded-lg font-mono text-xs font-semibold border transition-colors ${
                      taken
                        ? 'bg-slate-100 border-slate-200 text-slate-400 line-through'
                        : active
                        ? 'bg-indigo-600 border-indigo-600 text-white'
                        : 'bg-white border-slate-200 text-slate-800 hover:border-indigo-400'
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
              <label className="block text-xs font-semibold text-slate-700 mb-1">ชื่อผู้รับบริการ</label>
              <input
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="เช่น คุณสุภัทรา"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-indigo-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">รายการหัตถการ</label>
              <select
                value={treatment}
                onChange={(e) => setTreatment(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-indigo-600 focus:outline-none"
              >
                <option>ขูดหินปูนและตรวจสุขภาพฟัน</option>
                <option>ปรึกษาจัดฟันใส</option>
                <option>อุดฟัน / รักษาทั่วไป</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={OPEN_SLOTS.every((s) => takenSlots.includes(s))}
            className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-200 disabled:text-slate-500 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Calendar className="w-4 h-4" />
            <span>
              {OPEN_SLOTS.every((s) => takenSlots.includes(s))
                ? 'ช่วงเวลาว่างวันนี้ถูกจองครบแล้ว (กดดูที่แท็บเคาน์เตอร์คลินิก)'
                : `ยืนยันจองคิวเวลา ${selectedSlot} น. และตั้งเตือนผ่าน LINE`}
            </span>
          </button>

          {bookedToast && (
            <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs text-emerald-800 flex items-center justify-between">
              <span className="font-medium">จองคิวสำเร็จ! ส่งตารางเข้าบอร์ดเคาน์เตอร์คลินิกแล้ว</span>
              <button
                type="button"
                onClick={() => setTab('desk')}
                className="font-semibold underline text-emerald-900"
              >
                ดูบอร์ดคิว
              </button>
            </div>
          )}
        </form>
      ) : (
        <div className="space-y-2.5">
          {queue.map((q) => (
            <div
              key={q.id}
              className="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs font-bold px-2 py-1 rounded bg-slate-100 text-slate-800">
                  {q.time}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-900 truncate">{q.patient}</p>
                  <p className="text-[11px] text-slate-500 truncate">{q.treatment}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                    q.status === 'done'
                      ? 'bg-emerald-100 text-emerald-800'
                      : q.status === 'in_room'
                      ? 'bg-indigo-100 text-indigo-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {q.status === 'done' ? 'เสร็จสิ้น' : q.status === 'in_room' ? 'กำลังตรวจ' : 'รอเข้าตรวจ'}
                </span>
                {q.status !== 'done' && (
                  <button
                    type="button"
                    onClick={() => advanceStatus(q.id)}
                    className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-indigo-600 text-white text-[11px] font-medium transition-colors"
                  >
                    {q.status === 'waiting' ? 'เรียกเข้าห้อง' : 'ปิดเคส'}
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
 * 4. CLASSROOM RANDOMIZER & AUTO-GROUP DEMO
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
  const [mode, setMode] = useState('random'); // random | groups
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
      <div className="flex gap-2 p-1 rounded-xl bg-slate-100 border border-slate-200">
        <button
          type="button"
          onClick={() => setMode('random')}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 ${
            mode === 'random' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600'
          }`}
        >
          <Shuffle className="w-3.5 h-3.5" />
          สุ่มผู้เรียนแบบไม่ซ้ำ
        </button>
        <button
          type="button"
          onClick={() => setMode('groups')}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 ${
            mode === 'groups' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          แบ่งกลุ่ม Workshop อัตโนมัติ
        </button>
      </div>

      {mode === 'random' ? (
        <div className="space-y-3.5">
          <div className="rounded-xl bg-slate-950 text-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-mono text-slate-400">
                สุ่มแล้ว {pickedIds.length} / {students.length} คน (ไม่สุ่มซ้ำจนกว่าจะครบ)
              </p>
              <p className="text-base font-bold mt-1 text-white">
                {currentPick ? `#${currentPick.id} ${currentPick.name}` : 'กดปุ่มเพื่อสุ่มผู้เรียนตอบคำถาม'}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {currentPick && (
                <button
                  type="button"
                  onClick={() => handleAddPoint(currentPick.id)}
                  className="px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold"
                >
                  +1 คะแนน
                </button>
              )}
              <button
                type="button"
                onClick={handlePickRandom}
                className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <Shuffle className="w-3.5 h-3.5" />
                สุ่มชื่อ
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {students.map((s) => {
              const isPicked = pickedIds.includes(s.id);
              const isCurrent = currentPick?.id === s.id;
              return (
                <div
                  key={s.id}
                  className={`px-3 py-2 rounded-lg border text-xs flex items-center justify-between ${
                    isCurrent
                      ? 'bg-indigo-50 border-indigo-400 text-indigo-950 font-semibold'
                      : isPicked
                      ? 'bg-slate-50 border-slate-200 text-slate-500'
                      : 'bg-white border-slate-200 text-slate-800'
                  }`}
                >
                  <span className="truncate">
                    <span className="font-mono text-[10px] mr-1 opacity-70">{s.id}</span>
                    {s.name}
                  </span>
                  <span className="font-mono text-[11px] text-emerald-700 font-semibold shrink-0 ml-1">
                    {s.points} pt
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700">เลือกจำนวนกลุ่ม:</span>
            <div className="flex gap-1.5">
              {[2, 3, 4].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => generateGroups(n)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold border ${
                    groupCount === n
                      ? 'bg-indigo-600 border-indigo-600 text-white'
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
              <div key={idx} className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-200 text-xs font-bold text-slate-900">
                  <span>กลุ่มที่ {idx + 1}</span>
                  <span className="font-mono text-[11px] text-indigo-600">{members.length} คน</span>
                </div>
                <ul className="space-y-1 text-xs text-slate-700">
                  {members.map((m) => (
                    <li key={m.id} className="flex items-center gap-1.5">
                      <UserCheck className="w-3 h-3 text-emerald-600 shrink-0" />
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
 * MODAL WRAPPER
 * ============================================================================ */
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
      className="fixed inset-0 z-[60] bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="live-demo-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-slate-950 text-white px-5 sm:px-6 py-4 flex items-center justify-between gap-4 border-b border-slate-800">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>INTERACTIVE LIVE DEMO</span>
            </div>
            <h3 id="live-demo-modal-title" className="font-bold text-sm sm:text-base truncate mt-0.5">
              {demoItem.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่างตัวอย่าง"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Interactive App Content */}
        <div className="p-5 sm:p-6 max-h-[72vh] overflow-y-auto thin-scroll">
          {demoItem.demoType === 'stock' && <StockOrderDemo />}
          {demoItem.demoType === 'kiosk' && <KioskNfcDemo />}
          {demoItem.demoType === 'clinic' && <ClinicQueueDemo />}
          {demoItem.demoType === 'classroom' && <ClassroomEngineDemo />}
        </div>

        {/* Footer CTA */}
        <div className="px-5 sm:px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs text-slate-600">
            ต้องการพัฒนาระบบลักษณะนี้ให้เข้ากับขั้นตอนงานของบริษัทคุณ?
          </p>
          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestQuote(demoItem.title);
            }}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors shrink-0"
          >
            <span>ขอประเมินราคาระบบนี้ฟรี</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
