import { useState } from "react";
import axios from "axios";

import { Button, TextField, Link } from "@mui/material";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const isEmpty = 
    email.trim() !== "" && password.trim() !== "";

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await axios.post("http://127.0.0.1:8000/api/token/", {
        username: email,
        password,
      });

      // save JWT token to localStorage
      localStorage.setItem("token", response.data.access);
      localStorage.setItem("refresh_token", response.data.refresh);

      window.location.href = "/";
    } catch (err) {
      console.error(err);
      setError("Invalid username or password. Please try again.");
      setEmail("");
      setPassword("");
    }
  };
  return (
    <div style={styles.container}>
      <div style={styles.form}>
        <div>
            <h2 style={{ textAlign: "center" }}>Hello, Welcome Back!</h2>
            <p style={{textAlign: "center"}}>Sign in to access your dashoard</p>
        </div>
        <div style={styles.textfield}>
          <TextField
            id="standard-email"
            label="Enter Username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            variant="standard"
            required
          />
          <TextField
            id="standard-password"
            type="password"
            label="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            variant="standard"
            required
          />
        </div>
        <Button variant="contained" onClick={handleLogin} disabled={!isEmpty}>
          Login
        </Button>
        {error && <p style={styles.error}>{error}</p>}
        <div style={styles.divider}>
            <hr style={{flex: 1, border: "none", borderTop: "1px solid grey"}} />
            <span>OR</span>
             <hr style={{flex: 1, border: "none", borderTop: "1px solid grey"}} />
        </div>
        <p style={{textAlign: "center"}}>Don't have an account? <Link href="/Signup" underline="hover">
  {'Sign Up'}
</Link></p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F9F8F6",
    margin: 0,
    boxsizing: "border-box",
    height: "100vh",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    width: "350px",
    gap: "15px",
    border: "none",
    padding: "50px 200px",
    backgroundColor: "white",
    borderRadius: "20px",
  },
  textfield: {
    display: "flex",
    flexDirection: "column",
    marginBottom: "10px",
    padding: "10px",
    borderRadius: "5px",
  },

  error: {
    color: "red",
    marginTop: "10px",
    textAlign: "center",

  },
  divider: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "5px"
  }
};
export default Login;
