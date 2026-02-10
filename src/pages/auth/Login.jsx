/* eslint-disable no-unused-vars */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Lock } from "lucide-react";
import farm from "../../images/farm.webp";
import logo from "../../images/logoo.png";

const roles = [
  { key: "farmer", label: "Farmer", icon: "🌾" },
  { key: "broker", label: "Broker", icon: "🤝" },
  { key: "client", label: "Buyer", icon: "🛒" },
  { key: "admin", label: "Admin", icon: "🛡️" },
];

export default function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    if (!email || !password) return alert("Please enter email and password");
    if (!role) return alert("Please select a role");

    setLoading(true);
    setTimeout(() => {
      navigate(`/${role}`);
    }, 1200);
  };

  return (
    <div className="relative h-screen flex items-center justify-center">
      <img
        src={farm}
        alt="Farm"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      <motion.div
        className="relative z-10 w-[28rem] bg-white/90 backdrop-blur-xl p-10 rounded-2xl shadow-2xl"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Branding */}
        <div className="text-center mb-6">
          <img src={logo} className="mx-auto w-24 mb-3" />
          <h2 className="text-3xl font-bold text-green-800">
            AgriCropper System
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Smart agriculture management platform
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleLogin();
          }}
          className="space-y-4"
        >
          {/* Email */}
          <div className="relative">
            <Mail className="absolute left-3 top-3.5 text-gray-400" size={18} />
            <input
              type="email"
              placeholder="Email address"
              className="w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password */}
          <div className="relative">
            <Lock className="absolute left-3 top-3.5 text-gray-400" size={18} />
            <input
              type="password"
              placeholder="Password"
              className="w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Role Selection */}
          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">
              Select your role
            </p>
            <div className="grid grid-cols-2 gap-3">
              {roles.map((r) => (
                <button
                  type="button"
                  key={r.key}
                  onClick={() => setRole(r.key)}
                  className={`border rounded-lg py-3 flex items-center justify-center gap-2 text-sm font-medium transition
                    ${
                      role === r.key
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

          {/* Login Button */}
          <button
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition active:scale-[0.98]"
          >
            {loading ? "Signing you in..." : "Login"}
          </button>
        </form>

        {/* Footer */}
        <div className="flex justify-between text-sm mt-5 text-gray-600">
          <span className="cursor-pointer hover:underline">
            Forgot password?
          </span>
          <span
            className="text-green-600 cursor-pointer font-semibold hover:underline"
            onClick={() => navigate("/register")}
          >
            Create account
          </span>
        </div>
      </motion.div>
    </div>
  );
}
