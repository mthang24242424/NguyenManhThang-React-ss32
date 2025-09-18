import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { login } from "../redux/actions/account.action";

export default function Login() {
  console.log("Login component is rendered");
  const account = useSelector((state: any) => {
    console.log("Redux state:", state);
    return state.account || { email: "", password: "" };
  });
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (account?.email && account?.password) {
      setEmail(account.email);
      setPassword(account.password);
    }
  }, [account]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Giả lập đăng nhập thành công và dispatch hành động LOGIN
    dispatch(login({ email }));
    alert(`Đăng nhập với email: ${email}, password: ${password}`);
  };

  return (
    <div style={{ padding: "20px", backgroundColor: "white", color: "black" }}>
      <h1>Test Display</h1>
      <h2>Form Đăng nhập</h2>
      <form onSubmit={handleLogin}>
        <div>
          <label>Email: </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Password: </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">Đăng nhập</button>
      </form>
    </div>
  );
}