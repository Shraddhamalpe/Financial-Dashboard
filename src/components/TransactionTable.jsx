export default function TransactionTable({
  data,
  role,
  deleteTransaction,
  startEdit,
}) {
  return (
    <div className="tableBox">
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Type</th>

            {role === "admin" && <th>Actions</th>}
          </tr>
        </thead>

        <tbody>
          {data.map((t) => (
            <tr key={t.id}>
              <td>{t.date}</td>
              <td>{t.category}</td>
              <td>₹{t.amount}</td>
              <td className={t.type}>{t.type}</td>

              {role === "admin" && (
                <td>
                  <button onClick={() => startEdit(t)}>Edit</button>
                  <button onClick={() => deleteTransaction(t.id)}>Delete</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}