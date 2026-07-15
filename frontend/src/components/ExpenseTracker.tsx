import React, { useState } from "react";
import { Plus, Trash, Wallet, AlertTriangle, ShieldCheck } from "lucide-react";

export interface ExpenseRecord {
  id: string;
  title: string;
  amount: number;
  category: "Food" | "Transport" | "Accommodation" | "Leisure" | "Shopping";
  date: string;
}

interface Props {
  initialExpenses: ExpenseRecord[];
  budgetLimit: number;
  onAddExpense: (record: Omit<ExpenseRecord, "id">) => void;
  onDeleteExpense: (id: string) => void;
  onUpdateBudget: (newLimit: number) => void;
}

export const ExpenseTracker: React.FC<Props> = ({
  initialExpenses,
  budgetLimit,
  onAddExpense,
  onDeleteExpense,
  onUpdateBudget,
}) => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<ExpenseRecord["category"]>("Food");
  const [date, setDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [newBudget, setNewBudget] = useState(budgetLimit.toString());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && amount) {
      onAddExpense({
        title: title.trim(),
        amount: parseFloat(amount),
        category,
        date,
      });
      setTitle("");
      setAmount("");
    }
  };

  const handleBudgetApply = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(newBudget);
    if (!isNaN(val) && val > 0) {
      onUpdateBudget(val);
    }
  };

  const totalSpent = initialExpenses.reduce((sum, item) => sum + item.amount, 0);
  const remaining = Math.max(0, budgetLimit - totalSpent);
  const spentPercent = budgetLimit > 0 ? (totalSpent / budgetLimit) * 100 : 0;

  // Calculate category totals
  const categories: ExpenseRecord["category"][] = ["Food", "Transport", "Accommodation", "Leisure", "Shopping"];
  const catTotals = initialExpenses.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + item.amount;
    return acc;
  }, {} as Record<ExpenseRecord["category"], number>);

  const catColors: Record<ExpenseRecord["category"], string> = {
    Food: "#f59e0b",         // Amber
    Transport: "#3b82f6",    // Blue
    Accommodation: "#8b5cf6",// Purple
    Leisure: "#10b981",      // Emerald
    Shopping: "#ec4899",     // Pink
  };

  // SVG Donut Calculations
  const renderDonutChart = () => {
    if (totalSpent === 0) {
      return (
        <circle
          cx="40"
          cy="40"
          r="30"
          fill="transparent"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="6"
        />
      );
    }

    const r = 30;
    const C = 2 * Math.PI * r; // 188.5
    let currentOffset = 0;

    return categories.map((cat) => {
      const val = catTotals[cat] || 0;
      if (val === 0) return null;

      const pct = val / totalSpent;
      const strokeLength = pct * C;
      const strokeGap = C - strokeLength;
      const strokeDashoffset = -currentOffset;

      currentOffset += strokeLength;

      return (
        <circle
          key={cat}
          cx="40"
          cy="40"
          r={r}
          fill="transparent"
          stroke={catColors[cat]}
          strokeWidth="6"
          strokeDasharray={`${strokeLength} ${strokeGap}`}
          strokeDashoffset={strokeDashoffset}
          transform="rotate(-90 40 40)" // Start at top center
          className="transition-all duration-500"
        />
      );
    });
  };

  return (
    <div className="card glass-card p-6 w-full flex flex-col gap-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold flex items-center gap-2 text-emerald-400">
          <Wallet className="text-emerald-400" /> Travel Budget & Expense Calculator
        </h3>
        <p className="text-xs text-slate-400 mt-1">Set limit thresholds and balance ledgers in real-time.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Inputs Column */}
        <div className="flex flex-col gap-4">
          {/* Budget Limit Config */}
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80">
            <h4 className="text-xs font-bold text-slate-300 mb-3">Trip Limit Configuration</h4>
            <form onSubmit={handleBudgetApply} className="flex gap-2">
              <input
                type="number"
                value={newBudget}
                onChange={(e) => setNewBudget(e.target.value)}
                min="1000"
                placeholder="₹ Budget Limit"
                className="px-3 py-1.5 text-xs rounded-xl glass-input w-full"
              />
              <button type="submit" className="px-4 py-1.5 text-xs font-bold rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-900 transition-all">
                Set
              </button>
            </form>

            {/* Budget status alerts */}
            {spentPercent >= 100 ? (
              <div className="mt-4 flex items-start gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-[10px]">
                <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="font-bold block">Limit Exceeded!</strong>
                  <span>Your expenditures exceed your allocated budget pool. Consider reducing costs.</span>
                </div>
              </div>
            ) : spentPercent >= 80 ? (
              <div className="mt-4 flex items-start gap-2 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px]">
                <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="font-bold block">Warning: High Spending!</strong>
                  <span>You have used {Math.round(spentPercent)}% of your trip limits.</span>
                </div>
              </div>
            ) : (
              <div className="mt-4 flex items-start gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px]">
                <ShieldCheck className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="font-bold block">Budget Safe</strong>
                  <span>Allocated funds are within designated safe boundaries.</span>
                </div>
              </div>
            )}
          </div>

          {/* Record Expense Form */}
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80">
            <h4 className="text-xs font-bold text-slate-300 mb-3">Record Expense</h4>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <div>
                <label className="text-[10px] text-slate-400 block mb-1">Description</label>
                <input
                  type="text"
                  placeholder="e.g. Traditional Lunch"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full px-3 py-1.5 text-xs rounded-xl glass-input"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-slate-400 block mb-1">Amount (₹)</label>
                  <input
                    type="number"
                    placeholder="0"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                    min="1"
                    className="w-full px-3 py-1.5 text-xs rounded-xl glass-input"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 block mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ExpenseRecord["category"])}
                    className="w-full px-3 py-1.5 text-xs rounded-xl glass-input"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[10px] text-slate-400 block mb-1">Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="w-full px-3 py-1.5 text-xs rounded-xl glass-input"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-bold text-xs flex items-center justify-center gap-1.5 transition-all mt-2 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Record
              </button>
            </form>
          </div>
        </div>

        {/* Center Donut Chart & Category Progress */}
        <div className="flex flex-col gap-4 p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80">
          <h4 className="text-xs font-bold text-slate-300">Expense Allocation</h4>
          
          <div className="flex justify-center items-center relative py-4">
            <svg className="w-32 h-32" viewBox="0 0 80 80">
              {renderDonutChart()}
            </svg>
            <div className="absolute flex flex-col items-center justify-center text-center pointer-events-none">
              <span className="text-sm font-black text-slate-200">₹{Math.round(totalSpent)}</span>
              <small className="text-[8px] text-slate-500 uppercase tracking-widest mt-0.5">Total Spent</small>
            </div>
          </div>

          {/* Category Progress Bars */}
          <div className="flex flex-col gap-3 mt-2">
            {categories.map((cat) => {
              const val = catTotals[cat] || 0;
              const pct = totalSpent > 0 ? (val / totalSpent) * 100 : 0;
              return (
                <div key={cat} className="flex flex-col gap-1 text-[10px]">
                  <div className="flex justify-between items-center text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: catColors[cat] }}></span>
                      {cat}
                    </span>
                    <strong className="text-slate-200">₹{Math.round(val)} ({Math.round(pct)}%)</strong>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${pct}%`, backgroundColor: catColors[cat] }}
                      className="h-full rounded-full transition-all duration-500"
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Ledger Details */}
        <div className="flex flex-col gap-4 p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 justify-between">
          <div>
            <div className="flex justify-between items-center mb-3">
              <h4 className="text-xs font-bold text-slate-300">Record Ledger</h4>
              <div className="flex gap-2 text-[10px] text-slate-400">
                <span>Remaining: <strong className="text-emerald-400">₹{Math.round(remaining)}</strong></span>
              </div>
            </div>

            <div className="max-h-80 overflow-y-auto space-y-2 pr-1">
              {initialExpenses.length === 0 ? (
                <p className="text-[11px] text-slate-500 text-center py-10">No expenses recorded yet. Use the sidebar input form to add files.</p>
              ) : (
                initialExpenses.map((exp) => (
                  <div
                    key={exp.id}
                    className="flex justify-between items-center p-2.5 rounded-xl bg-slate-950/40 border border-slate-900/60 text-xs"
                  >
                    <div>
                      <h5 className="font-bold text-slate-300">{exp.title}</h5>
                      <div className="flex items-center gap-2 text-[9px] text-slate-500 mt-1">
                        <span>{exp.date}</span>
                        <span>•</span>
                        <span style={{ color: catColors[exp.category] }} className="font-semibold">{exp.category}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <strong className="text-slate-200">₹{exp.amount}</strong>
                      <button
                        onClick={() => onDeleteExpense(exp.id)}
                        className="text-slate-500 hover:text-red-400 p-1 hover:bg-slate-800/50 rounded-lg transition-all cursor-pointer"
                        title="Delete record"
                      >
                        <Trash className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
