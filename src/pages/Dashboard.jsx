import { useState, useEffect } from "react";
import { transactions } from "../data/transactions";
import Card from "../components/Card";
import TransactionTable from "../components/TransactionTable";

export default function Dashboard({ role }) {
  const [list, setList] = useState(transactions);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    date: "",
    category: "",
    amount: "",
    type: "expense",
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addTransaction = () => {
    if (!form.date || !form.category || !form.amount) {
      alert("Fill all fields");
      return;
    }

    setList([
      { id: Date.now(), ...form, amount: Number(form.amount) },
      ...list,
    ]);

    setForm({ date: "", category: "", amount: "", type: "expense" });
  };

  const updateTransaction = () => {
    setList(
      list.map((item) =>
        item.id === editId
          ? { ...item, ...form, amount: Number(form.amount) }
          : item
      )
    );
    setEditId(null);
    setForm({ date: "", category: "", amount: "", type: "expense" });
  };

  const deleteTransaction = (id) => {
    setList(list.filter((item) => item.id !== id));
  };

  const startEdit = (item) => {
    setEditId(item.id);
    setForm(item);
  };

  const filtered = list.filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  const sortByAmount = () => {
    setList([...list].sort((a, b) => b.amount - a.amount));
  };

  const income = list
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = list
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  const categoryMap = {};
  list.forEach((t) => {
    if (t.type === "expense") {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
    }
  });

  const highestCategory =
    Object.keys(categoryMap).length > 0
      ? Object.keys(categoryMap).reduce((a, b) =>
          categoryMap[a] > categoryMap[b] ? a : b
        )
      : "None";

  const savings = income - expense;
  const percent = income ? ((expense / income) * 100).toFixed(1) : 0;

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  return (
    <div className="container">
      <div className="cards">
        <Card title="Balance" value={balance} />
        <Card title="Income" value={income} />
        <Card title="Expense" value={expense} />
      </div>

      {role === "admin" && (
        <div className="form box">
          <div className="form-group">
            <input type="date" name="date" value={form.date} onChange={handleChange} />
          </div>

          <div className="form-group">
            <input
              type="text"
              name="category"
              placeholder="Category"
              value={form.category}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <input
              type="number"
              name="amount"
              placeholder="Amount"
              value={form.amount}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <select name="type" value={form.type} onChange={handleChange}>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>

          <button onClick={editId ? updateTransaction : addTransaction}>
            {editId ? "Update" : "Add"}
          </button>
        </div>
      )}

      <div className="charts">
        <div className="box">
          <h3>Balance Trend</h3>
          {[...list]
            .sort((a, b) => new Date(a.date) - new Date(b.date))
            .map((t) => (
              <div key={t.id}>
                {t.date} → ₹{t.type === "income" ? "+" : "-"}
                {t.amount}
              </div>
            ))}
        </div>

        <div className="box">
          <h3>Spending Breakdown</h3>

          {Object.keys(categoryMap).map((cat) => {
            const total = Object.values(categoryMap).reduce((a, b) => a + b, 0);
            const percent = ((categoryMap[cat] / total) * 100).toFixed(0);

            return (
              <div key={cat} style={{ marginBottom: "10px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>{cat}</span>
                  <span>₹{categoryMap[cat]}</span>
                </div>

                <div
                  style={{
                    height: "8px",
                    background: "#eee",
                    borderRadius: "10px",
                  }}
                >
                  <div
                    style={{
                      width: percent + "%",
                      background:
                        "linear-gradient(90deg,#e8c3a8,#f2a679,#a56a3c)",
                      height: "100%",
                      borderRadius: "10px",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="insights">
        <h3>Insights</h3>
        <p>Highest category: {highestCategory}</p>
        <p>Savings: ₹{savings}</p>
        <p>Expense ratio: {percent}%</p>
      </div>

      <div className="search-container">
        <input
          type="text"
          className="search-dashboard"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="sort-button" onClick={sortByAmount}>
          Sort
        </button>
      </div>

      {filtered.length === 0 ? (
        <h3>No Transactions</h3>
      ) : (
        <TransactionTable
          data={filtered}
          role={role}
          deleteTransaction={deleteTransaction}
          startEdit={startEdit}
        />
      )}
    </div>
  );
}