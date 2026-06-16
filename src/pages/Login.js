import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosConfig";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Step 1: Login request → raw JWT string
      const res = await api.post("/auth/login", { email, password });
      const token = res.data;

      if (!token || typeof token !== "string") {
        throw new Error("No token found in login response");
      }

      // Step 2: JWT দিয়ে /auth/me call করে user info আনো
      const meRes = await api.get("/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const userData = meRes.data; // {id, username, email}

      // Step 3: AuthContext এ save করো
      login(token, userData);

      alert("Login successful! ✅");
      navigate("/"); // Home এ redirect
    } catch (err) {
      console.error("Login failed:", err);
      alert("Login failed ❌ Please check your credentials.");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md">
        <h2 className="text-2xl mb-4">Login</h2>
        <input
          type="email"
          placeholder="Email"
          className="border p-2 mb-2 w-full"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="border p-2 mb-2 w-full"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
