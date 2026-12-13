import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, MapPin, Search, X } from 'lucide-react';
import { AHMEDABAD_CORRIDORS } from '../data/ahmedabadCorridors';
import type { CorridorId } from '../types/terramargin';

interface CorridorSearchDropdownProps {
  selectedCorridorId: CorridorId;
  selectedParcelId: string;
  isCustomSelected: boolean;
  onSelectCorridor: (id: CorridorId) => void;
  onSelectParcel: (parcelId: string) => void;
}

export const CorridorSearchDropdown: React.FC<CorridorSearchDropdownProps> = ({
  selectedCorridorId,
  selectedParcelId,
  isCustomSelected,
  onSelectCorridor,
  onSelectParcel,
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const activeCorridor = useMemo(
    () => AHMEDABAD_CORRIDORS.find((c) => c.id === selectedCorridorId) ?? AHMEDABAD_CORRIDORS[0],
    [selectedCorridorId]
  );

  // Close on outside click
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery('');
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const q = query.trim().toLowerCase();

  const filteredCorridors = useMemo(() => {
    if (!q) return AHMEDABAD_CORRIDORS;
    return AHMEDABAD_CORRIDORS.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.parcels.some((p) => p.name.toLowerCase().includes(q))
    );
  }, [q]);

  const matchingParcels = useMemo(() => {
    if (!q) return [];
    return AHMEDABAD_CORRIDORS.flatMap((c) => c.parcels).filter((p) =>
      p.name.toLowerCase().includes(q)
    );
  }, [q]);

  const displayLabel = isCustomSelected
    ? 'Custom Plot'
    : `${activeCorridor.name} (${activeCorridor.parcels.length} plots)`;

  return (
    <div ref={wrapperRef} className="relative">
      <div className="flex items-center gap-1.5 rounded-lg border border-[#E5E2DC] bg-[#F7F6F2] px-2.5 py-1 focus-within:border-[#18181B] focus-within:bg-white transition">
        <Search className="h-3.5 w-3.5 text-[#64625D] shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={open ? query : ''}
          placeholder={displayLabel}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!open) setOpen(true);
          }}
          className="w-44 sm:w-52 bg-transparent text-xs font-medium text-[#18181B] placeholder:text-[#18181B] focus:outline-none focus:placeholder:text-[#64625D]"
        />
        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            className="text-[#64625D] hover:text-[#18181B]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="text-[#64625D] hover:text-[#18181B]"
          >
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {open && (
        <div className="absolute left-0 top-full mt-1.5 w-72 max-h-80 overflow-y-auto rounded-xl border border-[#E5E2DC] bg-white p-1.5 shadow-md z-[600]">
          {/* Corridors Section */}
          <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#64625D]">
            Ahmedabad Corridors
          </div>
          {filteredCorridors.length === 0 && matchingParcels.length === 0 ? (
            <div className="px-2.5 py-2 text-xs text-[#64625D]">No matching area or plot</div>
          ) : (
            filteredCorridors.map((c) => {
              const isSelected = !isCustomSelected && selectedCorridorId === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    onSelectCorridor(c.id);
                    setOpen(false);
                    setQuery('');
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition ${
                    isSelected
                      ? 'bg-[#18181B] text-white'
                      : 'text-[#18181B] hover:bg-[#F7F6F2]'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <MapPin className="h-3.5 w-3.5 opacity-70" />
                    {c.name}
                  </span>
                  <span
                    className={`text-[11px] tabular-nums ${
                      isSelected ? 'text-white/80' : 'text-[#64625D]'
                    }`}
                  >
                    {c.parcels.length} plots
                  </span>
                </button>
              );
            })
          )}

          {/* Matching Individual Plots when user types */}
          {matchingParcels.length > 0 && (
            <>
              <div className="mt-1.5 border-t border-[#E5E2DC] px-2 pt-2 pb-1 text-[10px] font-semibold uppercase tracking-wide text-[#64625D]">
                Matching Plots
              </div>
              {matchingParcels.slice(0, 8).map((p) => {
                const isSelected = !isCustomSelected && selectedParcelId === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      onSelectParcel(p.id);
                      setOpen(false);
                      setQuery('');
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition ${
                      isSelected
                        ? 'bg-[#166534]/10 text-[#166534] font-semibold'
                        : 'text-[#18181B] hover:bg-[#F7F6F2]'
                    }`}
                  >
                    <span className="truncate">{p.name}</span>
                  </button>
                );
              })}
            </>
          )}
        </div>
      )}
    </div>
  );
};
