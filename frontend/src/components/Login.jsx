import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Login - Kitabantu";
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    // 🔹 Dummy login check
    if (email === "admin@domain.com" && password === "123456") {
      localStorage.setItem("role", "admin");
      localStorage.setItem("user", JSON.stringify({ name: "Admin", email }));
      navigate("/admin");
    } else if (email === "user@domain.com" && password === "123456") {
      localStorage.setItem("role", "user");
      localStorage.setItem("user", JSON.stringify({ name: "User", email }));
      navigate("/");
    } else {
      alert("Login gagal! Email atau password salah.");
    }
  };

  return (
    <section
      id="login"
      className="min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-50 to-white px-6"
    >
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8">
        {/* Judul */}
        <h2 className="text-3xl font-extrabold text-blue-600 text-center mb-6">
          <span className="text-gray-800">Login ke </span>Kitabantu.
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="masukan email anda"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
          >
            Login
          </button>
        </form>

        {/* Footer */}
        <p className="mt-6 text-center text-gray-600 text-sm">
          Belum punya akun?{" "}
          <Link to="/register" className="text-blue-600 hover:underline">
            Daftar
          </Link>
        </p>

        {/* Kembali ke Beranda */}
        <p className="mt-3 text-center text-gray-600 text-sm">
          <Link to="/" className="text-blue-600 hover:underline">
            Kembali ke Halaman Utama
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Login;
