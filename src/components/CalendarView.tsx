import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, PenLine } from 'lucide-react';
import { DiaryEntry } from '../types/diary';

interface CalendarViewProps {
  entries: DiaryEntry[];
  todayDate: string;
  onSelectEntry: (entry: DiaryEntry) => void;
  onWriteForDate: (date: string) => void;
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function CalendarView({
  entries,
  todayDate,
  onSelectEntry,
  onWriteForDate,
}: CalendarViewProps) {
  const initialParts = todayDate.split('-').map(Number);
  const [viewYear, setViewYear] = useState(initialParts[0] || 2026);
  const [viewMonth, setViewMonth] = useState((initialParts[1] || 11) - 1);
  const [selectedDate, setSelectedDate] = useState(todayDate);

  const entriesByDate = useMemo(() => {
    const map = new Map<string, DiaryEntry[]>();
    for (const entry of entries) {
      const list = map.get(entry.date) ?? [];
      list.push(entry);
      map.set(entry.date, list);
    }
    return map;
  }, [entries]);

  const calendarDays = useMemo(() => {
    const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
    const totalDays = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<{ day: number | null; dateStr: string | null }> = [];

    for (let i = 0; i < firstDayOfWeek; i++) {
      cells.push({ day: null, dateStr: null });
    }
    for (let d = 1; d <= totalDays; d++) {
      const dateStr = `${viewYear}-${pad2(viewMonth + 1)}-${pad2(d)}`;
      cells.push({ day: d, dateStr });
    }
    return cells;
  }, [viewYear, viewMonth]);

  const monthPrefix = `${viewYear}-${pad2(viewMonth + 1)}`;

  const monthlyMetrics = useMemo(() => {
    const monthEntries = entries.filter((e) => e.date.startsWith(monthPrefix));
    const uniqueDays = new Set(monthEntries.map((e) => e.date)).size;

    const emotionCounts = new Map<string, number>();
    for (const e of entries) {
      emotionCounts.set(e.emotion, (emotionCounts.get(e.emotion) ?? 0) + 1);
    }
    let topEmotion = '—';
    let topCount = 0;
    for (const [emotion, count] of emotionCounts.entries()) {
      if (count > topCount) {
        topCount = count;
        topEmotion = emotion;
      }
    }

    const bookmarkedCount = entries.filter((e) => e.bookmarked).length;

    return {
      totalCount: entries.length,
      monthDays: uniqueDays,
      topEmotion,
      bookmarkedCount,
    };
  }, [entries, monthPrefix]);

  const selectedEntries = entriesByDate.get(selectedDate) ?? [];

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleGoToday = () => {
    const parts = todayDate.split('-').map(Number);
    setViewYear(parts[0]);
    setViewMonth(parts[1] - 1);
    setSelectedDate(todayDate);
  };

  const weekdays = ['일', '월', '화', '수', '목', '금', '토'];

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div>
        <h1 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight text-balance">
          마음 달력
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          하루의 감동이 머물렀던 날짜를 눌러 그때의 기록과 답장을 다시 펼쳐 보세요.
        </p>
      </div>

      {/* Balanced 2-Column Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Monthly Calendar Grid */}
        <div className="lg:col-span-7 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors duration-500">
          <div>
            <div className="flex items-center justify-between gap-4 pb-6 border-b border-[var(--border-subtle)]">
              <h2 className="font-mono-tabular text-lg font-semibold text-[var(--text-primary)]">
                {viewYear}년 {pad2(viewMonth + 1)}월
              </h2>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleGoToday}
                  className="px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] rounded-lg hover:bg-[var(--bg-surface-muted)] cursor-pointer min-h-[36px]"
                >
                  오늘
                </button>
                <button
                  type="button"
                  onClick={handlePrevMonth}
                  aria-label="이전 달"
                  className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] rounded-lg hover:bg-[var(--bg-surface-muted)] cursor-pointer min-w-[36px] min-h-[36px] flex items-center justify-center"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNextMonth}
                  aria-label="다음 달"
                  className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] rounded-lg hover:bg-[var(--bg-surface-muted)] cursor-pointer min-w-[36px] min-h-[36px] flex items-center justify-center"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1.5 pt-5 pb-2 text-center">
              {weekdays.map((dayName) => (
                <div
                  key={dayName}
                  className="text-xs font-medium text-[var(--text-muted)] py-1"
                >
                  {dayName}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1.5">
              {calendarDays.map((cell, idx) => {
                if (!cell.day || !cell.dateStr) {
                  return <div key={`empty-${idx}`} className="h-14" />;
                }

                const dayEntries = entriesByDate.get(cell.dateStr) ?? [];
                const hasEntries = dayEntries.length > 0;
                const isSelected = selectedDate === cell.dateStr;
                const isToday = todayDate === cell.dateStr;

                return (
                  <button
                    key={cell.dateStr}
                    type="button"
                    onClick={() => setSelectedDate(cell.dateStr!)}
                    aria-label={`${cell.dateStr}, 기록 ${dayEntries.length}건`}
                    className={`h-14 rounded-xl border flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[var(--accent-bg)] text-[var(--accent-text)] border-[var(--accent-bg)]'
                        : hasEntries
                          ? 'bg-[var(--bg-surface-muted)] text-[var(--text-primary)] border-[var(--border-strong)] hover:border-[var(--accent-ink)]'
                          : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-transparent hover:bg-[var(--bg-surface-muted)]/60 hover:border-[var(--border-subtle)]'
                    }`}
                  >
                    <span
                      className={`font-mono-tabular text-sm ${
                        isToday && !isSelected
                          ? 'font-bold text-[var(--accent-ink)]'
                          : 'font-medium'
                      }`}
                    >
                      {cell.day}
                    </span>
                    <span
                      className={`h-1 w-4 rounded-full ${
                        hasEntries
                          ? isSelected
                            ? 'bg-white/90'
                            : 'bg-[var(--accent-ink)]'
                          : 'bg-transparent'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Selected Date Entries */}
        <div className="lg:col-span-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6 transition-colors duration-500">
          <div className="space-y-5">
            <div className="pb-5 border-b border-[var(--border-subtle)] flex items-center justify-between gap-4">
              <div>
                <span className="text-xs text-[var(--text-muted)]">선택한 날짜</span>
                <h2 className="mt-1 font-mono-tabular text-lg font-semibold text-[var(--text-primary)]">
                  {selectedDate.replace(/-/g, '.')}
                </h2>
              </div>
              <span className="font-mono-tabular text-xs text-[var(--text-secondary)]">
                {selectedEntries.length}편의 기록
              </span>
            </div>

            {selectedEntries.length === 0 ? (
              <div className="py-10 text-center space-y-3">
                <p className="font-serif-editorial text-base font-bold text-[var(--text-primary)]">
                  이 날에는 아직 기록된 감동이 없습니다
                </p>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  뒤늦게 떠오른 고마움이나 따뜻한 기억이 있다면 지금 바로 채워 둘 수 있어요.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {selectedEntries.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => onSelectEntry(entry)}
                    className="w-full text-left p-4 rounded-xl bg-[var(--bg-surface-muted)]/60 border border-[var(--border-subtle)] hover:border-[var(--accent-ink)] transition-colors space-y-2 cursor-pointer"
                  >
                    <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                      <span>{entry.emotion}</span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.atmosphere}</span>
                    </div>
                    <h3 className="font-serif-editorial text-base font-bold text-[var(--text-primary)] line-clamp-1">
                      {entry.title}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                      {entry.content}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onWriteForDate(selectedDate)}
            className="w-full px-4 py-3 text-xs font-medium text-[var(--accent-text)] bg-[var(--accent-bg)] hover:bg-[var(--accent-hover)] rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer min-h-[44px]"
          >
            <PenLine className="w-4 h-4" />
            <span>이 날짜에 새로운 감동 쓰기</span>
          </button>
        </div>
      </div>

      {/* Full-Width 4-Column Summary Strip below the Hero Split */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-5 transition-colors duration-500">
          <div className="text-xs text-[var(--text-secondary)]">총 남긴 감동</div>
          <div className="mt-2 font-mono-tabular text-2xl font-semibold text-[var(--text-primary)]">
            {monthlyMetrics.totalCount}편
          </div>
        </div>
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-5 transition-colors duration-500">
          <div className="text-xs text-[var(--text-secondary)]">이 달의 기록일</div>
          <div className="mt-2 font-mono-tabular text-2xl font-semibold text-[var(--text-primary)]">
            {monthlyMetrics.monthDays}일
          </div>
        </div>
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-5 transition-colors duration-500">
          <div className="text-xs text-[var(--text-secondary)]">가장 자주 느낀 마음결</div>
          <div className="mt-2 font-serif-editorial text-xl font-bold text-[var(--text-primary)] truncate">
            {monthlyMetrics.topEmotion}
          </div>
        </div>
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-5 transition-colors duration-500">
          <div className="text-xs text-[var(--text-secondary)]">간직한 기억</div>
          <div className="mt-2 font-mono-tabular text-2xl font-semibold text-[var(--text-primary)]">
            {monthlyMetrics.bookmarkedCount}편
          </div>
        </div>
      </div>
    </section>
  );
}
