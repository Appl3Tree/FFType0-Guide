import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCopy,
  Download,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { MAX_IMPORT_BYTES } from '../../lib/storage';
import { ModalShell } from './ModalShell';

interface BackupModalProps {
  open: boolean;
  onClose: () => void;
}

function toFriendlyImportError(err: unknown): string {
  const raw = err instanceof Error ? err.message : '';
  const lower = raw.toLowerCase();

  if (lower.includes('sign-in changed')) {
    return 'Your account changed while this window was open. Reopen Backup & Restore and try again.';
  }
  if (lower.includes('empty')) {
    return 'No backup data was found. Choose a saved backup file or paste your backup text first.';
  }
  if (lower.includes('1 mb') || lower.includes('maximum allowed size')) {
    return 'That backup exceeds the 1 MB size limit. Please choose a valid backup exported from this guide.';
  }
  if (lower.includes('different guide')) {
    return 'That backup belongs to a different guide and cannot be restored here.';
  }
  if (lower.includes('unsupported') || lower.includes('version') || lower.includes('format')) {
    return 'This backup file is not recognized or uses an unsupported format.';
  }
  if (
    lower.includes('checklist') ||
    lower.includes('notes') ||
    lower.includes('disallowed') ||
    lower.includes('invalid') ||
    lower.includes('maximum of')
  ) {
    return 'This backup contains damaged or invalid entries and could not be restored.';
  }
  return 'Could not restore that backup. Please use an unmodified backup exported from this guide.';
}

