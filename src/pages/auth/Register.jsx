import { useState } from "react";
import { useNavigate } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { User, Mail, Lock } from "lucide-react";
import farm from "../../images/farm.webp";
import logo from "../../images/logoo.png";
const roles = [
  { key: "farmer", label: "Farmer", icon: "🌾" },
  { key: "broker", label: "Broker", icon: "🤝" },
  { key: "client", label: "Buyer", icon: "🛒" },
];

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  const handleRegister = () => {
    if (Object.values(form).some((v) => !v)) {
      return alert("Please fill all fields");
    }
    console.log(form);
    navigate("/");
  };

  return (
    <div className="relative flex items-center justify-center h-screen">
      <img
        src={farm}
        alt="Farm"
        className="absolute inset-0 object-cover w-full h-full"
      />
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      <motion.div
        className="relative z-10 w-[30rem] bg-white/90 backdrop-blur-xl p-10 rounded-2xl shadow-2xl"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Branding */}
        <div className="mb-6 text-center">
          <img src={logo} className="w-24 mx-auto mb-3" />
          <h2 className="text-3xl font-bold text-green-800">
            Create Your Account
          </h2>
          <p className="mt-1 text-sm text-gray-600">
            Join the digital agriculture ecosystem
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleRegister();
          }}
          className="space-y-4"
        >
          {/* Name */}
          <div className="relative">
            <User className="absolute left-3 top-3.5 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Full name"
              className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-green-400"
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />
          </div>

          {/* Email */}
          <div className="relative">
            <Mail className="absolute left-3 top-3.5 text-gray-400" size={18} />
            <input
              type="email"
              placeholder="Email address"
              className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-green-400"
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
            />
          </div>

          {/* Password */}
          <div className="relative">
            <Lock className="absolute left-3 top-3.5 text-gray-400" size={18} />
            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-green-400"
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
            />
          </div>

          {/* Role Selection */}
          <div>
            <p className="mb-2 text-sm font-medium text-gray-700">
              Choose your role
            </p>
            <div className="grid grid-cols-3 gap-3">
              {roles.map((r) => (
                <button
                  type="button"
                  key={r.key}
                  onClick={() =>
                    setForm({ ...form, role: r.key })
                  }
                  className={`border rounded-lg py-3 flex items-center justify-center gap-2 text-sm font-medium transition
                    ${
                      form.role === r.key
                        ? "bg-green-600 text-white border-green-600"
                        : "hover:border-green-500 hover:text-green-700"
                    }`}
                >
                  <span>{r.icon}</span>
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          {/* Register Button */}
          <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition active:scale-[0.98]">
            Create Account
          </button>
        </form>

        {/* Footer */}
        <p className="mt-5 text-sm text-center text-gray-600">
          Already have an account?{" "}
          <span
            className="font-semibold text-green-600 cursor-pointer hover:underline"
            onClick={() => navigate("/")}
          >
            Login
          </span>
        </p>
      </motion.div>
    </div>
  );
}
