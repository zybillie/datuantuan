const CHINA_TZ = 'Asia/Shanghai'

function chinaParts(date: Date = new Date()): Record<string, string> {
    const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: CHINA_TZ,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hourCycle: 'h23',
    }).formatToParts(date)
    const map: Record<string, string> = {}
    for (const part of parts) {
        if (part.type !== 'literal') map[part.type] = part.value
    }
    return map
}

/** Asia/Shanghai calendar date: YYYY-MM-DD */
export function formatChinaDate(date: Date = new Date()): string {
    const p = chinaParts(date)
    return `${p.year}-${p.month}-${p.day}`
}

/** Asia/Shanghai datetime: YYYY-MM-DD HH:mm:ss */
export function formatChinaDateTime(date: Date = new Date()): string {
    const p = chinaParts(date)
    return `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}:${p.second}`
}

/** Asia/Shanghai datetime to the minute: YYYY-MM-DD HH:mm */
export function formatChinaDateTimeMinute(date: Date = new Date()): string {
    const p = chinaParts(date)
    return `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}`
}

/**
 * Inclusive UTC+8 date range covering today and the previous `days` calendar days.
 * `chinaDateRangeDaysAgo(0)` is today only; `chinaDateRangeDaysAgo(6)` is the last 7 days.
 */
export function chinaDateRangeDaysAgo(days: number, now: Date = new Date()): [string, string] {
    const safeDays = Number.isFinite(days) ? Math.max(0, Math.floor(days)) : 0
    const end = formatChinaDate(now)
    const startInstant = new Date(now.getTime() - safeDays * 24 * 60 * 60 * 1000)
    return [formatChinaDate(startInstant), end]
}

/** Inclusive Asia/Shanghai month range for YYYY-MM. */
export function chinaMonthRange(yearMonth: string): [string, string] {
    const matched = /^(\d{4})-(\d{2})$/.exec(String(yearMonth || '').trim())
    if (!matched) {
        const today = formatChinaDate()
        return chinaMonthRange(today.slice(0, 7))
    }
    const year = Number(matched[1])
    const month = Number(matched[2])
    const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate()
    const mm = String(month).padStart(2, '0')
    return [`${year}-${mm}-01`, `${year}-${mm}-${String(lastDay).padStart(2, '0')}`]
}

export function chinaYesterday(now: Date = new Date()): string {
    return chinaDateRangeDaysAgo(1, now)[0]
}

const CSV_FORMULA_PREFIX = /^[=+\-@\t\r]/

/**
 * Neutralize spreadsheet formula injection, then apply RFC-4180 quoting.
 */
export function escapeCsvCell(value: unknown): string {
    const raw = String(value ?? '')
    const trimmed = raw.trim()
    const neutralized = CSV_FORMULA_PREFIX.test(trimmed) ? `'${raw}` : raw
    return `"${neutralized.replace(/"/g, '""')}"`
}
