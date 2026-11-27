import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ViewTab } from '../types/diary';

interface TopBarProps {
  activeTab: ViewTab;
  onSelectTab: (tab: ViewTab) => void;
  onOpenBackup: () => void;
  onNewEntry: () => void;
}

export function TopBar({
  activeTab,
  onSelectTab,
  onOpenBackup,
  onNewEntry,
}: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (tab: ViewTab) => {
    onSelectTab(tab);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-[var(--bg-header)] backdrop-blur-sm border-b border-[var(--border-subtle)] transition-colors duration-500">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('write')}
          className="font-serif-editorial text-xl font-bold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-bg)]"
        >
          여운
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[var(--text-secondary)]"
          aria-label="주요 메뉴"
        >
          <button
            type="button"
            onClick={() => handleNav('write')}
            className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-bg)] ${
              activeTab === 'write'
                ? 'text-[var(--text-primary)] border-[var(--accent-ink)]'
                : 'border-transparent hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]'
            }`}
          >
            오늘 쓰기
          </button>
          <button
            type="button"
            onClick={() => handleNav('archive')}
            className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-bg)] ${
              activeTab === 'archive'
                ? 'text-[var(--text-primary)] border-[var(--accent-ink)]'
                : 'border-transparent hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]'
            }`}
          >
            감동의 서랍
          </button>
          <button
            type="button"
            onClick={() => handleNav('calendar')}
            className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-bg)] ${
              activeTab === 'calendar'
                ? 'text-[var(--text-primary)] border-[var(--accent-ink)]'
                : 'border-transparent hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]'
            }`}
          >
            마음 달력
          </button>
          <button
            type="button"
            onClick={onOpenBackup}
            className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-bg)]"
          >
            기억 백업
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              onNewEntry();
              setMobileOpen(false);
            }}
            className="px-4 py-2 text-xs font-medium text-[var(--accent-text)] bg-[var(--accent-bg)] hover:bg-[var(--accent-hover)] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-bg)]"
          >
            새 일기 쓰기
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 text-[var(--text-primary)] rounded-lg hover:bg-[var(--bg-surface-muted)] min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
            aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 flex flex-col gap-1">
          <button
            type="button"
            onClick={() => handleNav('write')}
            className={`text-left px-3 py-2.5 text-sm rounded-lg min-h-[44px] ${
              activeTab === 'write'
                ? 'bg-[var(--bg-surface-muted)] text-[var(--text-primary)] font-semibold'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            오늘 쓰기
          </button>
          <button
            type="button"
            onClick={() => handleNav('archive')}
            className={`text-left px-3 py-2.5 text-sm rounded-lg min-h-[44px] ${
              activeTab === 'archive'
                ? 'bg-[var(--bg-surface-muted)] text-[var(--text-primary)] font-semibold'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            감동의 서랍
          </button>
          <button
            type="button"
            onClick={() => handleNav('calendar')}
            className={`text-left px-3 py-2.5 text-sm rounded-lg min-h-[44px] ${
              activeTab === 'calendar'
                ? 'bg-[var(--bg-surface-muted)] text-[var(--text-primary)] font-semibold'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            마음 달력
          </button>
          <button
            type="button"
            onClick={() => {
              onOpenBackup();
              setMobileOpen(false);
            }}
            className="text-left px-3 py-2.5 text-sm text-[var(--text-secondary)] rounded-lg min-h-[44px]"
          >
            기억 백업
          </button>
        </div>
      )}
    </header>
  );
}
