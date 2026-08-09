import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
    let payload: Record<string, unknown> = {};
    try {
        payload = await req.json();
    } catch {
        // ignore malformed body
    }

    const rawIp =
        req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
        req.headers.get('x-real-ip') ||
        req.headers.get('cf-connecting-ip') ||
        '';

    // Anonymize: IPv4 → zero the last octet, IPv6 → keep first 3 groups only.
    const anonymizeIp = (ip: string): string => {
        if (!ip) return 'unknown';
        if (ip.includes('.')) {
            const parts = ip.split('.');
            if (parts.length === 4) return `${parts[0]}.${parts[1]}.${parts[2]}.0`;
            return 'unknown';
        }
        if (ip.includes(':')) {
            const groups = ip.split(':').filter(Boolean).slice(0, 3);
            return groups.length ? groups.join(':') + '::' : 'unknown';
        }
        return 'unknown';
    };

    const entry = {
        ...payload,
        ipAnonymized: anonymizeIp(rawIp),
        serverReceivedAt: new Date().toISOString(),
        userAgentHeader: req.headers.get('user-agent') || 'unknown'
    };

    // Server console — visible in `npm run dev` output and in Vercel Logs when deployed
    console.log('[BUG CAUGHT]', JSON.stringify(entry, null, 2));

    // Local file log — works during local dev; silently skipped in serverless (read-only FS)
    try {
        const logPath = path.join(process.cwd(), 'bug-log.jsonl');
        await fs.appendFile(logPath, JSON.stringify(entry) + '\n', 'utf8');
    } catch {
        // ignored intentionally
    }

    return NextResponse.json({ ok: true });
}
