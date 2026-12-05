// Vercel Serverless Function: POST /api/notify-portal
// แจ้งเตือนเข้า Discord เมื่อลูกค้าฝากข้อความหรือแนบไฟล์ใหม่ใน Client Portal (/track)
// ใช้ DISCORD_PORTAL_WEBHOOK_URL หากตั้งแยกห้อง หรือใช้ DISCORD_LEADS_WEBHOOK_URL เป็นค่าสำรองอัตโนมัติ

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

  const webhookUrl = (
    process.env.DISCORD_PORTAL_WEBHOOK_URL ||
    process.env.DISCORD_LEADS_WEBHOOK_URL ||
    ''
  ).trim();

  if (!webhookUrl) {
    return res.status(200).json({ ok: true, notified: false, reason: 'webhook_not_configured' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};

    const projectId = sanitize(body.projectId, 40).toUpperCase();
    const projectName = sanitize(body.projectName, 180);
    const clientName = sanitize(body.clientName, 140) || 'ผู้ว่าจ้าง';
    const message = sanitize(body.message, 1000) || 'แนบไฟล์เอกสารเพิ่มเติม';
    const attachmentName = sanitize(body.attachmentName, 180);

    if (!projectId) {
      return res.status(400).json({ ok: false, error: 'Missing projectId' });
    }

    const quotedMsg = message
      .split(/\r?\n/)
      .map((line) => `> ${line || ' '}`)
      .join('\n');

    const lines = [
      '**ข้อมูลโครงการ**',
      `• รหัสโครงการ: \`${projectId}\``,
      projectName ? `• ชื่อโครงการ: **${projectName}**` : null,
      `• ผู้ส่งข้อความ: **${clientName}**`,
      '',
      '**ข้อความจากลูกค้า**',
      quotedMsg,
      attachmentName ? `\n• ไฟล์แนบ: \`${attachmentName.replace(/`/g, '')}\`` : null,
      '',
      '**[เปิดตอบกลับลูกค้าในหน้า Admin →](https://www.sahaitech.com/admin)**',
    ].filter((line) => line !== null);

    const discordPayload = {
      username: 'SahaiTech Client Portal',
      embeds: [
        {
          author: { name: 'SahaiTech · Client Portal Message' },
          title: `ข้อความใหม่จากลูกค้า — #${projectId}`,
          url: 'https://www.sahaitech.com/admin',
          color: 0x10b981,
          description: lines.join('\n'),
          footer: { text: 'SahaiTech Client Portal' },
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
