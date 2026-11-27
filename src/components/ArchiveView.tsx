import { useMemo, useState } from 'react';
import { Bookmark, Search, X } from 'lucide-react';
import { EMOTION_OPTIONS } from '../data/presets';
import { DiaryEntry, EmotionTone } from '../types/diary';
import { ResilientImage } from './ResilientImage';

interface ArchiveViewProps {
  entries: DiaryEntry[];
  onSelectEntry: (entry: DiaryEntry) => void;
  onToggleBookmark: (id: string) => void;
  onFilterEmotionChange: (emotion: EmotionTone) => void;
  onGoWrite: () => void;
}

type FilterOption = 'all' | 'bookmarked' | EmotionTone;

export function ArchiveView({
  entries,
  onSelectEntry,
  onToggleBookmark,
  onFilterEmotionChange,
  onGoWrite,
}: ArchiveViewProps) {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [query, setQuery] = useState('');

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...entries]
      .sort(
        (a, b) =>
          b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt)
      )
      .filter((entry) => {
        if (filter === 'bookmarked' && !entry.bookmarked) return false;
        if (
          filter !== 'all' &&
          filter !== 'bookmarked' &&
          entry.emotion !== filter
        ) {
          return false;
        }
        if (!q) return true;
        return (
          entry.title.toLowerCase().includes(q) ||
          entry.content.toLowerCase().includes(q) ||
          entry.emotion.toLowerCase().includes(q) ||
          entry.atmosphere.toLowerCase().includes(q)
        );
      });
  }, [entries, filter, query]);

  const filterButtons: Array<{ id: FilterOption; label: string }> = [
    { id: 'all', label: '전체' },
    { id: 'bookmarked', label: '간직한 기억' },
    ...EMOTION_OPTIONS.map((item) => ({
      id: item.value as FilterOption,
      label: item.value,
    })),
  ];

  const handleSelectFilter = (nextFilter: FilterOption) => {
    setFilter(nextFilter);
    if (nextFilter !== 'all' && nextFilter !== 'bookmarked') {
      onFilterEmotionChange(nextFilter);
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[var(--border-subtle)]">
        <div>
          <h1 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight text-balance">
            감동의 서랍
          </h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            지나온 날들 속에서 마음이 움직였던{' '}
            <span className="font-mono-tabular font-medium text-[var(--text-primary)]">
              {entries.length}
            </span>
            편의 장면을 꺼내어 읽어 보세요.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="기억 속 단어로 찾기"
            aria-label="일기 검색"
            className="w-full pl-10 pr-9 py-2.5 text-sm bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-ink)]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
              aria-label="검색어 지우기"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Interactive Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {filterButtons.map((btn) => {
          const active = filter === btn.id;
          return (
            <button
              key={btn.id}
              type="button"
              onClick={() => handleSelectFilter(btn.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                active
                  ? 'bg-[var(--accent-bg)] text-[var(--accent-text)] border-[var(--accent-bg)]'
                  : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]'
              }`}
            >
              {btn.label}
            </button>
          );
        })}
      </div>

      {/* Entries Grid */}
      {filteredEntries.length === 0 ? (
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-12 text-center space-y-4">
          <p className="font-serif-editorial text-lg font-bold text-[var(--text-primary)]">
            아직 조건에 맞는 감동의 기록이 없습니다
          </p>
          <p className="text-sm text-[var(--text-secondary)]">
            검색어를 비우거나, 오늘 하루의 새로운 감동을 첫 페이지로 남겨 보세요.
          </p>
          <div className="pt-2 flex items-center justify-center gap-3">
            {(filter !== 'all' || query) && (
              <button
                type="button"
                onClick={() => {
                  setFilter('all');
                  setQuery('');
                }}
                className="px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] bg-[var(--bg-surface)] border border-[var(--border-strong)] hover:bg-[var(--bg-surface-muted)] rounded-xl cursor-pointer min-h-[40px]"
              >
                전체 기록 보기
              </button>
            )}
            <button
              type="button"
              onClick={onGoWrite}
              className="px-4 py-2.5 text-xs font-medium text-[var(--accent-text)] bg-[var(--accent-bg)] hover:bg-[var(--accent-hover)] rounded-xl cursor-pointer min-h-[40px]"
            >
              오늘의 감동 쓰러 가기
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEntries.map((entry) => (
            <article
              key={entry.id}
              onClick={() => onSelectEntry(entry)}
              className="group bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-ink)] rounded-2xl overflow-hidden transition-colors duration-150 flex flex-col justify-between cursor-pointer"
            >
              <div>
                {entry.imageUrl && (
                  <div className="aspect-[4/3] w-full bg-[var(--bg-surface-muted)] overflow-hidden">
                    <ResilientImage
                      src={entry.imageUrl}
                      alt={entry.title}
                      fallbackTitle={entry.title}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                    />
                  </div>
                )}

                <div className="p-6 space-y-3">
                  {/* Unboxed Typographic Metadata */}
                  <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)] truncate">
                    <span className="font-mono-tabular font-medium text-[var(--text-primary)]">
                      {entry.date.replace(/-/g, '.')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.emotion}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{entry.atmosphere}</span>
                  </div>

                  <h2 className="font-serif-editorial text-lg font-bold text-[var(--text-primary)] leading-snug line-clamp-2">
                    {entry.title}
                  </h2>

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                    {entry.content}
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                <span className="text-xs text-[var(--text-muted)] truncate">
                  마음 답장 · {entry.reflection.themeLabel}
                </span>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleBookmark(entry.id);
                  }}
                  aria-label={entry.bookmarked ? '간직한 기억 해제' : '간직하기'}
                  className={`p-2 rounded-lg transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center cursor-pointer ${
                    entry.bookmarked
                      ? 'text-[var(--accent-ink)] bg-[var(--accent-soft)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)]'
                  }`}
                >
                  <Bookmark
                    className="w-4 h-4"
                    fill={entry.bookmarked ? 'currentColor' : 'none'}
                  />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
