import { FormEvent, useEffect, useState } from 'react';
import { ArrowUpRight, Check, Pencil, Plus, Trash2, X } from 'lucide-react';
import type { ContentsEntry } from './types';
import { formatDisplayHost, normaliseAppUrl } from './utils/url';

const STORAGE_KEY = 'forgotten-composers-contents-v1';

const DEFAULT_ENTRIES: ContentsEntry[] = [
  { id: 'great-britain', country: 'Great Britain', url: 'https://martinrobertwalsh.github.io/british-composers-orchestral-music-1850-1950/' },
  { id: 'germany', country: 'Germany', url: 'https://martinrobertwalsh.github.io/german-orchestral-music-1850-1950/' },
  { id: 'austria', country: 'Austria', url: 'https://martinrobertwalsh.github.io/austrian-orchestral-music-1859-1950/' },
  { id: 'france', country: 'France', url: '' },
  { id: 'usa', country: 'USA', url: 'https://martinrobertwalsh.github.io/american-orchestral-music-1850-1950/' },
];

function loadInitialEntries(): ContentsEntry[] {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return DEFAULT_ENTRIES;
    const parsed = JSON.parse(stored) as unknown;
    if (!Array.isArray(parsed) || parsed.length === 0) return DEFAULT_ENTRIES;
    const cleaned = parsed
      .filter(
        (item): item is ContentsEntry =>
          typeof item === 'object' &&
          item !== null &&
          typeof (item as ContentsEntry).id === 'string' &&
          typeof (item as ContentsEntry).country === 'string' &&
          typeof (item as ContentsEntry).url === 'string'
      )
      .map((item) => {
        const checked = normaliseAppUrl(item.url);
        return {
          id: item.id,
          country: item.country.trim(),
          url: checked.valid ? checked.value : '',
        };
      })
      .filter((item) => item.country.length > 0);
    return cleaned.length > 0 ? cleaned : DEFAULT_ENTRIES;
  } catch {
    return DEFAULT_ENTRIES;
  }
}

function formatIndex(index: number): string {
  return String(index + 1).padStart(2, '0');
}

function CountryFlag({country}:{country:string}) {
 const key=country.toLowerCase();
 let artwork;
 if(/britain|united kingdom|uk/.test(key)) artwork=<><rect width="60" height="40" fill="#012169"/><path d="M0 0L60 40M60 0L0 40" stroke="white" strokeWidth="9"/><path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" strokeWidth="4"/><path d="M30 0V40M0 20H60" stroke="white" strokeWidth="14"/><path d="M30 0V40M0 20H60" stroke="#C8102E" strokeWidth="8"/></>;
 else if(/german/.test(key)) artwork=<><path fill="#111" d="M0 0H60V14H0z"/><path fill="#D00" d="M0 13H60V27H0z"/><path fill="#FFCE00" d="M0 27H60V40H0z"/></>;
 else if(/austria/.test(key)) artwork=<><rect width="60" height="40" fill="#ED2939"/><path fill="white" d="M0 13H60V27H0z"/></>;
 else if(/france/.test(key)) artwork=<><rect width="60" height="40" fill="white"/><path fill="#002395" d="M0 0H20V40H0z"/><path fill="#ED2939" d="M40 0H60V40H40z"/></>;
 else if(/usa|united states|america/.test(key)) artwork=<><rect width="60" height="40" fill="white"/>{Array.from({length:7},(_,i)=><rect key={i} y={i*40/6.5} width="60" height={40/13} fill="#B22234"/>)}<rect width="25" height="22" fill="#3C3B6E"/>{Array.from({length:20},(_,i)=><circle key={i} cx={3+(i%5)*4.7} cy={3+Math.floor(i/5)*5.2} r="0.85" fill="white"/>)}</>;
 else return null;
 return <svg aria-hidden="true" viewBox="0 0 60 40" className="inline-block w-6 h-4 mr-3 align-middle shrink-0 overflow-hidden">{artwork}</svg>;
}

