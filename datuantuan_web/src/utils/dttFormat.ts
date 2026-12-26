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

/** Asia/Shanghai calendar month: YYYY-MM */
export function formatChinaMonth(date: Date = new Date()): string {
    return formatChinaDate(date).slice(0, 7)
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

/** Inclusive UTC+8 datetime range covering today and the previous `days` calendar days. */
export function chinaDateTimeRangeDaysAgo(days: number, now: Date = new Date()): [string, string] {
    const [start, end] = chinaDateRangeDaysAgo(days, now)
    return [`${start} 00:00:00`, `${end} 23:59:59`]
}

/** Inclusive UTC+8 datetime range for the current calendar day. */
export function chinaTodayDateTimeRange(now: Date = new Date()): [string, string] {
    return chinaDateTimeRangeDaysAgo(0, now)
}

/** Last `count` UTC+8 calendar dates, oldest first, ending today. */
export function chinaLastNDates(count: number, now: Date = new Date()): string[] {
    const safeCount = Number.isFinite(count) ? Math.max(1, Math.floor(count)) : 1
    const dates: string[] = []
    for (let i = safeCount - 1; i >= 0; i--) {
        dates.push(chinaDateRangeDaysAgo(i, now)[0])
    }
    return dates
}

/** First and last calendar dates of a YYYY-MM month in UTC+8. */
export function chinaMonthDateRange(month: string): [string, string] {
    const match = /^(\d{4})-(\d{2})$/.exec(String(month || '').trim())
    const resolved = match ? `${match[1]}-${match[2]}` : formatChinaMonth()
    const year = Number(resolved.slice(0, 4))
    const mon = Number(resolved.slice(5, 7))
    const lastDay = new Date(year, mon, 0).getDate()
    return [`${resolved}-01`, `${resolved}-${String(lastDay).padStart(2, '0')}`]
}

/** Inclusive Asia/Shanghai month range for YYYY-MM. */
export function chinaMonthRange(yearMonth: string): [string, string] {
    return chinaMonthDateRange(yearMonth)
}

export function chinaYesterday(now: Date = new Date()): string {
    return chinaDateRangeDaysAgo(1, now)[0]
}

/** UTC+8 datetime `days` after `now`. */
export function chinaDateTimeAfterDays(days: number, now: Date = new Date()): string {
    const safeDays = Number.isFinite(days) ? Math.floor(days) : 0
    return formatChinaDateTime(new Date(now.getTime() + safeDays * 24 * 60 * 60 * 1000))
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
