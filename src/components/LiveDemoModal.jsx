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
  Terminal,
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
        message: `รับออเดอร์ #ORD-${4093 + orderCount} · ${target.name} (-1) คงเหลือ ${nextStock} ชิ้น`,
      },
    ];

    if (nextStock <= target.minThreshold) {
      newLogEntries.unshift({
        id: `alert-${Date.now() + 1}`,
        time: nowTime(),
        type: 'alert',
        message: `[LINE แจ้งเตือนสต็อกต่ำ] ${target.sku} เหลือ ${nextStock} ชิ้น (ขั้นต่ำ ${target.minThreshold})`,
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
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-lg bg-[#08090A] border border-white/[0.08] p-3">
          <div className="text-[11px] text-[#8C929C]">ยอดขายวันนี้</div>
          <div className="font-mono text-base sm:text-lg font-semibold text-[#F7F8F8] mt-0.5">
            ฿{revenue.toLocaleString()}
          </div>
        </div>
        <div className="rounded-lg bg-[#08090A] border border-white/[0.08] p-3">
          <div className="text-[11px] text-[#8C929C]">ออเดอร์ตัดสต็อก</div>
          <div className="font-mono text-base sm:text-lg font-semibold text-[#8A94FF] mt-0.5">
            {orderCount} บิล
          </div>
        </div>
        <div className="rounded-lg bg-[#08090A] border border-white/[0.08] p-3">
          <div className="text-[11px] text-[#8C929C]">SKU ใกล้หมด</div>
          <div className="font-mono text-base sm:text-lg font-semibold text-amber-400 mt-0.5">
            {items.filter((i) => i.stock <= i.minThreshold).length} รายการ
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-white/[0.08] overflow-hidden bg-[#08090A]">
        <div className="px-3.5 py-2.5 bg-[#111317] border-b border-white/[0.07] flex items-center justify-between text-xs font-medium text-[#D0D6E0]">
          <span>คลังสินค้าเรียลไทม์ (กดจำลองสั่งซื้อเพื่อดูการตัดสต็อก)</span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 text-[11px] text-[#9DA3AE] hover:text-[#F7F8F8]"
          >
            <RotateCcw className="w-3 h-3" />
            รีเซ็ต
          </button>
        </div>

        <div className="divide-y divide-white/[0.06]">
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
                    <span className="font-mono text-[11px] text-[#8C929C]">{item.sku}</span>
                    {isLow && (
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[10px] font-medium">
                        <AlertTriangle className="w-2.5 h-2.5" />
                        {isOut ? 'สินค้าหมด' : 'ใกล้หมด'}
                      </span>
                    )}
                  </div>
                  <p className="text-[13px] font-medium text-[#F7F8F8] truncate mt-0.5">{item.name}</p>
                  <p className="text-[11px] text-[#8C929C] font-mono">฿{item.price.toLocaleString()} / ชิ้น</p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
                  <div className="text-right pr-1">
                    <div
                      className={`font-mono text-sm font-semibold ${
                        isOut ? 'text-rose-400' : isLow ? 'text-amber-400' : 'text-emerald-400'
                      }`}
                    >
                      {item.stock} ชิ้น
                    </div>
                    <div className="text-[10px] text-[#8C929C]">ขั้นต่ำ {item.minThreshold}</div>
                  </div>

                  <button
                    type="button"
                    disabled={isOut}
                    onClick={() => handleCreateOrder(item.sku)}
                    className="h-8 px-3 rounded-md bg-[#5E6AD2] hover:bg-[#6E7BF2] disabled:bg-white/[0.06] disabled:text-[#8C929C] text-white text-xs font-medium transition-colors"
                  >
                    + รับออเดอร์
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRestock(item.sku)}
                    className="h-8 px-2.5 rounded-md bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-[#D0D6E0] text-xs font-medium transition-colors"
                  >
                    +เติม 5
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-lg bg-[#08090A] border border-white/[0.08] p-3.5 space-y-2">
        <div className="flex items-center justify-between text-[10px] font-mono text-[#8C929C]">
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <Bell className="w-3 h-3" />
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
                  ? 'text-emerald-400'
                  : 'text-[#9DA3AE]'
              }`}
            >
              <span className="text-[#8C929C] mr-2">[{entry.time}]</span>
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
      <div className="rounded-lg bg-[#08090A] border border-white/[0.08] p-3.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 flex items-center justify-center">
            <CreditCard className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#F7F8F8]">บัตรพนักงาน NFC #EMP-2041 (คุณกมลวรรณ)</p>
            <p className="text-[11px] text-[#8C929C]">วงเงินสวัสดิการคงเหลือพร้อมแตะจ่าย</p>
          </div>
        </div>
        <div className="text-right">
          <p className="font-mono text-base font-semibold text-emerald-400">
            ฿{cardBalance.toLocaleString()}
          </p>
          {cardBalance < 150 && (
            <button
              type="button"
              onClick={() => setCardBalance(650)}
              className="text-[10px] text-[#8A94FF] underline"
            >
              เติมวงเงินจำลอง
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
            className={`h-8 px-3.5 rounded-lg text-xs font-medium transition-colors ${
              category === cat
                ? 'bg-[#F7F8F8] text-[#08090A]'
                : 'bg-white/[0.04] border border-white/[0.08] text-[#9DA3AE] hover:text-[#F7F8F8]'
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
            className="text-left p-3 rounded-lg border border-white/[0.08] hover:border-[#5E6AD2] bg-[#08090A] transition-colors"
          >
            <p className="text-[13px] font-medium text-[#F7F8F8]">{product.name}</p>
            <div className="flex items-center justify-between mt-2">
              <span className="font-mono text-xs font-semibold text-[#8A94FF]">฿{product.price}</span>
              <span className="text-[10px] text-[#8C929C]">รอ ~{product.prep}</span>
            </div>
          </button>
        ))}
      </div>

      <div className="rounded-lg bg-[#08090A] border border-white/[0.08] p-4 space-y-3">
        {cart.length > 0 ? (
          <>
            <div className="space-y-2">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#D0D6E0]">{item.name}</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, -1)}
                      className="w-6 h-6 rounded bg-white/[0.05] border border-white/[0.1] flex items-center justify-center text-[#D0D6E0] hover:bg-white/[0.1]"
                      aria-label="ลดจำนวน"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="font-mono font-semibold w-4 text-center text-[#F7F8F8]">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, 1)}
                      className="w-6 h-6 rounded bg-white/[0.05] border border-white/[0.1] flex items-center justify-center text-[#D0D6E0] hover:bg-white/[0.1]"
                      aria-label="เพิ่มจำนวน"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <span className="font-mono font-semibold text-[#F7F8F8] w-12 text-right">
                      ฿{item.price * item.qty}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-white/[0.07] flex items-center justify-between">
              <div>
                <p className="text-[11px] text-[#8C929C]">ยอดชำระสุทธิ</p>
                <p className="font-mono text-lg font-semibold text-[#F7F8F8]">฿{total.toLocaleString()}</p>
              </div>
              <button
                type="button"
                onClick={handleTapNfc}
                disabled={payState === 'scanning'}
                className="h-9 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <CreditCard className="w-3.5 h-3.5" />
                <span>{payState === 'scanning' ? 'กำลังอ่านบัตร NFC...' : 'แตะบัตร NFC ชำระเงิน'}</span>
              </button>
            </div>
          </>
        ) : (
          <p className="text-xs text-[#8C929C] text-center py-1">
            เลือกเมนูอาหารหรือเครื่องดื่มด้านบนเพื่อจำลองการสั่งซื้อที่ตู้ Kiosk
          </p>
        )}

        {payState === 'insufficient' && (
          <div className="rounded-lg bg-rose-500/10 border border-rose-500/25 px-3 py-2 text-xs text-rose-300">
            วงเงินในบัตรไม่เพียงพอ กรุณากดเติมวงเงินจำลองหรือลดรายการในตะกร้า
          </div>
        )}

        {payState === 'paid' && (
          <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/25 p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <div className="text-xs">
                <p className="font-semibold text-emerald-300">ชำระเงินผ่าน NFC สำเร็จและส่งเข้าครัวแล้ว</p>
                <p className="text-[#9DA3AE]">บันทึกยอดบัญชีอัตโนมัติใน 0.5 วินาที</p>
              </div>
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-[#0E1013] border border-emerald-500/30 text-center shrink-0">
              <div className="text-[10px] text-[#8C929C] flex items-center gap-1">
                <Receipt className="w-3 h-3" /> บัตรคิว
              </div>
              <div className="font-mono text-sm font-semibold text-[#F7F8F8]">#K-0{queueNumber}</div>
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
        const next = q.status === 'waiting' ? 'in_room' : 'done';
        return { ...q, status: next };
      })
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-1.5 p-1 rounded-lg bg-[#08090A] border border-white/[0.08]">
        <button
          type="button"
          onClick={() => setTab('booking')}
          className={`flex-1 py-2 px-3 rounded-md text-xs font-medium transition-colors ${
            tab === 'booking' ? 'bg-white/[0.1] text-[#F7F8F8]' : 'text-[#9DA3AE] hover:text-[#F7F8F8]'
          }`}
        >
          ฝั่งคนไข้ (LINE LIFF จองคิว)
        </button>
        <button
          type="button"
          onClick={() => setTab('desk')}
          className={`flex-1 py-2 px-3 rounded-md text-xs font-medium transition-colors ${
            tab === 'desk' ? 'bg-white/[0.1] text-[#F7F8F8]' : 'text-[#9DA3AE] hover:text-[#F7F8F8]'
          }`}
        >
          ฝั่งเคาน์เตอร์คลินิก ({queue.length} คิว)
        </button>
      </div>

      {tab === 'booking' ? (
        <form onSubmit={handleBook} className="space-y-3.5">
          <div>
            <label className="block text-xs font-medium text-[#D0D6E0] mb-1.5">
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
                        ? 'bg-white/[0.02] border-white/[0.05] text-[#8C929C] line-through'
                        : active
                        ? 'bg-[#5E6AD2] border-[#5E6AD2] text-white'
                        : 'bg-[#08090A] border-white/[0.1] text-[#D0D6E0] hover:border-[#5E6AD2]'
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
              <label htmlFor="demo-clinic-patient" className="block text-xs font-medium text-[#D0D6E0] mb-1">
                ชื่อผู้รับบริการ
              </label>
              <input
                id="demo-clinic-patient"
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="เช่น คุณสุภัทรา"
                className="w-full rounded-lg border border-white/[0.1] bg-[#08090A] px-3 py-2 text-base sm:text-xs text-[#F7F8F8] placeholder:text-[#8C929C] focus:border-[#5E6AD2] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="demo-clinic-treatment" className="block text-xs font-medium text-[#D0D6E0] mb-1">
                รายการหัตถการ
              </label>
              <select
                id="demo-clinic-treatment"
                value={treatment}
                onChange={(e) => setTreatment(e.target.value)}
                className="w-full rounded-lg border border-white/[0.1] bg-[#08090A] px-3 py-2 text-base sm:text-xs text-[#F7F8F8] focus:border-[#5E6AD2] focus:outline-none"
              >
                <option className="bg-[#0E1013]">ขูดหินปูนและตรวจสุขภาพฟัน</option>
                <option className="bg-[#0E1013]">ปรึกษาจัดฟันใส</option>
                <option className="bg-[#0E1013]">อุดฟัน / รักษาทั่วไป</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={allBooked}
            className="w-full h-10 rounded-lg bg-[#5E6AD2] hover:bg-[#6E7BF2] disabled:bg-white/[0.06] disabled:text-[#8C929C] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>
              {allBooked
                ? 'ช่วงเวลาว่างวันนี้ถูกจองครบแล้ว (กดดูที่แท็บเคาน์เตอร์คลินิก)'
                : `ยืนยันจองคิวเวลา ${selectedSlot} น. และตั้งเตือนผ่าน LINE`}
            </span>
          </button>

          {bookedToast && (
            <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/25 px-3.5 py-2.5 text-xs text-emerald-300 flex items-center justify-between">
              <span>จองคิวสำเร็จ! ส่งตารางเข้าบอร์ดเคาน์เตอร์คลินิกแล้ว</span>
              <button
                type="button"
                onClick={() => setTab('desk')}
                className="font-semibold underline text-emerald-200"
              >
                ดูบอร์ดคิว
              </button>
            </div>
          )}
        </form>
      ) : (
        <div className="space-y-2">
          {queue.map((q) => (
            <div
              key={q.id}
              className="p-3 rounded-lg bg-[#08090A] border border-white/[0.08] flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs font-semibold px-2 py-1 rounded bg-white/[0.06] text-[#F7F8F8]">
                  {q.time}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#F7F8F8] truncate">{q.patient}</p>
                  <p className="text-[11px] text-[#8C929C] truncate">{q.treatment}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                    q.status === 'done'
                      ? 'bg-emerald-500/15 text-emerald-400'
                      : q.status === 'in_room'
                      ? 'bg-[#5E6AD2]/20 text-[#9FA8FF]'
                      : 'bg-amber-500/15 text-amber-300'
                  }`}
                >
                  {q.status === 'done' ? 'เสร็จสิ้น' : q.status === 'in_room' ? 'กำลังตรวจ' : 'รอเข้าตรวจ'}
                </span>
                {q.status !== 'done' && (
                  <button
                    type="button"
                    onClick={() => advanceStatus(q.id)}
                    className="h-7 px-2.5 rounded-md bg-[#F7F8F8] hover:bg-white text-[#08090A] text-[11px] font-semibold transition-colors"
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
      <div className="flex gap-1.5 p-1 rounded-lg bg-[#08090A] border border-white/[0.08]">
        <button
          type="button"
          onClick={() => setMode('random')}
          className={`flex-1 py-2 px-3 rounded-md text-xs font-medium inline-flex items-center justify-center gap-1.5 ${
            mode === 'random' ? 'bg-white/[0.1] text-[#F7F8F8]' : 'text-[#9DA3AE] hover:text-[#F7F8F8]'
          }`}
        >
          <Shuffle className="w-3.5 h-3.5" />
          สุ่มผู้เรียนแบบไม่ซ้ำ
        </button>
        <button
          type="button"
          onClick={() => setMode('groups')}
          className={`flex-1 py-2 px-3 rounded-md text-xs font-medium inline-flex items-center justify-center gap-1.5 ${
            mode === 'groups' ? 'bg-white/[0.1] text-[#F7F8F8]' : 'text-[#9DA3AE] hover:text-[#F7F8F8]'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          แบ่งกลุ่ม Workshop อัตโนมัติ
        </button>
      </div>

      {mode === 'random' ? (
        <div className="space-y-3.5">
          <div className="rounded-lg bg-[#08090A] border border-white/[0.08] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-mono text-[#8C929C]">
                สุ่มแล้ว {pickedIds.length} / {students.length} คน (ไม่สุ่มซ้ำจนกว่าจะครบ)
              </p>
              <p className="text-base font-semibold mt-1 text-[#F7F8F8]">
                {currentPick ? `#${currentPick.id} ${currentPick.name}` : 'กดปุ่มเพื่อสุ่มผู้เรียนตอบคำถาม'}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {currentPick && (
                <button
                  type="button"
                  onClick={() => handleAddPoint(currentPick.id)}
                  className="h-8 px-3 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium"
                >
                  +1 คะแนน
                </button>
              )}
              <button
                type="button"
                onClick={handlePickRandom}
                className="h-8 px-3.5 rounded-md bg-[#5E6AD2] hover:bg-[#6E7BF2] text-white text-xs font-medium inline-flex items-center gap-1.5"
              >
                <Shuffle className="w-3.5 h-3.5" />
                สุ่มชื่อ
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
                  className={`px-3 py-2 rounded-lg border text-xs flex items-center justify-between ${
                    isCurrent
                      ? 'bg-[#5E6AD2]/15 border-[#5E6AD2]/50 text-[#F7F8F8] font-medium'
                      : isPicked
                      ? 'bg-white/[0.02] border-white/[0.05] text-[#8C929C]'
                      : 'bg-[#08090A] border-white/[0.08] text-[#D0D6E0]'
                  }`}
                >
                  <span className="truncate">
                    <span className="font-mono text-[10px] mr-1.5 text-[#8C929C]">{s.id}</span>
                    {s.name}
                  </span>
                  <span className="font-mono text-[11px] text-emerald-400 shrink-0 ml-1">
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
            <span className="text-xs font-medium text-[#D0D6E0]">เลือกจำนวนกลุ่ม:</span>
            <div className="flex gap-1.5">
              {[2, 3, 4].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => generateGroups(n)}
                  className={`px-3 py-1 rounded-md text-xs font-medium border ${
                    groupCount === n
                      ? 'bg-[#5E6AD2] border-[#5E6AD2] text-white'
                      : 'bg-[#08090A] border-white/[0.1] text-[#9DA3AE] hover:text-[#F7F8F8]'
                  }`}
                >
                  {n} กลุ่ม
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {groups.map((members, idx) => (
              <div key={idx} className="rounded-lg bg-[#08090A] border border-white/[0.08] p-3">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/[0.07] text-xs font-semibold text-[#F7F8F8]">
                  <span>กลุ่มที่ {idx + 1}</span>
                  <span className="font-mono text-[11px] text-[#8A94FF]">{members.length} คน</span>
                </div>
                <ul className="space-y-1.5 text-xs text-[#D0D6E0]">
                  {members.map((m) => (
                    <li key={m.id} className="flex items-center gap-1.5">
                      <UserCheck className="w-3 h-3 text-emerald-400 shrink-0" />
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
 * MODAL WRAPPER (Linear Obsidian)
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
      className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="live-demo-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-[#0E1013] text-[#F7F8F8] rounded-t-2xl sm:rounded-xl max-w-2xl w-full overflow-hidden shadow-2xl border-t sm:border border-white/[0.12] max-h-[92dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0B0C0E] px-5 sm:px-6 py-4 flex items-center justify-between gap-4 border-b border-white/[0.08] shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400">
              <Terminal className="w-3 h-3" />
              <span>INTERACTIVE LIVE DEMO</span>
            </div>
            <h3 id="live-demo-modal-title" className="font-semibold text-sm sm:text-[15px] truncate mt-0.5 text-[#F7F8F8]">
              {demoItem.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่างตัวอย่าง"
            className="p-1.5 rounded-lg text-[#9DA3AE] hover:text-[#F7F8F8] hover:bg-white/[0.06] transition-colors shrink-0"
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

        <div className="px-4 sm:px-6 py-3.5 bg-[#0B0C0E] border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <p className="text-xs text-[#9DA3AE]">
            ต้องการพัฒนาระบบลักษณะนี้ให้เข้ากับขั้นตอนงานของบริษัทคุณ?
          </p>
          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestQuote(demoItem.title);
            }}
            className="w-full sm:w-auto min-h-[42px] sm:min-h-0 sm:h-9 px-4 rounded-lg bg-[#F7F8F8] hover:bg-white text-[#08090A] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors shrink-0"
          >
            <span>ขอประเมินราคาระบบนี้ฟรี</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
