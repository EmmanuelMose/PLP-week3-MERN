import { useState, useEffect } from "react";
import Card from "../components/Card";

export default function ApiData() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=10")
      .then(res => res.json())
      .then(setData)
      .catch(() => setError("Failed to load data"))
      .finally(() => setLoading(false));
  }, []);

  const filtered = data.filter(d => d.title.toLowerCase().includes(search.toLowerCase()));

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <Card title="API Data">
      <input
        className="border px-2 py-1 mb-3 w-full rounded"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="grid sm:grid-cols-2 gap-4">
        {filtered.map(post => (
          <div key={post.id} className="p-3 border rounded bg-gray-50 dark:bg-gray-800">
            <h3 className="font-semibold dark:text-white">{post.title}</h3>
            <p className="text-sm dark:text-gray-300">{post.body}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
