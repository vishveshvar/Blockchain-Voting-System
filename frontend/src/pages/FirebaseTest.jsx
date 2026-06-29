import { useState } from "react";
import {
  registerUser,
  loginUser,
  logoutUser,
} from "../../firebase/firebaseAuth";

export default function FirebaseTest() {
  const [email, setEmail] = useState("test@gmail.com");
  const [password, setPassword] = useState("123456");
  const [name, setName] = useState("Test User");

  async function handleRegister() {
    try {
      const user = await registerUser({
        name,
        email,
        password,
      });

      console.log(user);

      alert("Registration Successful");
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  }

  async function handleLogin() {
    try {
      const user = await loginUser(email, password);

      console.log(user);

      alert("Login Successful");
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  }

  async function handleLogout() {
    try {
      await logoutUser();

      alert("Logout Successful");
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  }

  return (
    <div style={{ padding: 40 }}>
      <h1>Firebase Test</h1>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br />
      <br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br />
      <br />

      <button onClick={handleRegister}>
        Register
      </button>

      <button
        style={{ marginLeft: 10 }}
        onClick={handleLogin}
      >
        Login
      </button>

      <button
        style={{ marginLeft: 10 }}
        onClick={handleLogout}
      >
        Logout
      </button>
    </div>
  );
}