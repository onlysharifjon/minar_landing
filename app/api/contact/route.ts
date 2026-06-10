import { NextRequest, NextResponse } from 'next/server'

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN
const CHAT_ID   = process.env.TELEGRAM_CHAT_ID

export async function POST(req: NextRequest) {
  try {
    const { name, phone, course, age } = await req.json()

    if (!name?.trim() || !phone?.trim()) {
      return NextResponse.json({ error: 'Ism va telefon majburiy' }, { status: 400 })
    }

    const text = [
      '🎓 *Yangi ariza — Minar Academy*',
      '',
      `👤 *Ism:* ${name}`,
      `📞 *Telefon:* ${phone}`,
      `📚 *Kurs:* ${course || "Ko'rsatilmagan"}`,
      `🔢 *Yosh guruhi:* ${age || "Ko'rsatilmagan"}`,
      '',
      `🕐 *Vaqt:* ${new Date().toLocaleString('uz-UZ', { timeZone: 'Asia/Tashkent' })}`,
    ].join('\n')

    if (BOT_TOKEN && CHAT_ID) {
      const res = await fetch(
        `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chat_id: CHAT_ID, text, parse_mode: 'Markdown' }),
        }
      )
      if (!res.ok) {
        console.error('Telegram error:', await res.text())
      }
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Contact API error:', err)
    return NextResponse.json({ error: 'Server xatosi' }, { status: 500 })
  }
}
