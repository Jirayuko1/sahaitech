import React, { useState, useEffect } from 'react';
import {
  Search,
  RefreshCw,
  Download,
  Phone,
  Copy,
  Check,
  Trash2,
  Save,
  Clock,
  Inbox,
  Loader2,
  MailOpen,
  Mail,
  FileText,
  Tag,
  Wallet,
  AlertCircle,
  FolderPlus,
} from 'lucide-react';
import {
  LEAD_STATUS_OPTIONS,
  LEAD_SOURCE_LABELS,
  getStatusMeta,
  updateAdminLead,
  deleteAdminLead,
  exportLeadsToCsv,
} from '../services/leadsService';

function formatThaiDateTime(iso) {
  if (!iso) return '-';
  try {
    return new Date(iso).toLocaleString('th-TH', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return iso;
  }
}

function extractPhoneHref(contactText) {
  const digits = String(contactText || '').replace(/[^0-9+]/g, '');
  if (digits.length >= 9 && digits.length <= 13 && (digits.startsWith('0') || digits.startsWith('+66'))) {
    return `tel:${digits}`;
  }
  return null;
}

export function AdminLeadsPanel({
  leads = [],
  loading = false,
  error = '',
  initialSelectedLeadId = null,
  onReload,
  onLeadsChange,
  onCreatePortalFromLead,
  onNotify,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(initialSelectedLeadId);
  const [notesDraft, setNotesDraft] = useState('');
  const [savingNotes, setSavingNotes] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (initialSelectedLeadId) {
      setSelectedId(initialSelectedLeadId);
    }
  }, [initialSelectedLeadId]);

  const filteredLeads = leads.filter((lead) => {
    if (statusFilter !== 'all' && lead.status !== statusFilter) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      lead.fullName.toLowerCase().includes(q) ||
      lead.contactInfo.toLowerCase().includes(q) ||
      lead.systemType.toLowerCase().includes(q) ||
      lead.details.toLowerCase().includes(q) ||
      lead.adminNotes.toLowerCase().includes(q)
    );
  });

  const selectedLead =
    filteredLeads.find((l) => l.id === selectedId) ||
    leads.find((l) => l.id === selectedId) ||
    filteredLeads[0] ||
    null;

  useEffect(() => {
    if (selectedLead) {
      setNotesDraft(selectedLead.adminNotes || '');
    } else {
      setNotesDraft('');
    }
  }, [selectedLead?.id]);

  const handleSelectLead = async (lead) => {
    setSelectedId(lead.id);
    if (!lead.isRead) {
      try {
        const updated = await updateAdminLead(lead.id, { isRead: true });
        onLeadsChange?.((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
      } catch {
        // Ignore silent read update error
      }
    }
  };

  const handleStatusChange = async (lead, nextStatus) => {
    setUpdatingStatus(true);
    try {
      const updated = await updateAdminLead(lead.id, {
        status: nextStatus,
        isRead: true,
      });
      onLeadsChange?.((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
      onNotify?.('success', `อัปเดตสถานะเป็น "${getStatusMeta(nextStatus).label}" แล้ว`);
    } catch (err) {
      onNotify?.('error', `อัปเดตสถานะไม่สำเร็จ: ${err.message}`);
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleToggleRead = async (lead) => {
    try {
      const updated = await updateAdminLead(lead.id, { isRead: !lead.isRead });
      onLeadsChange?.((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
    } catch (err) {
      onNotify?.('error', `อัปเดตสถานะการอ่านไม่สำเร็จ: ${err.message}`);
    }
  };

  const handleSaveNotes = async (lead) => {
    setSavingNotes(true);
    try {
      const updated = await updateAdminLead(lead.id, {
        adminNotes: notesDraft,
        isRead: true,
      });
      onLeadsChange?.((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
      onNotify?.('success', 'บันทึกโน้ตทีมงานเรียบร้อยแล้ว');
    } catch (err) {
      onNotify?.('error', `บันทึกโน้ตไม่สำเร็จ: ${err.message}`);
    } finally {
      setSavingNotes(false);
    }
  };

  const handleCopyContact = async (lead) => {
    try {
      await navigator.clipboard.writeText(lead.contactInfo);
      setCopiedId(lead.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      onNotify?.('error', 'ไม่สามารถคัดลอกข้อความได้');
    }
  };

  const handleConfirmDelete = async () => {
    if (!pendingDelete) return;
    setDeleting(true);
    try {
      await deleteAdminLead(pendingDelete.id);
      onLeadsChange?.((prev) => prev.filter((item) => item.id !== pendingDelete.id));
      if (selectedId === pendingDelete.id) setSelectedId(null);
      onNotify?.('success', `ลบรายการของ "${pendingDelete.fullName}" เรียบร้อยแล้ว`);
      setPendingDelete(null);
    } catch (err) {
      onNotify?.('error', `ลบรายการไม่สำเร็จ: ${err.message}`);
    } finally {
      setDeleting(false);
    }
  };

  const unreadCount = leads.filter((l) => !l.isRead).length;
  const activeCount = leads.filter((l) => l.status === 'contacted' || l.status === 'quoted').length;
  const wonCount = leads.filter((l) => l.status === 'won').length;

  return (
    <div className="space-y-5">
      {/* Missing Table Helpful Notice */}
      {error && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-900">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold">ยังไม่สามารถโหลดตารางใบเสนอราคาได้</p>
            <p className="text-amber-800 leading-relaxed">
              หากยังไม่ได้สร้างตาราง <code className="font-mono font-semibold">quote_leads</code>{' '}
              ให้นำไฟล์ <code className="font-mono font-semibold">supabase/phase1_leads.sql</code>{' '}
              ไปกด Run ใน Supabase SQL Editor ก่อนค่ะ ({error})
            </p>
          </div>
        </div>
      )}

      {/* Pipeline Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-xl bg-white border border-[#E5E5E5] p-4">
          <p className="text-[11px] font-medium text-[#666666]">คำขอทั้งหมด</p>
          <p className="font-mono text-2xl font-bold text-[#161616] mt-1">{leads.length}</p>
        </div>
        <div className="rounded-xl bg-white border border-[#E5E5E5] p-4">
          <p className="text-[11px] font-medium text-[#2563EB]">ยังไม่อ่าน / ใหม่</p>
          <p className="font-mono text-2xl font-bold text-[#2563EB] mt-1">{unreadCount}</p>
        </div>
        <div className="rounded-xl bg-white border border-[#E5E5E5] p-4">
          <p className="text-[11px] font-medium text-amber-700">กำลังคุย / ส่งราคาแล้ว</p>
          <p className="font-mono text-2xl font-bold text-amber-600 mt-1">{activeCount}</p>
        </div>
        <div className="rounded-xl bg-white border border-[#E5E5E5] p-4">
          <p className="text-[11px] font-medium text-emerald-700">ปิดการขายแล้ว</p>
          <p className="font-mono text-2xl font-bold text-emerald-600 mt-1">{wonCount}</p>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#878787] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ค้นหาชื่อลูกค้า, เบอร์โทร, LINE หรือบรีฟ..."
            className="w-full rounded-lg border border-[#D4D4D4] bg-white pl-10 pr-4 py-2.5 text-sm text-[#161616] placeholder:text-[#878787] focus:border-[#161616] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={filteredLeads.length === 0}
            onClick={() => exportLeadsToCsv(filteredLeads)}
            className="h-9 px-3.5 rounded-lg bg-[#161616] hover:bg-[#2563EB] disabled:bg-[#CCCCCC] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>ส่งออก CSV ({filteredLeads.length})</span>
          </button>

          <button
            type="button"
            onClick={onReload}
            disabled={loading}
            className="h-9 px-3 rounded-lg border border-[#D4D4D4] hover:border-[#161616] bg-white text-[#505050] hover:text-[#161616] text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>รีเฟรช</span>
          </button>
        </div>
      </div>

      {/* Status Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto thin-scroll pb-1">
        <button
          type="button"
          onClick={() => setStatusFilter('all')}
          className={`shrink-0 h-8 px-3 rounded-lg text-xs font-semibold border transition-colors ${
            statusFilter === 'all'
              ? 'bg-[#161616] border-[#161616] text-white'
              : 'bg-white border-[#D4D4D4] text-[#505050] hover:border-[#161616]'
          }`}
        >
          ทั้งหมด ({leads.length})
        </button>
        {LEAD_STATUS_OPTIONS.map((opt) => {
          const count = leads.filter((l) => l.status === opt.value).length;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => setStatusFilter(opt.value)}
              className={`shrink-0 h-8 px-3 rounded-lg text-xs font-semibold border transition-colors inline-flex items-center gap-1.5 ${
                statusFilter === opt.value
                  ? 'bg-[#161616] border-[#161616] text-white'
                  : 'bg-white border-[#D4D4D4] text-[#505050] hover:border-[#161616]'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${opt.dotClass}`} />
              <span>
                {opt.label} ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Master-Detail Split */}
      {loading && leads.length === 0 ? (
        <div className="rounded-2xl bg-white border border-[#E5E5E5] p-12 flex items-center justify-center gap-2.5 text-sm text-[#666666]">
          <Loader2 className="w-5 h-5 animate-spin text-[#2563EB]" />
          <span>กำลังโหลดรายการใบเสนอราคา...</span>
        </div>
      ) : filteredLeads.length === 0 ? (
        <div className="rounded-2xl bg-white border border-[#E5E5E5] p-10 text-center space-y-2.5">
          <div className="w-12 h-12 rounded-xl bg-[#F5F5F5] border border-[#E5E5E5] text-[#161616] flex items-center justify-center mx-auto">
            <Inbox className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-[#161616]">
            {leads.length === 0 ? 'ยังไม่มีคำขอใบเสนอราคาเข้ามา' : 'ไม่พบรายการที่ตรงกับเงื่อนไข'}
          </h3>
          <p className="text-xs sm:text-sm text-[#666666] max-w-md mx-auto">
            เมื่อลูกค้ากรอกฟอร์มขอใบเสนอราคาบนหน้าเว็บ รายการจะมาแสดงที่นี่และเด้งแจ้งเตือนเข้า Discord ทันทีค่ะ
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left 5 Cols: Lead List */}
          <div className="lg:col-span-5 space-y-2.5">
            {filteredLeads.map((lead) => {
              const statusMeta = getStatusMeta(lead.status);
              const active = selectedLead?.id === lead.id;

              return (
                <button
                  key={lead.id}
                  type="button"
                  onClick={() => handleSelectLead(lead)}
                  className={`w-full text-left rounded-xl p-4 border transition-all ${
                    active
                      ? 'bg-white border-[#161616] ring-1 ring-[#161616] shadow-sm'
                      : 'bg-white border-[#E5E5E5] hover:border-[#B9B9B9]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      {!lead.isRead && (
                        <span
                          aria-label="ยังไม่อ่าน"
                          className="w-2 h-2 rounded-full bg-[#2563EB] shrink-0"
                        />
                      )}
                      <p className="text-sm font-bold text-[#161616] truncate">
                        {lead.fullName}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${statusMeta.badgeClass}`}
                    >
                      {statusMeta.label}
                    </span>
                  </div>

                  <p className="font-mono text-xs text-[#505050] mt-1 truncate">
                    {lead.contactInfo}
                  </p>

                  <p className="text-xs text-[#666666] mt-1.5 line-clamp-1">
                    {lead.systemType} · {lead.budget}
                  </p>

                  <div className="mt-2.5 pt-2 border-t border-[#F0F0F0] flex items-center justify-between gap-2 text-[11px] text-[#878787]">
                    <span className="truncate">
                      {LEAD_SOURCE_LABELS[lead.source] || lead.source}
                    </span>
                    <span className="font-mono shrink-0">{formatThaiDateTime(lead.createdAt)}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right 7 Cols: Selected Lead Details */}
          {selectedLead && (
            <div className="lg:col-span-7 lg:sticky lg:top-6 rounded-2xl bg-white border border-[#E5E5E5] overflow-hidden shadow-xs">
              {/* Lead Detail Header */}
              <div className="px-5 sm:px-6 py-4 bg-[#161616] text-white flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base sm:text-lg font-bold text-white truncate">
                      {selectedLead.fullName}
                    </h3>
                    {!selectedLead.isRead && (
                      <span className="px-2 py-0.5 rounded-full bg-[#2563EB] text-[10px] font-semibold text-white">
                        ใหม่
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-mono text-[#A3A3A3] inline-flex items-center gap-1.5 mt-0.5">
                    <Clock className="w-3 h-3" />
                    <span>{formatThaiDateTime(selectedLead.createdAt)}</span>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    aria-label="เปลี่ยนสถานะ Lead"
                    disabled={updatingStatus}
                    value={selectedLead.status}
                    onChange={(e) => handleStatusChange(selectedLead, e.target.value)}
                    className="h-9 rounded-lg bg-[#252525] border border-white/20 px-3 text-xs font-semibold text-white focus:border-white focus:outline-none"
                  >
                    {LEAD_STATUS_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value} className="bg-[#161616]">
                        สถานะ: {opt.label}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => handleToggleRead(selectedLead)}
                    title={selectedLead.isRead ? 'ทำเครื่องหมายว่ายังไม่อ่าน' : 'ทำเครื่องหมายว่าอ่านแล้ว'}
                    className="w-9 h-9 rounded-lg bg-white/[0.08] hover:bg-white/[0.16] text-white inline-flex items-center justify-center transition-colors"
                  >
                    {selectedLead.isRead ? (
                      <Mail className="w-4 h-4" />
                    ) : (
                      <MailOpen className="w-4 h-4 text-blue-400" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setPendingDelete(selectedLead)}
                    aria-label="ลบรายการนี้"
                    className="w-9 h-9 rounded-lg bg-white/[0.08] hover:bg-rose-600 text-rose-300 hover:text-white inline-flex items-center justify-center transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Lead Detail Body */}
              <div className="p-5 sm:p-6 space-y-5">
                {/* Contact Quick Action Box */}
                <div className="rounded-xl bg-[#F5F5F5] border border-[#E5E5E5] p-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold text-[#666666]">
                      ช่องทางติดต่อ (เบอร์โทร / LINE ID)
                    </p>
                    <p className="font-mono text-base font-bold text-[#161616] mt-0.5">
                      {selectedLead.contactInfo}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopyContact(selectedLead)}
                      className="h-9 px-3 rounded-lg bg-white hover:bg-[#161616] text-[#161616] hover:text-white border border-[#D4D4D4] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                    >
                      {copiedId === selectedLead.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                          <span>คัดลอกแล้ว</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>คัดลอก</span>
                        </>
                      )}
                    </button>

                    {extractPhoneHref(selectedLead.contactInfo) && (
                      <a
                        href={extractPhoneHref(selectedLead.contactInfo)}
                        className="h-9 px-3.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>โทรออก</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Metadata Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-xl border border-[#EBEBEB] p-3.5">
                    <p className="text-[11px] text-[#878787] inline-flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      <span>ประเภทระบบ</span>
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[#161616] mt-1">
                      {selectedLead.systemType || '-'}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#EBEBEB] p-3.5">
                    <p className="text-[11px] text-[#878787] inline-flex items-center gap-1">
                      <Wallet className="w-3 h-3" />
                      <span>งบประมาณ</span>
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[#161616] mt-1">
                      {selectedLead.budget || '-'}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#EBEBEB] p-3.5">
                    <p className="text-[11px] text-[#878787] inline-flex items-center gap-1">
                      <FileText className="w-3 h-3" />
                      <span>ที่มาของ Lead</span>
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[#161616] mt-1">
                      {LEAD_SOURCE_LABELS[selectedLead.source] || selectedLead.source}
                    </p>
                  </div>
                </div>

                {/* Full Brief */}
                <div className="space-y-2">
                  <p className="text-xs font-bold text-[#161616]">รายละเอียดโปรเจกต์ที่ลูกค้าแจ้ง</p>
                  <div className="rounded-xl bg-[#FAFAFA] border border-[#EBEBEB] p-4 text-sm text-[#161616] whitespace-pre-wrap leading-relaxed">
                    {selectedLead.details}
                  </div>
                </div>

                {/* Admin Internal Notes */}
                <div className="pt-4 border-t border-[#EBEBEB] space-y-2.5">
                  <label
                    htmlFor="lead-admin-notes"
                    className="block text-xs font-bold text-[#161616]"
                  >
                    โน้ตภายในทีม (ลูกค้าจะไม่เห็นข้อความนี้)
                  </label>
                  <textarea
                    id="lead-admin-notes"
                    rows={3}
                    value={notesDraft}
                    onChange={(e) => setNotesDraft(e.target.value)}
                    placeholder="เช่น โทรคุยแล้ว นัดส่งใบเสนอราคาวันจันทร์ 10:00 น. / ขอเพิ่มโมดูลออกใบกำกับภาษี..."
                    className="w-full rounded-xl border border-[#D4D4D4] bg-white px-3.5 py-2.5 text-sm text-[#161616] placeholder:text-[#878787] focus:border-[#2563EB] focus:outline-none"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    {onCreatePortalFromLead && (
                      <button
                        type="button"
                        onClick={() => onCreatePortalFromLead(selectedLead)}
                        className="h-9 px-3.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                      >
                        <FolderPlus className="w-3.5 h-3.5" />
                        <span>สร้างห้องติดตามงานจาก Lead นี้</span>
                      </button>
                    )}

                    <button
                      type="button"
                      disabled={savingNotes || notesDraft === (selectedLead.adminNotes || '')}
                      onClick={() => handleSaveNotes(selectedLead)}
                      className="h-9 px-4 rounded-lg bg-[#161616] hover:bg-[#2563EB] disabled:bg-[#CCCCCC] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ml-auto"
                    >
                      {savingNotes ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>กำลังบันทึก...</span>
                        </>
                      ) : (
                        <>
                          <Save className="w-3.5 h-3.5" />
                          <span>บันทึกโน้ต</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {pendingDelete && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setPendingDelete(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-md w-full p-6 space-y-5 shadow-2xl border border-[#E5E5E5]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-[#161616]">ยืนยันการลบใบเสนอราคา</h3>
              <p className="text-xs sm:text-sm text-[#505050] leading-relaxed">
                ต้องการลบรายการของ <strong className="text-[#161616]">{pendingDelete.fullName}</strong> ออกจากระบบใช่หรือไม่?
              </p>
            </div>
            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setPendingDelete(null)}
                className="h-10 px-4 rounded-lg border border-[#D4D4D4] text-xs font-semibold text-[#161616]"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="h-10 px-4 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                {deleting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>กำลังลบ...</span>
                  </>
                ) : (
                  <>
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>ลบรายการถาวร</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
