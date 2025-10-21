export default function Card({ title, children }) {
  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md mb-4">
      <h2 className="text-xl font-bold mb-2 dark:text-white">{title}</h2>
      <div className="text-gray-700 dark:text-gray-300">{children}</div>
    </div>
  );
}