export function BackupModal({ open, onClose }: BackupModalProps) {
  const { exportBackup, importBackup, resetProgress, getAuthGeneration } = useGuideProgress();

  const [pasteText, setPasteText] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [busy, setBusy] = useState(false);

  const openedAuthGenRef = useRef<number>(0);
  const sessionRef = useRef<number>(0);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      openedAuthGenRef.current = getAuthGeneration();
      sessionRef.current += 1;
      setStatusMessage(null);
      setErrorMessage(null);
      setConfirmReset(false);
    }
    return () => {
      sessionRef.current += 1;
    };
  }, [open, getAuthGeneration]);

  const handleDownload = () => {
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const text = exportBackup();
      const blob = new Blob([text], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ff-type-0-codex-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setStatusMessage('Backup file saved.');
    } catch (err) {
      const raw = err instanceof Error ? err.message.toLowerCase() : '';
      setErrorMessage(
        raw.includes('1 mb')
          ? 'Your saved notes exceed the 1 MB backup limit. Shorten your notes before saving a backup.'
          : 'Could not save the backup file right now. Try Copy Backup Text instead.',
      );
    }
  };

  const handleCopy = async () => {
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const text = exportBackup();
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
        setStatusMessage('Backup text copied to clipboard.');
      } else {
        setPasteText(text);
        setStatusMessage('Backup text placed in the box below so you can copy it manually.');
      }
    } catch (err) {
      const raw = err instanceof Error ? err.message.toLowerCase() : '';
      setErrorMessage(
        raw.includes('1 mb')
          ? 'Your saved notes exceed the 1 MB backup limit. Shorten your notes before copying a backup.'
          : 'Could not copy backup text automatically. Try Download Backup File instead.',
      );
    }
  };

  const applyImportText = (rawText: string) => {
    setErrorMessage(null);
    setStatusMessage(null);
    setBusy(true);
    try {
      const { checkedCount: itemCount, notesCount: noteCount } = importBackup(
        rawText,
        openedAuthGenRef.current,
      );
      setStatusMessage(
        `Restored ${itemCount} completed ${itemCount === 1 ? 'item' : 'items'} and ${noteCount} saved ${noteCount === 1 ? 'note' : 'notes'}.`,
      );
      setPasteText('');
    } catch (err) {
      setErrorMessage(toFriendlyImportError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > MAX_IMPORT_BYTES) {
      setErrorMessage(
        'That backup exceeds the 1 MB size limit. Please choose a valid backup exported from this guide.',
      );
      return;
    }
    const mySession = sessionRef.current;
    setBusy(true);
    try {
      const text = await file.text();
      if (mySession !== sessionRef.current) return;
      applyImportText(text);
    } catch {
      if (mySession !== sessionRef.current) return;
      setErrorMessage('Could not read the selected file.');
      setBusy(false);
    }
  };

  const handleReset = () => {
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      resetProgress(openedAuthGenRef.current);
      setConfirmReset(false);
      setStatusMessage('All checklist progress and notes have been cleared.');
    } catch (err) {
      setConfirmReset(false);
      setErrorMessage(toFriendlyImportError(err));
    }
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Backup & Restore Progress"
      subtitle="Export a portable copy of your Crimson Codex progress or restore from an earlier backup."
      maxWidthClass="max-w-xl"
    >
      <div className="space-y-4">
        {errorMessage && (
          <div role="alert" className="t0-callout-crimson flex items-start gap-2.5 p-3 text-xs">
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-crimson-strong)]"
              aria-hidden="true"
            />
            <p className="text-[var(--text-primary)]">{errorMessage}</p>
          </div>
        )}

        {statusMessage && (
          <div role="status" className="t0-callout-crystal flex items-start gap-2.5 p-3 text-xs">
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-crystal-strong)]"
              aria-hidden="true"
            />
            <p className="text-[var(--text-primary)]">{statusMessage}</p>
          </div>
        )}

        <section className="t0-inset space-y-2.5 p-4">
          <h3 className="font-codex text-sm font-bold text-[var(--text-primary)]">
            Export Current Progress
          </h3>
          <p className="text-xs text-[var(--text-secondary)]">
            Saves all completed missions, Expert Trials, Tasks, Moglin Lectures, l&apos;Cie
            Crystals, Eidolons, Rubicus entries, trophies, notes, and preferences.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={handleDownload}
              className="t0-btn-primary t0-touch inline-flex items-center gap-2 px-4 py-2 text-xs"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Backup File</span>
            </button>
            <button
              type="button"
              onClick={() => void handleCopy()}
              className="t0-btn-ghost t0-touch inline-flex items-center gap-2 px-4 py-2 text-xs font-bold"
            >
              <ClipboardCopy className="h-4 w-4" aria-hidden="true" />
              <span>Copy Backup Text</span>
            </button>
          </div>
        </section>

        <section className="t0-inset space-y-3 p-4">
          <h3 className="font-codex text-sm font-bold text-[var(--text-primary)]">
            Restore From Backup
          </h3>
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json,text/plain"
              onChange={(e) => void handleFileChange(e)}
              className="sr-only"
              id="t0-backup-file-input"
            />
            <label
              htmlFor="t0-backup-file-input"
              className="t0-btn-ghost t0-touch inline-flex cursor-pointer items-center gap-2 px-4 py-2 text-xs font-bold"
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              <span>Choose Backup File…</span>
            </label>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="t0-backup-paste"
              className="block text-xs font-semibold text-[var(--text-secondary)]"
            >
              Or paste backup text here
            </label>
            <textarea
              id="t0-backup-paste"
              rows={4}
              value={pasteText}
              onChange={(e) => setPasteText(e.target.value)}
              placeholder="Paste exported backup text here…"
              className="t0-control w-full p-2.5 font-mono text-xs"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={busy || pasteText.trim().length === 0}
              onClick={() => applyImportText(pasteText)}
              className="t0-btn-primary t0-touch inline-flex items-center gap-2 px-4 py-2 text-xs disabled:opacity-50"
            >
              <span>{busy ? 'Restoring…' : 'Restore Pasted Backup'}</span>
            </button>
            {pasteText.length > 0 && (
              <button
                type="button"
                onClick={() => setPasteText('')}
                className="t0-btn-ghost t0-touch px-3 py-2 text-xs font-semibold"
              >
                Clear
              </button>
            )}
          </div>
        </section>

        <section className="t0-callout-crimson space-y-2.5 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-codex text-sm font-bold text-[var(--text-primary)]">
                Reset All Progress
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">
                Clears every checked item and note in this guide. Export a backup first if unsure.
              </p>
            </div>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="t0-btn-ghost t0-touch inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-[var(--accent-crimson-strong)]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset All Progress</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="t0-btn-primary t0-touch px-3 py-2 text-xs"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="t0-btn-ghost t0-touch px-3 py-2 text-xs font-semibold"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </ModalShell>
  );
}
