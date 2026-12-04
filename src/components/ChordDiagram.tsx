import type { ChordShape } from '../types';

export function ChordDiagram({ shape, leftHanded = false, width = 140 }: { shape: ChordShape; leftHanded?: boolean; width?: number }) {
  const numStrings = 6;
  const numFrets = 5;
  const padX = 18;
  const padY = 24;
  const fretSpacing = 22;
  const stringSpacing = (width - padX * 2) / (numStrings - 1);
  const height = padY + fretSpacing * numFrets + 18;
  const baseFret = shape.baseFret ?? Math.max(1, Math.min(...shape.frets.filter((f) => f > 0), 1));
  const startFret = baseFret <= 1 ? 1 : baseFret;
  const showTopBar = startFret === 1;

  const x = (stringIndex: number) => {
    const idx = leftHanded ? numStrings - 1 - stringIndex : stringIndex;
    return padX + idx * stringSpacing;
  };
  const y = (fret: number) => padY + (fret - startFret + 0.5) * fretSpacing;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="chord-diagram" role="img" aria-label={`Diagrama de ${shape.name}`}>
      <text x={width / 2} y={14} textAnchor="middle" className="chord-title">{shape.name}</text>
      {/* Nut or fret number */}
      {showTopBar ? (
        <rect x={padX} y={padY} width={(numStrings - 1) * stringSpacing} height={4} className="nut" />
      ) : (
        <text x={padX - 6} y={padY + fretSpacing * 0.7} textAnchor="end" className="fret-label">{startFret}fr</text>
      )}
      {/* Frets */}
      {Array.from({ length: numFrets + 1 }, (_, i) => (
        <line key={i} x1={padX} y1={padY + i * fretSpacing} x2={padX + (numStrings - 1) * stringSpacing} y2={padY + i * fretSpacing} className="fret-line" />
      ))}
      {/* Strings */}
      {Array.from({ length: numStrings }, (_, s) => (
        <line key={s} x1={x(s)} y1={padY} x2={x(s)} y2={padY + numFrets * fretSpacing} className="string-line" />
      ))}
      {/* Barre */}
      {shape.barre && (() => {
        const bf = shape.barre.fret;
        const from = shape.barre.fromString; // 1..6 where 1 = high E in ChordShape? We treat fromString/toString as string indices 1-6 low E=1.
        const to = shape.barre.toString;
        // In our data, fromString=6/toString=1 means across all. Map to indices.
        const fromIndex = Math.min(from - 1, to - 1);
        const toIndex = Math.max(from - 1, to - 1);
        const cy = y(bf);
        return <line x1={x(fromIndex)} y1={cy} x2={x(toIndex)} y2={cy} className="barre" strokeWidth={6} strokeLinecap="round" />;
      })()}
      {/* Markers */}
      {shape.frets.map((fret, stringIndex) => {
        const sx = x(stringIndex);
        if (fret === -1) return <text key={stringIndex} x={sx} y={padY - 8} textAnchor="middle" className="mute">×</text>;
        if (fret === 0) return <circle key={stringIndex} cx={sx} cy={padY - 7} r={4} className="open-note" />;
        const cy = y(fret);
        const finger = shape.fingers?.[stringIndex];
        return (
          <g key={stringIndex}>
            <circle cx={sx} cy={cy} r={8} className="finger-dot" />
            {finger && finger > 0 ? <text x={sx} y={cy + 3} textAnchor="middle" className="finger-num">{finger}</text> : null}
          </g>
        );
      })}
    </svg>
  );
}
