import { useEffect, useState } from "react";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUsers() {
      try {
        //  const response = await fetch("https://jsonplaceholder.typicode.com/users");
        // ❌ Use wrong URL intentionally to trigger error: "https://jsonplaceholder.typicode.com/userzz"
        const response = await fetch("https://jsonplaceholder.typicode.com/userzz");

        if (!response.ok) {
          throw new Error("API request failed");
        }

        const data = await response.json();
        setUsers(data);
      } catch (error) {
        // Throw error so ErrorBoundary can catch it
        throw error;
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <p className="text-lg text-gray-600 animate-pulse">Loading users...</p>
      </div>
    );
  }

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-center mb-6">👥 User List</h1>
      <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {users.map((user) => (
          <li key={user.id} className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition">
            <h2 className="text-xl font-semibold">{user.name}</h2>
            <p className="text-gray-600">{user.email}</p>
            <p className="text-gray-500 text-sm">{user.phone}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
