export default function SearchBox({ value, onChange, placeholder }) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="p-3 border rounded-lg w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-green-400 mb-4"
    />
  );
}
