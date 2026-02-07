import React, { useState } from "react";
import { login, register } from "../services/auth";
import { useUserStore } from "../store/userStore";

const AuthPanel: React.FC = () => {
  const user = useUserStore((s) => s.user);
  const logout = useUserStore((s) => s.logout);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [identifier, setIdentifier] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  if (user) {
    return (
      <div className="card">
        <p>Welcome, {user.username}</p>
        <button onClick={logout}>Logout</button>
      </div>
    );
  }

  const submit = async () => {
    try {
      if (mode === "login") {
        await login(identifier, password);
        setMessage("Logged in");
      } else {
        await register(username, email, password);
        setMessage("Registered");
      }
    } catch (err: any) {
      setMessage(err?.response?.data?.error || "Error");
    }
  };

  return (
    <div className="card" style={{ display: "grid", gap: 8 }}>
      <h3>{mode === "login" ? "Login" : "Create account"}</h3>
      {mode === "login" ? (
        <input placeholder="email or username" value={identifier} onChange={(e) => setIdentifier(e.target.value)} />
      ) : (
        <>
          <input placeholder="username" value={username} onChange={(e) => setUsername(e.target.value)} />
          <input placeholder="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </>
      )}
      <input type="password" placeholder="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button onClick={submit}>{mode === "login" ? "Login" : "Register"}</button>
      <button style={{ background: "transparent", color: "#0f172a" }} onClick={() => setMode(mode === "login" ? "register" : "login")}>
        {mode === "login" ? "Need an account?" : "Have an account?"}
      </button>
      {message && <small>{message}</small>}
    </div>
  );
};

export default AuthPanel;
