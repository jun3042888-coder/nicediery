import { useEffect, useState } from 'react';
import { Bookmark, Download, Edit3, Trash2, X } from 'lucide-react';
import { DiaryEntry } from '../types/diary';
import { ResilientImage } from './ResilientImage';
import { downloadKeepsakeCard } from '../utils/cardExporter';

interface EntryDetailModalProps {
  entry: DiaryEntry | null;
  onClose: () => void;
  onEdit: (entry: DiaryEntry) => void;
  onDelete: (id: string) => void;
  onToggleBookmark: (id: string) => void;
}

export function EntryDetailModal({
  entry,
  onClose,
  onEdit,
  onDelete,
  onToggleBookmark,
}: EntryDetailModalProps) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    setConfirmDelete(false);
  }, [entry?.id]);

  useEffect(() => {
    if (!entry) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [entry, onClose]);

  if (!entry) return null;

  const formattedDate = entry.date.replace(/-/g, '.');

  const handleDownload = async () => {
    setIsExporting(true);
    try {
      await downloadKeepsakeCard(entry);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-entry-title"
    >
      <div
        className="w-full max-w-3xl bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] rounded-2xl shadow-xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 sm:px-8 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)] truncate">
            <span className="font-mono-tabular font-medium text-[var(--text-primary)]">
              {formattedDate}
            </span>
            <span aria-hidden="true">·</span>
            <span>{entry.emotion}</span>
            <span aria-hidden="true">·</span>
            <span>{entry.atmosphere}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] rounded-lg hover:bg-[var(--bg-surface-muted)] transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center cursor-pointer"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8">
          {entry.imageUrl && (
            <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-[var(--bg-surface-muted)]">
              <ResilientImage
                src={entry.imageUrl}
                alt={entry.title}
                fallbackTitle={entry.title}
              />
            </div>
          )}

          <div className="space-y-4">
            <div className="flex items-start justify-between gap-6">
              <h2
                id="modal-entry-title"
                className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-snug text-balance"
              >
                {entry.title}
              </h2>
              <div
                className="shrink-0 border border-[var(--accent-ink)] px-2.5 py-1 text-xs font-serif-editorial font-bold text-[var(--accent-ink)] tracking-widest select-none"
                aria-hidden="true"
              >
                여운
              </div>
            </div>

            <p className="font-serif-editorial text-[16px] sm:text-[17px] leading-[1.85] text-[var(--text-primary)] whitespace-pre-wrap">
              {entry.content}
            </p>
          </div>

          {/* Literary Reflection Section */}
          <div className="pt-6 border-t border-[var(--border-subtle)] space-y-4">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-semibold text-[var(--accent-ink)] tracking-tight">
                오늘의 마음 답장 · {entry.reflection.themeLabel}
              </span>
            </div>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {entry.reflection.openingNote}
            </p>
            <blockquote className="py-4 px-5 bg-[var(--bg-surface-muted)] rounded-xl border border-[var(--border-subtle)]">
              <p className="font-serif-editorial text-base text-[var(--text-primary)] leading-relaxed">
                “{entry.reflection.poeticQuote}”
              </p>
              <footer className="mt-2 text-xs text-[var(--text-muted)]">
                — {entry.reflection.quoteAuthor}
              </footer>
            </blockquote>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {entry.reflection.closingWish}
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 sm:px-8 py-4 border-t border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/60 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleBookmark(entry.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors min-h-[40px] flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                entry.bookmarked
                  ? 'bg-[var(--accent-bg)] text-[var(--accent-text)] border-[var(--accent-bg)]'
                  : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-strong)] hover:bg-[var(--bg-surface-muted)]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>{entry.bookmarked ? '간직한 기억' : '간직하기'}</span>
            </button>

            <button
              type="button"
              onClick={handleDownload}
              disabled={isExporting}
              className="px-3.5 py-2 text-xs font-medium rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] transition-colors min-h-[40px] flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{isExporting ? '카드 만드는 중...' : '기억 카드 저장'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onEdit(entry);
                onClose();
              }}
              className="px-3.5 py-2 text-xs font-medium rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] transition-colors min-h-[40px] flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>수정하기</span>
            </button>

            {!confirmDelete ? (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="px-3.5 py-2 text-xs font-medium rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[#DC2626] hover:border-[#FCA5A5] transition-colors min-h-[40px] flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>삭제</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onDelete(entry.id);
                    onClose();
                  }}
                  className="px-3.5 py-2 text-xs font-medium rounded-lg bg-[#991B1B] text-white hover:bg-[#7F1D1D] transition-colors min-h-[40px] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  정말 삭제할까요?
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="px-3 py-2 text-xs font-medium rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] min-h-[40px] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  취소
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
