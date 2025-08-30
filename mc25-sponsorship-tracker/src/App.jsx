import React, { useEffect, useMemo, useState } from "react";

const CATEGORIES = [
  "Education",
  "Bank",
  "F&B",
  "Catering",
  "Transportation",
  "Insurance",
  "Telecommunication",
  "Tech",
  "Others",
];

const STATUSES = [
  "Prospecting",
  "Reached Out",
  "In Discussion",
  "Pending Confirmation",
  "Confirmed",
  "Rejected",
];

const TIERS = ["Diamond", "Gold", "Silver", "Bronze", "In‑Kind", "TBD"];

function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
function classNames(...c) { return c.filter(Boolean).join(" "); }
function numberOrZero(v) { const n = Number(v); return Number.isFinite(n) ? n : 0; }

const pillByStatus = {
  Prospecting: "bg-zinc-100 text-zinc-800",
  "Reached Out": "bg-blue-100 text-blue-800",
  "In Discussion": "bg-amber-100 text-amber-800",
  "Pending Confirmation": "bg-yellow-100 text-yellow-800",
  Confirmed: "bg-emerald-100 text-emerald-800",
  Rejected: "bg-rose-100 text-rose-800",
};

const seedData = [
  // Education
  { id: uid(), category: "Education", company: "AUPP", contactPerson: "", position: "", phone: "", email: "", status: "Confirmed", tier: "Bronze", boothCount: 1, cashValue: 1232, inKindValue: 0, remark: "Confirmed – Bronze + 1x Booth (20% off)", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
  { id: uid(), category: "Education", company: "De Montfort", contactPerson: "Dy", position: "", phone: "", email: "", status: "Reached Out", tier: "TBD", boothCount: 0, cashValue: 0, inKindValue: 0, remark: "Emailed by Dy", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
  { id: uid(), category: "Education", company: "CAM ASEAN", contactPerson: "", position: "", phone: "", email: "", status: "Pending Confirmation", tier: "Diamond", boothCount: 2, cashValue: 3448, inKindValue: 1800, remark: "Pending – Diamond – 2x Booth (20% off); $3,448 cash + $1,800 in‑kind (Scholarship for Lucky Draw)", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
  { id: uid(), category: "Education", company: "SpringBoard", contactPerson: "", position: "", phone: "", email: "", status: "In Discussion", tier: "TBD", boothCount: 0, cashValue: 0, inKindValue: 0, remark: "Referred to their team; pending team to contact", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
  // Bank
  { id: uid(), category: "Bank", company: "Wing Bank", contactPerson: "", position: "", phone: "", email: "", status: "Pending Confirmation", tier: "TBD", boothCount: 0, cashValue: 0, inKindValue: 0, remark: "Pending Cellcard", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
  { id: uid(), category: "Bank", company: "Canadia", contactPerson: "", position: "", phone: "", email: "", status: "Pending Confirmation", tier: "TBD", boothCount: 0, cashValue: 0, inKindValue: 0, remark: "Expect response by 22 Aug", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
  { id: uid(), category: "Bank", company: "Sathapana", contactPerson: "", position: "", phone: "", email: "", status: "Reached Out", tier: "TBD", boothCount: 0, cashValue: 0, inKindValue: 0, remark: "Emailed", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
  // F&B
  { id: uid(), category: "F&B", company: "Vital", contactPerson: "", position: "", phone: "", email: "", status: "In Discussion", tier: "In‑Kind", boothCount: 0, cashValue: 0, inKindValue: 0, remark: "150 × 330ml water", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
  { id: uid(), category: "F&B", company: "Mee Chiet", contactPerson: "Dy", position: "", phone: "", email: "", status: "In Discussion", tier: "TBD", boothCount: 0, cashValue: 0, inKindValue: 0, remark: "Dy’s communicating", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
  { id: uid(), category: "F&B", company: "Hi‑Tech", contactPerson: "Liz", position: "", phone: "", email: "", status: "In Discussion", tier: "TBD", boothCount: 0, cashValue: 0, inKindValue: 0, remark: "Liz’s communicating", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
  // Catering
  { id: uid(), category: "Catering", company: "BOSS Coffee & Catering", contactPerson: "", position: "", phone: "", email: "", status: "In Discussion", tier: "TBD", boothCount: 0, cashValue: 0, inKindValue: 0, remark: "In discussion", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
  // Transportation
  { id: uid(), category: "Transportation", company: "Grab", contactPerson: "", position: "", phone: "", email: "", status: "In Discussion", tier: "In‑Kind", boothCount: 0, cashValue: 0, inKindValue: 3080, remark: "Unattractive in‑kind offer; unrealistic requirements; no booth; not rejected yet", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
  { id: uid(), category: "Transportation", company: "Move", contactPerson: "", position: "", phone: "", email: "", status: "In Discussion", tier: "In‑Kind", boothCount: 1, cashValue: 0, inKindValue: 3000, remark: "Less demanding; needs 1× booth", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
  { id: uid(), category: "Transportation", company: "TADA", contactPerson: "", position: "", phone: "", email: "", status: "Pending Confirmation", tier: "TBD", boothCount: 0, cashValue: 0, inKindValue: 0, remark: "Reached out on 21 Aug; pending management review", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
  // Insurance
  { id: uid(), category: "Insurance", company: "Manulife", contactPerson: "Dy", position: "", phone: "", email: "", status: "In Discussion", tier: "TBD", boothCount: 0, cashValue: 0, inKindValue: 0, remark: "Dy’s communicating", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
  // Telecommunication
  { id: uid(), category: "Telecommunication", company: "Cellcard", contactPerson: "Dy", position: "", phone: "", email: "", status: "In Discussion", tier: "TBD", boothCount: 0, cashValue: 0, inKindValue: 0, remark: "Dy’s communicating", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
  { id: uid(), category: "Telecommunication", company: "Ezecom", contactPerson: "", position: "", phone: "", email: "", status: "Pending Confirmation", tier: "TBD", boothCount: 0, cashValue: 0, inKindValue: 0, remark: "Pending Cellcard", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
  // Tech
  { id: uid(), category: "Tech", company: "Xiaomi", contactPerson: "", position: "", phone: "", email: "", status: "Reached Out", tier: "TBD", boothCount: 0, cashValue: 0, inKindValue: 0, remark: "Emailed", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
  { id: uid(), category: "Tech", company: "OPPO", contactPerson: "", position: "", phone: "", email: "", status: "Reached Out", tier: "TBD", boothCount: 0, cashValue: 0, inKindValue: 0, remark: "Emailed", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
  { id: uid(), category: "Tech", company: "Arrow Dot", contactPerson: "", position: "", phone: "", email: "", status: "Reached Out", tier: "TBD", boothCount: 0, cashValue: 0, inKindValue: 0, remark: "Emailed", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
  { id: uid(), category: "Tech", company: "AI Farm Robotics", contactPerson: "", position: "", phone: "", email: "", status: "Reached Out", tier: "TBD", boothCount: 0, cashValue: 0, inKindValue: 0, remark: "Emailed", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
  // Others
  { id: uid(), category: "Others", company: "Royal Group PPSEZ", contactPerson: "", position: "", phone: "", email: "", status: "Reached Out", tier: "TBD", boothCount: 0, cashValue: 0, inKindValue: 0, remark: "Recently followed up", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
  { id: uid(), category: "Others", company: "OCIC", contactPerson: "", position: "", phone: "", email: "", status: "Reached Out", tier: "TBD", boothCount: 0, cashValue: 0, inKindValue: 0, remark: "Followed up; no response", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
  { id: uid(), category: "Others", company: "Sabay Digital", contactPerson: "", position: "", phone: "", email: "", status: "Reached Out", tier: "TBD", boothCount: 0, cashValue: 0, inKindValue: 0, remark: "Emailed", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
  { id: uid(), category: "Others", company: "EuroCham", contactPerson: "Dy", position: "", phone: "", email: "", status: "Pending Confirmation", tier: "TBD", boothCount: 0, cashValue: 0, inKindValue: 0, remark: "Dy’s communicating; pending decision", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
  { id: uid(), category: "Others", company: "AmCham", contactPerson: "Dy", position: "", phone: "", email: "", status: "Pending Confirmation", tier: "TBD", boothCount: 0, cashValue: 0, inKindValue: 0, remark: "Dy’s communicating", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
  { id: uid(), category: "Others", company: "Confluences", contactPerson: "", position: "", phone: "", email: "", status: "Reached Out", tier: "TBD", boothCount: 0, cashValue: 0, inKindValue: 0, remark: "Reached out", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
  { id: uid(), category: "Others", company: "Influence Agency", contactPerson: "", position: "", phone: "", email: "", status: "Reached Out", tier: "TBD", boothCount: 0, cashValue: 0, inKindValue: 0, remark: "Followed up; no response", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
  { id: uid(), category: "Others", company: "Khmer Enterprise", contactPerson: "", position: "", phone: "", email: "", status: "Rejected", tier: "TBD", boothCount: 0, cashValue: 0, inKindValue: 0, remark: "Rejected", lastUpdatedBy: "System", lastUpdatedAt: new Date().toISOString() },
];

function loadData() {
  const raw = localStorage.getItem("mc25_sponsor_records_v1");
  if (!raw) return seedData;
  try { const parsed = JSON.parse(raw); return Array.isArray(parsed) ? parsed : seedData; } catch { return seedData; }
}
function saveData(rows) { localStorage.setItem("mc25_sponsor_records_v1", JSON.stringify(rows)); }

function ExportButton({ rows }) {
  const onExport = () => {
    const header = ["category","company","contactPerson","position","phone","email","status","tier","boothCount","cashValue","inKindValue","remark","lastUpdatedBy","lastUpdatedAt"];
    const csv = [header.join(",")]
      .concat(rows.map(r => header.map(h => String(r[h] ?? "").replaceAll(",", ";")).join(",")))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mc25_sponsorship_export_${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };
  return <button onClick={onExport} className="px-3 py-2 rounded-xl bg-zinc-900 text-white hover:bg-zinc-800 text-sm">Export CSV</button>;
}

function Summary({ rows }) {
  const { totalCash, totalInKind, confirmed, pending } = useMemo(() => {
    let totalCash = 0, totalInKind = 0, confirmed = 0, pending = 0;
    for (const r of rows) {
      totalCash += numberOrZero(r.cashValue);
      totalInKind += numberOrZero(r.inKindValue);
      if (r.status === "Confirmed") confirmed++;
      if (r.status === "Pending Confirmation") pending++;
    }
    return { totalCash, totalInKind, confirmed, pending };
  }, [rows]);

  const Card = ({ title, value, sub }) => (
    <div className="p-4 rounded-2xl shadow-sm bg-white border">
      <div className="text-sm text-zinc-500">{title}</div>
      <div className="text-2xl font-semibold">{value}</div>
      {sub && <div className="text-xs text-zinc-400 mt-1">{sub}</div>}
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
      <Card title="Total Cash (USD)" value={totalCash.toLocaleString()} />
      <Card title="Total In‑Kind (USD)" value={totalInKind.toLocaleString()} />
      <Card title="Confirmed Deals" value={confirmed} />
      <Card title="Pending Confirmations" value={pending} />
    </div>
  );
}

function EditorModal({ open, onClose, initial, onSave }) {
  const [form, setForm] = useState(
    initial || {
      category: CATEGORIES[0],
      company: "",
      contactPerson: "",
      position: "",
      phone: "",
      email: "",
      status: STATUSES[0],
      tier: "TBD",
      boothCount: 0,
      cashValue: 0,
      inKindValue: 0,
      remark: "",
      lastUpdatedBy: "You",
      lastUpdatedAt: new Date().toISOString(),
    }
  );

  useEffect(() => { if (initial) setForm(initial); }, [initial]);
  if (!open) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: (name.includes("Value") || name === "boothCount") ? Number(value) : value }));
  };
  const save = () => { onSave({ ...form, id: form.id || uid(), lastUpdatedAt: new Date().toISOString() }); };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl w-full max-w-3xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">{form.id ? "Edit Prospect" : "New Prospect"}</h3>
          <button className="text-zinc-500 hover:text-zinc-800" onClick={onClose}>✕</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div><label className="text-sm text-zinc-500">Category</label><select name="category" value={form.category} onChange={handleChange} className="mt-1 w-full border rounded-xl p-2">{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></div>
          <div><label className="text-sm text-zinc-500">Company</label><input name="company" value={form.company} onChange={handleChange} className="mt-1 w-full border rounded-xl p-2" /></div>
          <div><label className="text-sm text-zinc-500">Contact Person</label><input name="contactPerson" value={form.contactPerson} onChange={handleChange} className="mt-1 w-full border rounded-xl p-2" /></div>
          <div><label className="text-sm text-zinc-500">Position</label><input name="position" value={form.position} onChange={handleChange} className="mt-1 w-full border rounded-xl p-2" /></div>
          <div><label className="text-sm text-zinc-500">Phone</label><input name="phone" value={form.phone} onChange={handleChange} className="mt-1 w-full border rounded-xl p-2" /></div>
          <div><label className="text-sm text-zinc-500">Email</label><input name="email" value={form.email} onChange={handleChange} className="mt-1 w-full border rounded-xl p-2" /></div>
          <div><label className="text-sm text-zinc-500">Status</label><select name="status" value={form.status} onChange={handleChange} className="mt-1 w-full border rounded-xl p-2">{STATUSES.map((s) => <option key={s}>{s}</option>)}</select></div>
          <div><label className="text-sm text-zinc-500">Anticipated Tier</label><select name="tier" value={form.tier} onChange={handleChange} className="mt-1 w-full border rounded-xl p-2">{TIERS.map((t) => <option key={t}>{t}</option>)}</select></div>
          <div><label className="text-sm text-zinc-500">Booth (count)</label><input type="number" name="boothCount" value={form.boothCount} onChange={handleChange} className="mt-1 w-full border rounded-xl p-2" /></div>
          <div><label className="text-sm text-zinc-500">Cash Value (USD)</label><input type="number" name="cashValue" value={form.cashValue} onChange={handleChange} className="mt-1 w-full border rounded-xl p-2" /></div>
          <div><label className="text-sm text-zinc-500">In‑Kind Value (USD)</label><input type="number" name="inKindValue" value={form.inKindValue} onChange={handleChange} className="mt-1 w-full border rounded-xl p-2" /></div>
          <div className="md:col-span-2"><label className="text-sm text-zinc-500">Remark</label><textarea name="remark" value={form.remark} onChange={handleChange} className="mt-1 w-full border rounded-xl p-2" rows={3} /></div>
          <div><label className="text-sm text-zinc-500">Last Updated By</label><input name="lastUpdatedBy" value={form.lastUpdatedBy} onChange={handleChange} className="mt-1 w-full border rounded-xl p-2" /></div>
        </div>
        <div className="flex items-center justify-end gap-2">
          <button onClick={onClose} className="px-3 py-2 rounded-xl border text-sm">Cancel</button>
          <button onClick={save} className="px-3 py-2 rounded-xl bg-zinc-900 text-white hover:bg-zinc-800 text-sm">Save</button>
        </div>
      </div>
    </div>
  );
}

function Table({ rows, onEdit, onDelete }) {
  return (
    <div className="overflow-auto border rounded-2xl">
      <table className="min-w-full text-sm">
        <thead className="bg-zinc-50 text-zinc-600">
          <tr>
            <th className="text-left p-3">Company</th>
            <th className="text-left p-3">Category</th>
            <th className="text-left p-3">Contact</th>
            <th className="text-left p-3">Status</th>
            <th className="text-left p-3">Tier</th>
            <th className="text-right p-3">Booth</th>
            <th className="text-right p-3">Cash</th>
            <th className="text-right p-3">In‑Kind</th>
            <th className="text-left p-3">Remark</th>
            <th className="text-left p-3">Updated</th>
            <th className="p-3"></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-t">
              <td className="p-3 font-medium">{r.company}</td>
              <td className="p-3">{r.category}</td>
              <td className="p-3">
                <div className="text-zinc-900">{r.contactPerson || "—"}</div>
                <div className="text-xs text-zinc-500">{r.email || r.phone || ""}</div>
              </td>
              <td className="p-3">
                <span className={classNames("px-2 py-1 rounded-full text-xs", pillByStatus[r.status] || "bg-zinc-100 text-zinc-800")}>{r.status}</span>
              </td>
              <td className="p-3">{r.tier}</td>
              <td className="p-3 text-right">{numberOrZero(r.boothCount)}</td>
              <td className="p-3 text-right">{numberOrZero(r.cashValue).toLocaleString()}</td>
              <td className="p-3 text-right">{numberOrZero(r.inKindValue).toLocaleString()}</td>
              <td className="p-3 max-w-xl truncate" title={r.remark}>{r.remark}</td>
              <td className="p-3 text-xs text-zinc-500">{new Date(r.lastUpdatedAt).toLocaleString()}</td>
              <td className="p-3 whitespace-nowrap text-right">
                <button className="px-2 py-1 text-xs border rounded-lg mr-2" onClick={() => onEdit(r)}>Edit</button>
                <button className="px-2 py-1 text-xs border rounded-lg text-rose-600" onClick={() => onDelete(r.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function App() {
  const [rows, setRows] = useState(loadData());
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [tier, setTier] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  useEffect(() => { saveData(rows); }, [rows]);

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      if (category !== "All" && r.category !== category) return false;
      if (status !== "All" && r.status !== status) return false;
      if (tier !== "All" && r.tier !== tier) return false;
      const q = query.trim().toLowerCase();
      if (!q) return true;
      return (
        r.company.toLowerCase().includes(q) ||
        (r.contactPerson || "").toLowerCase().includes(q) ||
        (r.email || "").toLowerCase().includes(q) ||
        (r.remark || "").toLowerCase().includes(q)
      );
    });
  }, [rows, query, category, status, tier]);

  const handleSave = (rec) => {
    setRows((prev) => {
      const exists = prev.findIndex((p) => p.id === rec.id);
      if (exists >= 0) { const next = [...prev]; next[exists] = rec; return next; }
      return [rec, ...prev];
    });
    setModalOpen(false); setEditing(null);
  };
  const handleDelete = (id) => {
    if (!confirm("Delete this record?")) return;
    setRows((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-zinc-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold">M&amp;C 2025 Sponsorship Tracker</h1>
            <p className="text-zinc-500 text-sm mt-1">Centralized, editable tracker for sponsors, values, booths, and status. Export as CSV. (Local-only demo. Connect a DB for multi-user.)</p>
          </div>
          <div className="flex items-center gap-2">
            <ExportButton rows={filtered} />
            <button className="px-3 py-2 rounded-xl bg-black text-white hover:bg-zinc-800 text-sm" onClick={() => { setEditing(null); setModalOpen(true); }}>New Prospect</button>
          </div>
        </div>

        <Summary rows={filtered} />

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          <input placeholder="Search company, contact, email, remark…" value={query} onChange={(e) => setQuery(e.target.value)} className="w-full border rounded-xl p-2" />
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border rounded-xl p-2">
            <option>All</option>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full border rounded-xl p-2">
            <option>All</option>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
          <select value={tier} onChange={(e) => setTier(e.target.value)} className="w-full border rounded-xl p-2">
            <option>All</option>
            {TIERS.map((t) => <option key={t}>{t}</option>)}
          </select>
          <div className="flex items-center gap-2">
            <button className="px-3 py-2 rounded-xl border text-sm" onClick={() => { setCategory("All"); setStatus("All"); setTier("All"); setQuery(""); }}>Reset</button>
          </div>
        </div>

        <Table rows={filtered} onEdit={(r) => { setEditing(r); setModalOpen(true); }} onDelete={handleDelete} />

        <p className="text-xs text-zinc-400">Tip: Export to CSV to share with stakeholders.</p>
      </div>

      <EditorModal open={modalOpen} onClose={() => { setModalOpen(false); setEditing(null); }} initial={editing} onSave={handleSave} />
    </div>
  );
}
