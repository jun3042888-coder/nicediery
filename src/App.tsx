import { useEffect, useMemo, useState } from 'react';
import { ArchiveView } from './components/ArchiveView';
import { BackupModal } from './components/BackupModal';
import { CalendarView } from './components/CalendarView';
import { EntryDetailModal } from './components/EntryDetailModal';
import { TopBar } from './components/TopBar';
import { WriteView } from './components/WriteView';
import { INITIAL_ENTRIES } from './data/presets';
import {
  AtmosphereCue,
  DiaryEntry,
  EmotionTone,
  ViewTab,
} from './types/diary';
import { resolveDiaryTheme, themeToCssVars } from './utils/themeEngine';

const STORAGE_KEY = 'yeongun_diary_entries_v1';

function getTodayLocalDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function loadStoredEntries(): DiaryEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      return INITIAL_ENTRIES;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_ENTRIES;
  } catch {
    return INITIAL_ENTRIES;
  }
}

export default function App() {
  const [entries, setEntries] = useState<DiaryEntry[]>(loadStoredEntries);
  const [activeTab, setActiveTab] = useState<ViewTab>('write');
  const [selectedEntry, setSelectedEntry] = useState<DiaryEntry | null>(null);
  const [editingEntry, setEditingEntry] = useState<DiaryEntry | null>(null);
  const [writeDate, setWriteDate] = useState<string>(getTodayLocalDate);
  const [backupOpen, setBackupOpen] = useState(false);

  const [activeEmotion, setActiveEmotion] =
    useState<EmotionTone>('잔잔한 울림');
  const [activeAtmosphere, setActiveAtmosphere] =
    useState<AtmosphereCue>('햇살 스민 오후');

  const theme = useMemo(
    () => resolveDiaryTheme(activeEmotion, activeAtmosphere),
    [activeEmotion, activeAtmosphere]
  );

  const themeVars = useMemo(() => themeToCssVars(theme), [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage quota warnings silently
    }
  }, [entries]);

  const handleSaveEntry = (saved: DiaryEntry, isEdit: boolean) => {
    setEntries((prev) => {
      if (isEdit) {
        return prev.map((item) => (item.id === saved.id ? saved : item));
      }
      return [saved, ...prev];
    });
    if (isEdit) {
      setEditingEntry(null);
    }
  };

  const handleDeleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id));
    if (selectedEntry?.id === id) setSelectedEntry(null);
    if (editingEntry?.id === id) setEditingEntry(null);
  };

  const handleToggleBookmark = (id: string) => {
    setEntries((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, bookmarked: !item.bookmarked } : item
      )
    );
    setSelectedEntry((prev) =>
      prev && prev.id === id ? { ...prev, bookmarked: !prev.bookmarked } : prev
    );
  };

  const handleSelectEntry = (entry: DiaryEntry) => {
    setActiveEmotion(entry.emotion);
    setActiveAtmosphere(entry.atmosphere);
    setSelectedEntry(entry);
  };

  const handleEditEntry = (entry: DiaryEntry) => {
    setEditingEntry(entry);
    setWriteDate(entry.date);
    setActiveEmotion(entry.emotion);
    setActiveAtmosphere(entry.atmosphere);
    setActiveTab('write');
  };

  const handleNewEntry = () => {
    setEditingEntry(null);
    setWriteDate(getTodayLocalDate());
    setActiveTab('write');
  };

  const handleWriteForDate = (dateStr: string) => {
    setEditingEntry(null);
    setWriteDate(dateStr);
    setActiveTab('write');
  };

  const handleImportEntries = (imported: DiaryEntry[]) => {
    setEntries((prev) => {
      const existingIds = new Set(prev.map((item) => item.id));
      const newItems = imported.filter((item) => !existingIds.has(item.id));
      return [...newItems, ...prev];
    });
  };

  const handleRestoreSamples = () => {
    setEntries((prev) => {
      const existingIds = new Set(prev.map((item) => item.id));
      const missingSamples = INITIAL_ENTRIES.filter(
        (item) => !existingIds.has(item.id)
      );
      return [...prev, ...missingSamples];
    });
  };

  const sortedRecent = [...entries].sort(
    (a, b) =>
      b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt)
  );

  return (
    <div
      style={themeVars}
      className="relative min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-500"
    >
      {/* Dynamic Word-Matched Ambient Background Layer */}
      <div
        aria-hidden="true"
        style={{ backgroundImage: theme.ambientBackground }}
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-500"
      />

      <div className="relative z-10 min-h-screen flex flex-col">
        <TopBar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          onOpenBackup={() => setBackupOpen(true)}
          onNewEntry={handleNewEntry}
        />

        <main className="flex-1">
          {activeTab === 'write' && (
            <WriteView
              initialDate={writeDate}
              editingEntry={editingEntry}
              recentEntries={sortedRecent}
              emotion={activeEmotion}
              atmosphere={activeAtmosphere}
              companionSceneUrl={theme.sceneImageUrl}
              onEmotionChange={setActiveEmotion}
              onAtmosphereChange={setActiveAtmosphere}
              onSaveEntry={handleSaveEntry}
              onCancelEdit={() => setEditingEntry(null)}
              onToggleBookmark={handleToggleBookmark}
              onSelectEntry={handleSelectEntry}
              onOpenArchive={() => setActiveTab('archive')}
            />
          )}

          {activeTab === 'archive' && (
            <ArchiveView
              entries={entries}
              onSelectEntry={handleSelectEntry}
              onToggleBookmark={handleToggleBookmark}
              onFilterEmotionChange={setActiveEmotion}
              onGoWrite={handleNewEntry}
            />
          )}

          {activeTab === 'calendar' && (
            <CalendarView
              entries={entries}
              todayDate={getTodayLocalDate()}
              onSelectEntry={handleSelectEntry}
              onWriteForDate={handleWriteForDate}
            />
          )}
        </main>

        <footer className="border-t border-[var(--border-subtle)] mt-12 transition-colors duration-500">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
            <span className="font-serif-editorial text-[var(--text-secondary)]">
              여운 — 오늘 하루의 감동을 담아 두는 조용한 일기장
            </span>
            <button
              type="button"
              onClick={() => setBackupOpen(true)}
              className="hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              기억 백업 및 복원
            </button>
          </div>
        </footer>
      </div>

      <EntryDetailModal
        entry={selectedEntry}
        onClose={() => setSelectedEntry(null)}
        onEdit={handleEditEntry}
        onDelete={handleDeleteEntry}
        onToggleBookmark={handleToggleBookmark}
      />

      <BackupModal
        isOpen={backupOpen}
        onClose={() => setBackupOpen(false)}
        entries={entries}
        onImportEntries={handleImportEntries}
        onRestoreSamples={handleRestoreSamples}
      />
    </div>
  );
}
