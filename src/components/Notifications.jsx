import { useEffect, useState } from "react";

export default function Notifications({ message, type = "success", duration = 3000 }) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), duration);
    return () => clearTimeout(timer);
  }, [duration]);

  if (!show) return null;

  const colors = {
    success: "bg-green-100 text-green-800",
    error: "bg-red-100 text-red-800",
    info: "bg-blue-100 text-blue-800",
  };

  return (
    <div className={`fixed top-6 right-6 p-4 rounded shadow ${colors[type]} z-50`}>
      {message}
    </div>
  );
}
