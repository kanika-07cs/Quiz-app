import { useEffect, useState } from "react";

function AdminPanel() {
  const [history, setHistory] = useState([]);
  const [editingEntry, setEditingEntry] = useState(null); // Track entry being edited
  const [updatedCategory, setUpdatedCategory] = useState("");
  const [updatedScore, setUpdatedScore] = useState("");

  useEffect(() => {
    fetchHistory();
  }, []);

  // Fetch all quiz history
  const fetchHistory = () => {
    fetch("http://localhost:5000/api/history")
      .then((res) => res.json())
      .then((data) => setHistory(data))
      .catch((error) => console.error("Error fetching history:", error));
  };

  // Delete history entry
  const deleteEntry = (id) => {
    fetch(`http://localhost:5000/api/history/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then(() => fetchHistory()) // Refresh history after delete
      .catch((error) => console.error("Error deleting history:", error));
  };

  // Save updated entry
  const saveEdit = (id) => {
    fetch(`http://localhost:5000/api/history/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        category: updatedCategory,
        score: updatedScore,
      }),
    })
      .then((res) => res.json())
      .then(() => {
        setEditingEntry(null);
        fetchHistory();
      })
      .catch((error) => console.error("Error updating history:", error));
  };

  return (
    <div className="container">
      <h2>Admin Panel</h2>
      <h3>User Quiz History</h3>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Category</th>
            <th>Score</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {history.map((entry) => (
            <tr key={entry.id}>
              <td>{entry.id}</td>
              <td>{entry.username}</td>
              <td>
                {editingEntry === entry.id ? (
                  <input
                    type="text"
                    value={updatedCategory}
                    onChange={(e) => setUpdatedCategory(e.target.value)}
                  />
                ) : (
                  entry.category
                )}
              </td>
              <td>
                {editingEntry === entry.id ? (
                  <input
                    type="number"
                    value={updatedScore}
                    onChange={(e) => setUpdatedScore(e.target.value)}
                  />
                ) : (
                  entry.score
                )}
              </td>
              <td>{new Date(entry.date).toLocaleString()}</td>
              <td>
                {editingEntry === entry.id ? (
                  <>
                    <button onClick={() => saveEdit(entry.id)}>Save</button>
                    <button onClick={() => setEditingEntry(null)}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => {
                      setEditingEntry(entry.id);
                      setUpdatedCategory(entry.category);
                      setUpdatedScore(entry.score);
                    }}>
                      Edit
                    </button>
                    <button onClick={() => deleteEntry(entry.id)}>Delete</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminPanel;
