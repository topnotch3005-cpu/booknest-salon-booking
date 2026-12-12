// components/DateFilter.tsx
type Props = {
  value: string; // "YYYY-MM-DD"
  onChange: (date: string) => void;
};

const todayLocal = () => new Date().toLocaleDateString("en-CA");

const shiftDate = (iso: string, days: number) => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};

export default function DateFilter({ value, onChange }: Props) {
  const isToday = value === todayLocal();

  return (
    <div className="flex items-center gap-2">

    {!isToday && (
        <button
          type="button"
          onClick={() => onChange(todayLocal())}
          className="h-10 rounded-full border px-4 text-sm text-white hover:bg-[var(--primary-hover)]"
        >
          Today
        </button>
      )}
      <button
        type="button"
        aria-label="Previous day"
        onClick={() => onChange(shiftDate(value, -1))}
        className="h-10 w-10 rounded-full flex justify-center items-center border text-white hover:bg-[var(--primary-hover)]"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-left preview-icon"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
      </button>

      <input
        type="date"
        value={value}
        onChange={(e) => e.target.value && onChange(e.target.value)}
        className="h-10 rounded-full border px-4 text-white"
        aria-label="Pick a date"
      />

      <button
        type="button"
        aria-label="Next day"
        onClick={() => onChange(shiftDate(value, 1))}
        className="h-10 w-10 flex justify-center items-center rounded-full text-white border hover:bg-[var(--primary-hover)]"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right preview-icon"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        
      </button>
    </div>
  );
}