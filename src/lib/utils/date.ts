import { format, startOfWeek, endOfWeek, startOfMonth, endOfMonth, eachDayOfInterval, subDays } from 'date-fns';

export function formatDate(date: Date): string {
    return format(date, 'yyyy-MM-dd');
}

export function getWeekRange(date: Date = new Date()) {
    return {
        start: startOfWeek(date, { weekStartsOn: 1 }),
        end: endOfWeek(date, { weekStartsOn: 1 }),
    };
}

export function getMonthRange(date: Date = new Date()) {
    return {
        start: startOfMonth(date),
        end: endOfMonth(date),
    };
}

export function getLastNDays(n: number): string[] {
    const days = eachDayOfInterval({
        start: subDays(new Date(), n - 1),
        end: new Date(),
    });
    return days.map(formatDate);
}

export function getToday(): string {
    return formatDate(new Date());
}