// Vercel Serverless Function: POST /api/notify-lead
// ส่งแจ้งเตือนใบเสนอราคาใหม่เข้าห้อง Discord โดยซ่อน Webhook URL ไว้ฝั่ง Server เท่านั้น

const SOURCE_LABELS = {
  contact_form: 'ฟอร์มติดต่อหน้าหลัก',
  package_card: 'ปุ่มเลือกแพ็กเกจราคา',
  project_estimator: 'เครื่องคำนวณงบ 15 วินาที',
  case_study: 'หน้าตัวอย่างผลงาน',
  quick_brief: 'ปุ่มโจทย์ด่วนในฟอร์ม',
};

function sanitize(value, maxLen = 500) {
  return String(value || '')
    .trim()
    .slice(0, maxLen);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const webhookUrl = (process.env.DISCORD_LEADS_WEBHOOK_URL || '').trim();
  if (!webhookUrl) {
    return res.status(200).json({ ok: true, notified: false, reason: 'webhook_not_configured' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};

    // Silent honeypot check for automated bots
    if (body.website && String(body.website).trim() !== '') {
      return res.status(200).json({ ok: true, notified: false });
    }

    const fullName = sanitize(body.fullName, 160);
    const contactInfo = sanitize(body.contactInfo, 160);
    const systemType = sanitize(body.systemType, 180) || 'ไม่ระบุ';
    const budget = sanitize(body.budget, 120) || 'ไม่ระบุ';
    const details =
      sanitize(body.details, 1000) || 'ต้องการปรึกษาและให้ทีมช่วยวางโครงสร้างเบื้องต้น';
    const sourceKey = sanitize(body.source, 60);
    const sourceLabel = SOURCE_LABELS[sourceKey] || 'เว็บไซต์ sahaitech.com';

    if (!fullName || !contactInfo) {
      return res.status(400).json({ ok: false, error: 'Missing required lead fields' });
    }

    const thaiTime = new Date().toLocaleString('th-TH', {
      timeZone: 'Asia/Bangkok',
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    const discordPayload = {
      username: 'SahaiTech Leads',
      embeds: [
        {
          title: 'มีคำขอใบเสนอราคาใหม่จากหน้าเว็บ!',
          url: 'https://www.sahaitech.com/admin',
          color: 0x2563eb,
          fields: [
            { name: 'ชื่อ-นามสกุล / บริษัท', value: fullName, inline: true },
            { name: 'เบอร์โทร / LINE ID', value: `\`${contactInfo}\``, inline: true },
            { name: 'ประเภทระบบที่สนใจ', value: systemType, inline: false },
            { name: 'งบประมาณโดยประมาณ', value: budget, inline: true },
            { name: 'ที่มาของ Lead', value: sourceLabel, inline: true },
            { name: 'รายละเอียดโปรเจกต์', value: details, inline: false },
          ],
          footer: {
            text: `SahaiTech CRM • ${thaiTime} • เปิดจัดการได้ที่ sahaitech.com/admin`,
          },
          timestamp: new Date().toISOString(),
        },
      ],
    };

    const discordRes = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(discordPayload),
    });

    if (!discordRes.ok) {
      const errText = await discordRes.text().catch(() => '');
      return res.status(502).json({
        ok: false,
        notified: false,
        error: `Discord webhook returned ${discordRes.status}: ${errText.slice(0, 120)}`,
      });
    }

    return res.status(200).json({ ok: true, notified: true });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      notified: false,
      error: err?.message || 'Unexpected notification error',
    });
  }
}
