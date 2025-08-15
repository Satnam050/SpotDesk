import { useState } from "react";
import axios from "axios";

const LogInForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault(); // prevent page reload
    try {
      const res = await axios.post("http://localhost:3000/api/login", {
        email,
        password,
      });
      console.log("Login response:", res.status);
    } catch (err) {
      console.log("Login failed:", err.message);
    } finally {
      setEmail("");
      setPassword("");
    }
  };

  return (
    <div className="flex flex-col justify- items-center">
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Email:
            <input
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
        </div>

        <div>
          <label>
            Password:
            <input
              name="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
        </div>

        <button className="bg-gray-600 text-white w-60" type="submit">
          Login
        </button>
      </form>
    </div>
  );
};

export default LogInForm;
