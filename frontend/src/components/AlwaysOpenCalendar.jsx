import { useMemo, useState, useEffect } from "react";

function startOfDay(d) { const x = new Date(d); x.setHours(0,0,0,0); return x; }
function isSameDay(a, b) {
  if (!a || !b) return false;
  const da = new Date(a);
  const db = new Date(b);
  return (
    da.getFullYear() === db.getFullYear() &&
    da.getMonth() === db.getMonth() &&
    da.getDate() === db.getDate()
  );
}
 
export default function AlwaysOpenCalendar() {
  const [cursor, setCursor] = useState(new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [selected, setSelected] = useState(null);
  const [events, setEvents] = useState([]);
  const today = startOfDay(new Date());

  const { weeks, monthLabel } = useMemo(() => {
    const year = cursor.getFullYear();
    const month = cursor.getMonth();
    const firstOfMonth = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const startWeekday = firstOfMonth.getDay();

    const cells = [];
    for (let i = 0; i < startWeekday; i++) {
      const d = new Date(year, month, i - startWeekday + 1);
      cells.push({ date: d, inMonth: false });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({ date: new Date(year, month, d), inMonth: true });
    }
    while (cells.length % 7 !== 0) {
      const last = cells[cells.length - 1].date;
      cells.push({ date: new Date(last.getFullYear(), last.getMonth(), last.getDate() + 1), inMonth: false });
    }

    const weeks = [];
    for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
    const monthLabel = cursor.toLocaleString(undefined, { month: "long", year: "numeric" });

    return { weeks, monthLabel };
  }, [cursor]);

  // fetch events from backend (same as before)
  useEffect(() => {
    async function loadEvents() {
      try {
        const res = await fetch(`http://116.202.210.102:9000/calendar/events?year=${today.getFullYear()}`);
        const data = await res.json();
        setEvents(data.events || []);
      } catch (err) {
        console.error("Failed to load events:", err);
        setEvents([]);
      }
    }
    loadEvents();
  }, []);

  const selectDate = (d) => setSelected(d);

  const shownDate = selected || today;
  const dailyEvents = events.filter(ev => isSameDay(ev.date, shownDate));

  return (
    <div className="space-y-4">
      {/* Calendar */}
      <div className="rounded-xl p-3 bg-white/60 text-slate-800 shadow">
        {/* Navigation header */}
        <div className="flex items-center justify-between mb-2">
          <button
            onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}
            className="px-2 py-1 rounded hover:bg-emerald-100 text-emerald-700"
          >
            ‹
          </button>
          <div className="font-semibold">{monthLabel}</div>
          <button
            onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}
            className="px-2 py-1 rounded hover:bg-emerald-100 text-emerald-700"
          >
            ›
          </button>
        </div>

        <div className="grid grid-cols-7 text-xs text-slate-600 mb-1">
          {["Su","Mo","Tu","We","Th","Fr","Sa"].map((d) => (
            <div key={d} className="text-center py-1">{d}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {weeks.flat().map(({ date, inMonth }, idx) => {
            const isToday = isSameDay(date, today);
            const isSelected = isSameDay(date, selected);

            return (
              <button
                key={idx}
                onClick={() => selectDate(date)}
                className={[
                  "aspect-square rounded-md text-sm flex items-center justify-center transition",
                  inMonth ? "text-slate-800" : "text-slate-400",
                  isSelected ? "bg-emerald-500 text-white" : "hover:bg-black/5",
                  isToday && !isSelected ? "ring-1 ring-emerald-500" : ""
                ].join(" ")}
              >
                {date.getDate()}
              </button>
            );
          })}
        </div>

        {/* Today shortcut */}
        <div className="flex justify-center mt-2">
          <button
            onClick={() => setCursor(new Date(today.getFullYear(), today.getMonth(), 1))}
            className="text-xs px-2 py-1 rounded-full bg-emerald-500 text-white font-bold hover:bg-emerald-600"
          >
            Today
          </button>
        </div>
      </div>

      {/* Events card */}
      <div className="rounded-xl p-3 bg-white/70 text-slate-800 shadow">
        <h3 className="font-semibold mb-2">{shownDate.toDateString()} Events</h3>
        {dailyEvents.length > 0 ? (
          <ul className="list-disc list-inside space-y-1">
            {dailyEvents.map((ev, i) => (
              <li key={i}>{ev.summary}</li>
            ))}
          </ul>
        ) : (
          <p className="text-slate-500">No events found.</p>
        )}
      </div>
    </div>
  );
}
