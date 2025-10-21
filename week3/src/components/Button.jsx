const variants = {
  primary: "bg-blue-600 hover:bg-blue-700 text-white",
  secondary: "bg-gray-600 hover:bg-gray-700 text-white",
  danger: "bg-red-600 hover:bg-red-700 text-white",
};

export default function Button({ variant = "primary", children, ...props }) {
  return (
    <button
      {...props}
      className={`px-4 py-2 rounded-md font-semibold transition ${variants[variant]}`}
    >
      {children}
    </button>
  );
}
