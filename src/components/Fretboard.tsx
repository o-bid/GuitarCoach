import type { CSSProperties } from 'react';
import type { Tuning } from '../types';
import { fretboardPositions, type FretPosition } from '../music/fretboard';
import { tuningById } from '../music/tunings';

export type FretboardProps = {
  tuning?: Tuning | string;
  fretCount?: number;
  capo?: number;
  leftHanded?: boolean;
  /** pitch classes 0-11 a destacar. */
  highlightPitchClasses?: number[];
  /** nota raiz a destacar separadamente. */
  rootPitchClass?: number | null;
  /** nomes de nota a destacar. */
  highlightNotes?: string[];
  showNoteNames?: boolean;
  title?: string;
  onNoteClick?: (pos: FretPosition) => void;
  compact?: boolean;
};

const FRET_MARKERS = new Set([3, 5, 7, 9, 12, 15, 17, 19, 21, 24]);

export function Fretboard({
  tuning = 'standard',
  fretCount = 24,
  capo = 0,
  leftHanded = false,
  highlightPitchClasses,
  rootPitchClass = null,
  highlightNotes,
  showNoteNames = true,
  title,
  onNoteClick,
  compact = false
}: FretboardProps) {
  const tune = typeof tuning === 'string' ? tuningById(tuning) : tuning;
  const positions = fretboardPositions(tune, fretCount, capo);
  const highlightPc = new Set((highlightPitchClasses ?? []).map((p) => ((p % 12) + 12) % 12));
  const highlightNoteSet = new Set((highlightNotes ?? []).map((n) => n.replace(/\d+$/, '')));
  const numStrings = tune.midi.length;
  const frets = Array.from({ length: fretCount + 1 }, (_, i) => i);

  const isHighlighted = (pos: FretPosition) => {
    if (highlightNoteSet.size > 0) return highlightNoteSet.has(pos.note);
    if (highlightPc.size > 0) return highlightPc.has(pos.midi % 12);
    return true;
  };

  return (
    <div className={`fretboard-wrap ${compact ? 'compact' : ''}`}>
      {title && <div className="fretboard-title">{title}</div>}
      <div className={`fretboard ${leftHanded ? 'lefty' : ''}`} style={{ '--frets': fretCount + 1 } as CSSProperties}>
        <div className="fret-numbers" aria-hidden>
          {frets.map((f) => (
            <div key={f} className={`fret-number ${FRET_MARKERS.has(f) ? 'marker' : ''}`}>{f === 0 ? '' : f}</div>
          ))}
        </div>
        <div className="strings">
          {Array.from({ length: numStrings }, (_, s) => {
            const stringIndex = s;
            const stringPos = positions.filter((p) => p.stringIndex === stringIndex);
            const label = tune.notes[stringIndex] ?? '';
            return (
              <div key={stringIndex} className="string-row">
                <div className="string-label">{label}</div>
                <div className="frets">
                  {stringPos.map((pos) => {
                    const highlighted = isHighlighted(pos);
                    const isRoot = rootPitchClass !== null && pos.midi % 12 === ((rootPitchClass % 12) + 12) % 12;
                    const cls = [
                      'fret-cell',
                      pos.fret === 0 ? 'open' : '',
                      highlighted ? 'highlighted' : 'dimmed',
                      isRoot ? 'root' : '',
                      pos.fret === capo ? 'capo' : '',
                      onNoteClick ? 'clickable' : ''
                    ].join(' ');
                    return (
                      <button
                        key={`${pos.stringIndex}-${pos.fret}`}
                        type="button"
                        className={cls}
                        onClick={() => onNoteClick?.(pos)}
                        title={`${pos.noteWithOctave}${pos.fret === 0 ? ' (solta)' : ` casa ${pos.fret}`}`}
                      >
                        <span className="note-dot">{showNoteNames ? pos.note : ''}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
        {capo > 0 && <div className="capo-indicator">Capotraste na casa {capo}</div>}
      </div>
    </div>
  );
}