export default function App() {
  const [entries, setEntries] = useState<ContentsEntry[]>(loadInitialEntries);
  const [isManageMode, setIsManageMode] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftCountry, setDraftCountry] = useState('');
  const [draftUrl, setDraftUrl] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const [isAdding, setIsAdding] = useState(false);
  const [newCountry, setNewCountry] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [addError, setAddError] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage quota or privacy-mode restrictions cleanly
    }
  }, [entries]);

  const startEditing = (entry: ContentsEntry) => {
    setIsAdding(false);
    setAddError(null);
    setEditingId(entry.id);
    setDraftCountry(entry.country);
    setDraftUrl(entry.url);
    setFormError(null);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setDraftCountry('');
    setDraftUrl('');
    setFormError(null);
  };

  const saveEdit = (event: FormEvent, id: string) => {
    event.preventDefault();
    const trimmedCountry = draftCountry.trim();
    if (!trimmedCountry) {
      setFormError('Please enter a country or section title.');
      return;
    }

    const checked = normaliseAppUrl(draftUrl);
    if (!checked.valid) {
      setFormError(checked.error ?? 'Please enter a valid web address.');
      return;
    }

    setEntries((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, country: trimmedCountry, url: checked.value } : item
      )
    );
    cancelEditing();
  };

  const removeEntry = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id));
    if (editingId === id) {
      cancelEditing();
    }
  };

  const handleAddEntry = (event: FormEvent) => {
    event.preventDefault();
    const trimmedCountry = newCountry.trim();
    if (!trimmedCountry) {
      setAddError('Please enter a country or section title.');
      return;
    }

    const checked = normaliseAppUrl(newUrl);
    if (!checked.valid) {
      setAddError(checked.error ?? 'Please enter a valid web address.');
      return;
    }

    const id = `${trimmedCountry.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`;
    setEntries((prev) => [...prev, { id, country: trimmedCountry, url: checked.value }]);
    setNewCountry('');
    setNewUrl('');
    setAddError(null);
    setIsAdding(false);
  };

  const toggleManageMode = () => {
    if (isManageMode) {
      cancelEditing();
      setIsAdding(false);
      setAddError(null);
    }
    setIsManageMode((prev) => !prev);
  };

  const restoreDefaults = () => {
    setEntries(DEFAULT_ENTRIES);
    cancelEditing();
    setIsAdding(false);
    setAddError(null);
  };

  return (
    <div className="min-h-screen bg-[#FCFAF7] text-[#1C1917]">
      <section className="relative w-full overflow-hidden aspect-[5/1] min-h-36" aria-label="Forgotten Composers">
 <img src={import.meta.env.BASE_URL+'music-banner.png'} alt="" className="absolute right-0 top-0 h-full w-[125%] max-w-none object-fill"/>
 <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center font-serif" style={{background:'radial-gradient(ellipse at center,rgba(248,230,201,.96) 0%,rgba(248,230,201,.86) 34%,transparent 70%)'}}>
 <h1 className="text-[clamp(1.7rem,5vw,7rem)] font-bold leading-none text-[#171310]">Forgotten Composers</h1>
 <p className="text-[clamp(1rem,2.6vw,3.5rem)] italic leading-none text-[#4C2919]">Orchestral Music 1850–1950</p>
 </div></section>
 <main className="mx-auto max-w-3xl px-6 py-10 sm:px-10 sm:py-14">
        <p className="pb-4 text-sm text-[#78716C]">Contents</p>

        <section aria-label="Regional guides" className="mt-2">
          <ol className="divide-y divide-[#E5E0D8] border-b border-[#E5E0D8]">
            {entries.map((entry, index) => {
              const isEditingThis = editingId === entry.id;
              const hasLink = entry.url.length > 0;

              if (isEditingThis) {
                return (
                  <li key={entry.id} className="py-6">
                    <form
                      onSubmit={(event) => saveEdit(event, entry.id)}
                      className="space-y-4 bg-[#F5F2EC] p-5 rounded-md border border-[#E5E0D8]"
                    >
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor={`country-${entry.id}`}
                            className="block text-xs font-medium text-[#57534E]"
                          >
                            Country or section
                          </label>
                          <input
                            id={`country-${entry.id}`}
                            type="text"
                            value={draftCountry}
                            onChange={(event) => {
                              setDraftCountry(event.target.value);
                              if (formError) setFormError(null);
                            }}
                            className="mt-1.5 w-full rounded border border-[#D6D0C4] bg-white px-3 py-2 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#1E3A5F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F]/20"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor={`url-${entry.id}`}
                            className="block text-xs font-medium text-[#57534E]"
                          >
                            App link (URL)
                          </label>
                          <input
                            id={`url-${entry.id}`}
                            type="text"
                            inputMode="url"
                            autoFocus
                            value={draftUrl}
                            onChange={(event) => {
                              setDraftUrl(event.target.value);
                              if (formError) setFormError(null);
                            }}
                            placeholder="https://…"
                            className="mt-1.5 w-full rounded border border-[#D6D0C4] bg-white px-3 py-2 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#1E3A5F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F]/20"
                          />
                        </div>
                      </div>

                      {formError && (
                        <p role="alert" className="text-xs text-[#9A3412]">
                          {formError}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <div className="flex items-center gap-2">
                          <button
                            type="submit"
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded bg-[#1E3A5F] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#162C49] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            Save link
                          </button>
                          <button
                            type="button"
                            onClick={cancelEditing}
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded border border-[#D6D0C4] bg-white px-4 py-2 text-xs font-medium text-[#44403C] transition-colors duration-150 hover:bg-[#FAF8F5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                            Cancel
                          </button>
                        </div>

                        {entries.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeEntry(entry.id)}
                            className="inline-flex min-h-[40px] items-center gap-1.5 px-2 py-2 text-xs font-medium text-[#78716C] transition-colors duration-150 hover:text-[#9A3412] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412] whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Remove entry
                          </button>
                        )}
                      </div>
                    </form>
                  </li>
                );
              }

              return (
                <li key={entry.id} className="group">
                  <div className="flex items-center justify-between gap-4 py-5 sm:py-6">
                    {hasLink ? (
                      <a
                        href={entry.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-[44px] flex-1 items-baseline justify-between gap-6 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FCFAF7]"
                      >
                        <div className="flex items-baseline gap-5 sm:gap-7">
                          <span className="font-sans text-xs font-medium tabular-nums text-[#8C857B]">
                            {formatIndex(index)}
                          </span>
                          <span className="font-serif text-2xl font-normal text-[#1C1917] transition-colors duration-150 group-hover:text-[#1E3A5F] sm:text-[1.75rem]">
                            <CountryFlag country={entry.country}/>{entry.country}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-sm text-[#1E3A5F] whitespace-nowrap shrink-0">
                          <span className="hidden text-xs text-[#78716C] sm:inline">
                            {formatDisplayHost(entry.url)}
                          </span>
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => startEditing(entry)}
                        className="flex min-h-[44px] flex-1 items-baseline justify-between gap-6 rounded text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FCFAF7] cursor-pointer"
                      >
                        <div className="flex items-baseline gap-5 sm:gap-7">
                          <span className="font-sans text-xs font-medium tabular-nums text-[#8C857B]">
                            {formatIndex(index)}
                          </span>
                          <span className="font-serif text-2xl font-normal text-[#1C1917] transition-colors duration-150 group-hover:text-[#1E3A5F] sm:text-[1.75rem]">
                            <CountryFlag country={entry.country}/>{entry.country}
                          </span>
                        </div>
                        <span className="text-xs text-[#78716C] transition-colors duration-150 group-hover:text-[#1E3A5F] whitespace-nowrap shrink-0">
                          Add link
                        </span>
                      </button>
                    )}

                    {isManageMode && (
                      <button
                        type="button"
                        onClick={() => startEditing(entry)}
                        aria-label={`Edit link for ${entry.country}`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded border border-[#E5E0D8] bg-white px-3 py-1.5 text-xs font-medium text-[#44403C] transition-colors duration-150 hover:border-[#1E3A5F] hover:text-[#1E3A5F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        Edit
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>

          {isAdding && (
            <form
              onSubmit={handleAddEntry}
              className="mt-6 space-y-4 rounded-md border border-[#E5E0D8] bg-[#F5F2EC] p-5"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="new-country" className="block text-xs font-medium text-[#57534E]">
                    Country or section
                  </label>
                  <input
                    id="new-country"
                    type="text"
                    autoFocus
                    value={newCountry}
                    onChange={(event) => {
                      setNewCountry(event.target.value);
                      if (addError) setAddError(null);
                    }}
                    placeholder="e.g. Italy"
                    className="mt-1.5 w-full rounded border border-[#D6D0C4] bg-white px-3 py-2 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#1E3A5F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F]/20"
                  />
                </div>
                <div>
                  <label htmlFor="new-url" className="block text-xs font-medium text-[#57534E]">
                    App link (optional)
                  </label>
                  <input
                    id="new-url"
                    type="text"
                    inputMode="url"
                    value={newUrl}
                    onChange={(event) => {
                      setNewUrl(event.target.value);
                      if (addError) setAddError(null);
                    }}
                    placeholder="https://…"
                    className="mt-1.5 w-full rounded border border-[#D6D0C4] bg-white px-3 py-2 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#1E3A5F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F]/20"
                  />
                </div>
              </div>

              {addError && (
                <p role="alert" className="text-xs text-[#9A3412]">
                  {addError}
                </p>
              )}

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded bg-[#1E3A5F] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#162C49] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  Add entry
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsAdding(false);
                    setNewCountry('');
                    setNewUrl('');
                    setAddError(null);
                  }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded border border-[#D6D0C4] bg-white px-4 py-2 text-xs font-medium text-[#44403C] transition-colors duration-150 hover:bg-[#FAF8F5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </section>

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#78716C]">
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={toggleManageMode}
              className="min-h-[40px] py-2 font-medium text-[#57534E] underline decoration-[#D6D0C4] underline-offset-4 transition-colors duration-150 hover:text-[#1E3A5F] hover:decoration-[#1E3A5F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isManageMode ? 'Done' : 'Edit links'}
            </button>

            {isManageMode && !isAdding && (
              <button
                type="button"
                onClick={() => {
                  cancelEditing();
                  setIsAdding(true);
                }}
                className="min-h-[40px] py-2 font-medium text-[#57534E] underline decoration-[#D6D0C4] underline-offset-4 transition-colors duration-150 hover:text-[#1E3A5F] hover:decoration-[#1E3A5F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Add country
              </button>
            )}

            {isManageMode && (
              <button
                type="button"
                onClick={restoreDefaults}
                className="min-h-[40px] py-2 text-[#78716C] transition-colors duration-150 hover:text-[#1C1917] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Reset list
              </button>
            )}
          </div>

          <p className="text-[#8C857B]">
            Links are saved locally in this browser.
          </p>
        </footer>
      </main>
    </div>
  );
}
