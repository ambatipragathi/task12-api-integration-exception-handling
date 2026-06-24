import React, { useEffect, useState } from "react";
import "./Task12.css";

function Task12() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      // Invalid Response Handling
      if (!response.ok) {
        throw new Error("Failed to fetch user data");
      }

      const data = await response.json();

      // Empty Data Handling
      if (!data || data.length === 0) {
        throw new Error("No user data available");
      }

      setUsers(data);
    } catch (error) {
      // Network Error / Unexpected Error
      setError(error.message);
    } finally {
      // Always Executes
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>User Details Table</h1>

      {loading && <h2>Loading...</h2>}

      {error && <h2 className="error">{error}</h2>}

      {!loading && !error && (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Username</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Website</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>{user.website}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Task12;