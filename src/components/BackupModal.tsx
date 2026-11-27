import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { Download, RotateCcw, Upload, X } from 'lucide-react';
import { DiaryEntry } from '../types/diary';

interface BackupModalProps {
  isOpen: boolean;
  onClose: () => void;
  entries: DiaryEntry[];
  onImportEntries: (imported: DiaryEntry[]) => void;
  onRestoreSamples: () => void;
}

export function BackupModal({
  isOpen,
  onClose,
  entries,
  onImportEntries,
  onRestoreSamples,
}: BackupModalProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setStatusMessage(null);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleExportJson = () => {
    const payload = {
      app: '여운 — 오늘의 감동 일기',
      exportedAt: new Date().toISOString(),
      entries,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const today = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `여운_기억백업_${today}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setStatusMessage({
      type: 'success',
      text: `${entries.length}편의 기록을 JSON 파일로 안전하게 내려받았습니다.`,
    });
  };

  const handleImportFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const list = Array.isArray(parsed) ? parsed : parsed?.entries;
      if (!Array.isArray(list)) {
        throw new Error('올바른 여운 일기장 백업 파일이 아닙니다.');
      }
      const valid = list.filter(
        (item): item is DiaryEntry =>
          item &&
          typeof item.id === 'string' &&
          typeof item.date === 'string' &&
          typeof item.title === 'string' &&
          typeof item.content === 'string'
      );
      if (valid.length === 0) {
        throw new Error('복원할 수 있는 일기 항목을 찾지 못했습니다.');
      }
      onImportEntries(valid);
      setStatusMessage({
        type: 'success',
        text: `${valid.length}편의 기억을 현재 일기장에 함께 불러왔습니다.`,
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text:
          err instanceof Error
            ? err.message
            : '백업 파일을 읽는 중 문제가 발생했습니다.',
      });
    } finally {
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="backup-modal-title"
    >
      <div
        className="w-full max-w-lg bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] rounded-2xl shadow-xl p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="backup-modal-title"
              className="font-serif-editorial text-xl font-bold text-[var(--text-primary)]"
            >
              소중한 기억 백업 및 복원
            </h2>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)] leading-relaxed">
              모든 기록은 이 브라우저에 저장됩니다. 기기를 옮기거나 오래 보관하려면 파일로 내보내 주세요.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] rounded-lg hover:bg-[var(--bg-surface-muted)] min-w-[40px] min-h-[40px] flex items-center justify-center cursor-pointer"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={handleExportJson}
            className="w-full px-4 py-3 text-sm font-medium text-[var(--accent-text)] bg-[var(--accent-bg)] hover:bg-[var(--accent-hover)] rounded-xl transition-colors flex items-center justify-between cursor-pointer min-h-[44px]"
          >
            <span>전체 일기 내보내기 (JSON 백업)</span>
            <Download className="w-4 h-4 shrink-0" />
          </button>

          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="w-full px-4 py-3 text-sm font-medium text-[var(--text-primary)] bg-[var(--bg-surface)] border border-[var(--border-strong)] hover:bg-[var(--bg-surface-muted)] rounded-xl transition-colors flex items-center justify-between cursor-pointer min-h-[44px]"
          >
            <span>백업 파일에서 기억 불러오기</span>
            <Upload className="w-4 h-4 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => {
              onRestoreSamples();
              setStatusMessage({
                type: 'success',
                text: '예시 일기 3편을 서랍에 다시 채워 넣었습니다.',
              });
            }}
            className="w-full px-4 py-3 text-sm font-medium text-[var(--text-secondary)] bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] hover:text-[var(--text-primary)] rounded-xl transition-colors flex items-center justify-between cursor-pointer min-h-[44px]"
          >
            <span>예시 감동 일기 다시 불러오기</span>
            <RotateCcw className="w-4 h-4 shrink-0" />
          </button>
        </div>

        {statusMessage && (
          <div
            className={`px-4 py-3 rounded-xl text-xs leading-relaxed border ${
              statusMessage.type === 'success'
                ? 'bg-[var(--bg-surface-muted)] border-[var(--border-strong)] text-[var(--text-primary)]'
                : 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
            }`}
            role="status"
          >
            {statusMessage.text}
          </div>
        )}
      </div>
    </div>
  );
}
