import { useState, useEffect } from 'react';
import { Bookmark, CheckCircle2, FileText, Layers, Sparkles, X } from 'lucide-react';
import api from '../services/api';
import useAuthStore from '../store/useAuthStore';

export default function StudyToolbar({
  itemType,
  itemId,
  title,
  slug,
  simpleMode,
  onToggleSimpleMode,
  flashcards = [],
}) {
  const { user } = useAuthStore();
  const [bookmarked, setBookmarked] = useState(false);
  const [understood, setUnderstood] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteContent, setNoteContent] = useState('');
  const [noteSaved, setNoteSaved] = useState(false);
  const [cardsOpen, setCardsOpen] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const sectionKey = `${itemType}:${slug}`;

  useEffect(() => {
    if (!user || !itemId) return;
    api.post('/study/view', { itemType, itemId, title, slug }).catch(() => {});
    api
      .get('/study/me')
      .then(({ data }) => {
        setBookmarked(
          data.bookmarks?.some((b) => b.itemType === itemType && String(b.itemId) === String(itemId))
        );
        setUnderstood(data.completedSections?.includes(sectionKey));
        const existingNote = data.notes?.find(
          (n) => n.itemType === itemType && String(n.itemId) === String(itemId)
        );
        if (existingNote) setNoteContent(existingNote.content);
      })
      .catch(() => {});
  }, [user, itemType, itemId, title, slug, sectionKey]);

  const handleBookmark = async () => {
    if (!user) return;
    const { data } = await api.post('/study/bookmark', { itemType, itemId, title, slug });
    setBookmarked(data.bookmarked);
  };

  const handleUnderstood = async () => {
    if (!user) return;
    const { data } = await api.post('/study/understood', { sectionKey });
    setUnderstood(data.understood);
  };

  const handleSaveNote = async () => {
    if (!user) return;
    await api.post('/study/note', { itemType, itemId, content: noteContent });
    setNoteSaved(true);
    setTimeout(() => setNoteSaved(false), 2000);
  };

  const handleNextCard = () => {
    setFlipped(false);
    setCardIndex((prev) => (prev + 1) % flashcards.length);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={onToggleSimpleMode}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
            simpleMode
              ? 'bg-tealsoft-50 dark:bg-teal-900/30 border-teal-300 text-teal-700 dark:text-teal-300'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          {simpleMode ? 'Simple Explanation' : 'Detailed Explanation'}
        </button>

        {flashcards.length > 0 && (
          <button
            onClick={() => {
              setCardsOpen(true);
              setCardIndex(0);
              setFlipped(false);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300"
          >
            <Layers className="w-3.5 h-3.5" />
            Flashcards ({flashcards.length})
          </button>
        )}

        {user && (
          <>
            <button
              onClick={handleBookmark}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
                bookmarked
                  ? 'bg-amber-50 dark:bg-amber-900/30 border-amber-300 text-amber-700 dark:text-amber-300'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              {bookmarked ? 'Bookmarked' : 'Bookmark'}
            </button>

            <button
              onClick={handleUnderstood}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
                understood
                  ? 'bg-emerald-50 dark:bg-emerald-900/30 border-emerald-300 text-emerald-700 dark:text-emerald-300'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {understood ? 'Understood' : 'Mark Understood'}
            </button>

            <button
              onClick={() => setNoteOpen(!noteOpen)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
            >
              <FileText className="w-3.5 h-3.5" />
              Notes
            </button>
          </>
        )}
      </div>

      {/* Personal Notes Panel */}
      {noteOpen && user && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Personal Study Notes
            </span>
            {noteSaved && <span className="text-xs text-emerald-600 font-medium">Saved!</span>}
          </div>
          <textarea
            rows={3}
            value={noteContent}
            onChange={(e) => setNoteContent(e.target.value)}
            placeholder="Write your own clinical pearls or reminders..."
            className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-medical-500"
          />
          <button
            onClick={handleSaveNote}
            className="px-4 py-1.5 rounded-xl bg-medical-600 hover:bg-medical-700 text-white text-xs font-medium"
          >
            Save Note
          </button>
        </div>
      )}

      {/* Spaced-Repetition Flashcards Modal */}
      {cardsOpen && flashcards.length > 0 && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                Flashcard {cardIndex + 1} of {flashcards.length}
              </span>
              <button onClick={() => setCardsOpen(false)} aria-label="Close flashcards">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <div
              onClick={() => setFlipped(!flipped)}
              className="min-h-40 rounded-2xl bg-medical-50 dark:bg-slate-800 p-6 flex items-center justify-center text-center cursor-pointer select-none"
            >
              <div>
                <div className="text-xs uppercase tracking-wider text-medical-600 dark:text-medical-400 mb-2">
                  {flipped ? 'Answer' : 'Question (click to flip)'}
                </div>
                <p className="text-base font-medium text-slate-900 dark:text-white">
                  {flipped ? flashcards[cardIndex].back : flashcards[cardIndex].front}
                </p>
              </div>
            </div>

            <div className="flex justify-between gap-2">
              <button
                onClick={handleNextCard}
                className="flex-1 py-2 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-xs font-medium"
              >
                Again (1m)
              </button>
              <button
                onClick={handleNextCard}
                className="flex-1 py-2 rounded-xl bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 text-xs font-medium"
              >
                Good (1d)
              </button>
              <button
                onClick={handleNextCard}
                className="flex-1 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 text-xs font-medium"
              >
                Easy (4d)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
