import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/history.css"; // Ensure this file exists

const History = () => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Get the logged-in user from localStorage
    const username = localStorage.getItem("username");

    useEffect(() => {
        const fetchHistory = async () => {
            if (!username) {
                setError("User not logged in");
                setLoading(false);
                return;
            }

            try {
                const response = await axios.get(`http://localhost:5000/api/history/${username}`);
                setHistory(response.data);
            } catch (err) {
                console.error("Error fetching history:", err);
                setError("Failed to load history");
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, [username]);

    return (
        <div className="history-container">
            <h2>Quiz History</h2>

            {loading ? (
                <p>Loading history...</p>
            ) : error ? (
                <p className="error">{error}</p>
            ) : history.length === 0 ? (
                <p>No quiz history found.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Username</th>
                            <th>Category</th>
                            <th>Score</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {history.map((entry, index) => (
                            <tr key={index}>
                                <td>{entry.id}</td>
                                <td>{entry.username}</td>
                                <td>{entry.category}</td>
                                <td>{entry.score}</td>
                                <td>{new Date(entry.date).toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default History;
