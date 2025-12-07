import axios from "axios";
import { useState } from "react";
import { useNavigate} from "react-router-dom";
import { Button, TextField, Link } from "@mui/material";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const isEmpty = 
    email.trim() !== "" && password.trim() !== "" && username.trim() !== "";

  const handlesignup = async (e) => {
    e.preventDefault();
    setSuccess("");
    setError("");

    try {
      const response = await axios.post("http://127.0.0.1:8000/api/signup/", {
        username,
        email,
        password,
      });

      setSuccess(response.data.message);
      
      setTimeout(() => navigate("/login"), 500);
    } catch (err) {
      if (err.response && err.response.data && err.response.data.error) {
        setError(err.response.data.error);
      } else {
        setError("Someting went wrong. Please try again.");
      }
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.form}>
        <div>
          <h2 style={{ textAlign: "center" }}>Create an account</h2>
        </div>
        <div style={styles.textfield}>
          <TextField
            id="username"
            label="Username"
            variant="standard"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <TextField
            id="email"
            label="Email"
            variant="standard"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <TextField
            id="password"
            type="password"
            label="Password"
            variant="standard"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button
            variant="contained"
            onClick={handlesignup}
            style={styles.button}
            disabled={!isEmpty}
          >
            Create account
          </Button>
          {error && <p style={styles.error}>{error}</p>}
          {success && <p style={styles.success}>{success}</p>}
        </div>
        <div style={styles.divider}>
            <hr style={{flex: 1, border: "none", borderTop: "1px solid grey"}} />
            <span>OR</span>
             <hr style={{flex: 1, border: "none", borderTop: "1px solid grey"}} />
        </div>
        <p style={{ textAlign: "center" }}>
            Already have an account?{" "}
            <Link href="/login" underline="hover">
              {"Sign In"}
            </Link>
          </p>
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
    height: "100vh",
    backgroundColor: "#F9F8F6",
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
  button: {
    marginTop: "20px",
  },
  error: {
    color: "red",
    marginTop: "10px",
    textAlign: "center",
  },
  success: {
    color: "green",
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

export default Signup;
