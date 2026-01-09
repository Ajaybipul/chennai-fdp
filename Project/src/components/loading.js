import React, { useEffect, useState } from "react";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true); // <-- loading state

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    const fetchUsers = async () => {
      try {
        setLoading(true); // show loader before request
        const response = await fetch("https://jsonplaceholder.typicode.com/users", { signal });
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Failed to fetch users");
        }
      } finally {
        setLoading(false); // hide loader once done
      }
    };

    fetchUsers();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <div>
      <h2>User List</h2>

      {loading && <p>Loading...</p>}         {/* 👈 JSX loading indicator */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading &&
        users.map((u) => (
          <p key={u.id}>{u.name}</p>
      ))}
    </div>
  );
};

export default Users;
