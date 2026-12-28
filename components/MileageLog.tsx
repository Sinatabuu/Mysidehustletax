"use client";

import { useEffect, useMemo, useState } from "react";

type Trip = { id: string; date: string; miles: number; purpose: string };

const KEY = "gigtaxkit.mileage";
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const num = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
const halfOf = (d: string) => (new Date(d + "T00:00:00").getMonth() < 6 ? "H1" : "H2");
const uid = () => (typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()));

const SEED: Trip[] = [
  { id: uid(), date: "2026-03-14", miles: 82, purpose: "Uber shifts" },
  { id: uid(), date: "2026-08-02", miles: 64, purpose: "DoorDash deliveries" },
  { id: uid(), date: "2026-10-19", miles: 37, purpose: "Client meeting" },
];

export default function MileageLog() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [date, setDate] = useState("2026-07-01");
  const [miles, setMiles] = useState("");
  const [purpose, setPurpose] = useState("");
  const [query, setQuery] = useState("");
  const [half, setHalf] = useState("All");
  const [sort, setSort] = useState("Newest");
  const [bracket, setBracket] = useState(0.22);
  const [editId, setEditId] = useState<string | null>(null);
  const [eDate, setEDate] = useState("");
  const [eMiles, setEMiles] = useState("");
  const [ePurpose, setEPurpose] = useState("");
  const [toast, setToast] = useState<{ msg: string; undo: Trip[] | null } | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      setTrips(raw ? JSON.parse(raw) : SEED);
    } catch { setTrips(SEED); }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) { try { window.localStorage.setItem(KEY, JSON.stringify(trips)); } catch {} }
  }, [trips, loaded]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(t);
  }, [toast]);

  const totals = useMemo(() => {
    const h1 = trips.filter((t) => halfOf(t.date) === "H1").reduce((s, t) => s + t.miles, 0);
    const h2 = trips.filter((t) => halfOf(t.date) === "H2").reduce((s, t) => s + t.miles, 0);
    const deduction = h1 * 0.725 + h2 * 0.76;
    return { h1, h2, all: h1 + h2, deduction, saved: deduction * bracket };
  }, [trips, bracket]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = trips.filter((t) => {
      if (half !== "All" && halfOf(t.date) !== half) return false;
      if (q && !t.purpose.toLowerCase().includes(q)) return false;
      return true;
    });
    if (sort === "Newest") list = [...list].sort((a, b) => b.date.localeCompare(a.date));
    if (sort === "Oldest") list = [...list].sort((a, b) => a.date.localeCompare(b.date));
    if (sort === "Most miles") list = [...list].sort((a, b) => b.miles - a.miles);
    return list;
  }, [trips, query, half, sort]);

  const add = () => {
    const mi = parseFloat(miles);
    if (!date || !isFinite(mi) || mi <= 0) return;
    setTrips((t) => [{ id: uid(), date, miles: mi, purpose: purpose.trim() || "Business" }, ...t]);
    setMiles(""); setPurpose("");
  };

  const startEdit = (t: Trip) => { setEditId(t.id); setEDate(t.date); setEMiles(String(t.miles)); setEPurpose(t.purpose); };
  const saveEdit = () => {
    const mi = parseFloat(eMiles);
    if (!editId || !eDate || !isFinite(mi) || mi <= 0) return;
    setTrips((t) => t.map((x) => x.id === editId ? { ...x, date: eDate, miles: mi, purpose: ePurpose.trim() || "Business" } : x));
    setEditId(null);
  };
  const remove = (id: string) => {
    const prev = trips;
    setTrips((t) => t.filter((x) => x.id !== id));
    setToast({ msg: "Trip deleted", undo: prev });
  };
  const clearAll = () => { const prev = trips; setTrips([]); setToast({ msg: "Log cleared", undo: prev }); };

  const exportCsv = () => {
    const rows = [["date", "miles", "purpose", "half"], ...visible.map((t) => [t.date, String(t.miles), t.purpose, halfOf(t.date)])];
    const csv = rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url; a.download = "mileage-log-2026.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  const input = "rounded-lg border border-line bg-white px-3 py-2.5 text-sm outline-none transition-colors focus:border-brand-purple";

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="receipt rounded-2xl p-5 text-center">
          <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">Total miles</p>
          <p className="mt-1 font-mono text-3xl font-extrabold text-brand-ink tabular-nums">{num.format(totals.all)}</p>
        </div>
        <div className="rounded-2xl border border-line bg-white p-5 text-center shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">Jan - Jun (72.5c)</p>
          <p className="mt-1 font-mono text-3xl font-extrabold text-brand-purple tabular-nums">{num.format(totals.h1)}</p>
        </div>
        <div className="rounded-2xl border border-line bg-white p-5 text-center shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">Jul - Dec (76c)</p>
          <p className="mt-1 font-mono text-3xl font-extrabold text-brand-teal-deep tabular-nums">{num.format(totals.h2)}</p>
        </div>
        <div className="rounded-2xl bg-money/10 p-5 text-center">
          <p className="text-[11px] font-bold uppercase tracking-wider text-money">Deduction</p>
          <p className="mt-1 font-mono text-3xl font-extrabold text-money tabular-nums">{usd.format(totals.deduction)}</p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-end gap-3">
          <label className="flex flex-col gap-1 text-xs font-semibold text-gray-500">Date
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={input} />
          </label>
          <label className="flex flex-col gap-1 text-xs font-semibold text-gray-500">Miles
            <input type="number" min="0" step="0.1" value={miles} onChange={(e) => setMiles(e.target.value)} placeholder="0" className={input + " w-28"} />
          </label>
          <label className="flex flex-1 flex-col gap-1 text-xs font-semibold text-gray-500">Purpose
            <input value={purpose} onChange={(e) => setPurpose(e.target.value)} placeholder="Uber shifts, deliveries..." className={input} />
          </label>
          <button type="button" onClick={add} className="rounded-lg bg-brand-purple px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-purple-deep">Add trip</button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-4">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search purpose..." aria-label="Search trips" className={input + " min-w-[160px] flex-1"} />
          <select value={half} onChange={(e) => setHalf(e.target.value)} aria-label="Filter by half" className={input}>
            <option>All</option><option>H1</option><option>H2</option>
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort trips" className={input}>
            <option>Newest</option><option>Oldest</option><option>Most miles</option>
          </select>
          <select value={bracket} onChange={(e) => setBracket(Number(e.target.value))} aria-label="Tax bracket" className={input}>
            {[0.10, 0.12, 0.22, 0.24, 0.32].map((b) => <option key={b} value={b}>{Math.round(b * 100)}% bracket</option>)}
          </select>
          <button type="button" onClick={exportCsv} className="rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-bold text-brand-ink hover:border-brand-purple/50">Export CSV</button>
          <button type="button" onClick={clearAll} className="rounded-lg px-4 py-2.5 text-sm font-semibold text-gray-500 hover:text-danger hover:underline">Clear</button>
        </div>
        <p className="mt-3 text-xs text-gray-500">Est. tax saved at {Math.round(bracket * 100)}%: <span className="font-bold text-money">{usd.format(totals.saved)}</span> - saved in your browser, export for your records.</p>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
        {visible.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-lg font-bold text-brand-ink">No trips yet</p>
            <p className="mt-2 text-sm text-gray-600">Add your first business trip above - every mile is money.</p>
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-brand-purple text-white">
              <tr><th className="p-3 font-semibold">Date</th><th className="p-3 font-semibold">Miles</th><th className="p-3 font-semibold">Purpose</th><th className="p-3 font-semibold">Half</th><th className="p-3 font-semibold">Actions</th></tr>
            </thead>
            <tbody>
              {visible.map((t) => (
                <tr key={t.id} className="border-t border-line">
                  {editId === t.id ? (
                    <>
                      <td className="p-2"><input type="date" value={eDate} onChange={(e) => setEDate(e.target.value)} className={input} /></td>
                      <td className="p-2"><input type="number" value={eMiles} onChange={(e) => setEMiles(e.target.value)} className={input + " w-24"} /></td>
                      <td className="p-2"><input value={ePurpose} onChange={(e) => setEPurpose(e.target.value)} className={input} /></td>
                      <td className="p-2 font-mono text-xs">{halfOf(eDate || t.date)}</td>
                      <td className="p-2">
                        <button type="button" onClick={saveEdit} className="mr-2 font-bold text-money hover:underline">Save</button>
                        <button type="button" onClick={() => setEditId(null)} className="font-semibold text-gray-500 hover:underline">Cancel</button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="p-3 font-mono text-xs">{t.date}</td>
                      <td className="p-3 font-mono font-bold text-brand-purple tabular-nums">{num.format(t.miles)}</td>
                      <td className="p-3 text-gray-600">{t.purpose}</td>
                      <td className="p-3"><span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${halfOf(t.date) === "H1" ? "bg-brand-purple/10 text-brand-purple" : "bg-brand-teal/15 text-brand-teal-deep"}`}>{halfOf(t.date)}</span></td>
                      <td className="p-3">
                        <button type="button" onClick={() => startEdit(t)} className="mr-3 font-semibold text-brand-teal-deep hover:underline">Edit</button>
                        <button type="button" onClick={() => remove(t.id)} className="font-semibold text-gray-500 hover:text-danger hover:underline">Delete</button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {toast ? (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
          <div className="flex items-center gap-4 rounded-xl bg-brand-ink px-5 py-3 text-sm text-white shadow-2xl">
            <span>{toast.msg}</span>
            {toast.undo ? <button type="button" onClick={() => { setTrips(toast.undo as Trip[]); setToast(null); }} className="font-bold text-brand-teal hover:underline">Undo</button> : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}