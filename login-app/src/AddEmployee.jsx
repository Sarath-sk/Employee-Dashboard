import CustomDialog from "./components/Dialog";
import styles from "./styles";
import { TextField, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

function AddEmployee() {
  const navigate = useNavigate();
  const [first_name, setFirstName] = useState("");
  const [last_name, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone_number, setPhoneNumber] = useState("");
  const [age, setAge] = useState("");
  const [country, setCountry] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSave, setSave] = useState(false);
  const [isClear, setClear] = useState(false);

  const isEmpty =
    first_name.trim() !== "" &&
    last_name.trim() !== "" &&
    email.trim() !== "" &&
    phone_number.trim() !== "" &&
    age.trim() !== "" &&
    country.trim() !== "";

  const navigateHome = () => {
    setSave(false);
    setTimeout(() => navigate("/"), 500);
  };
  const addEmployee = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/employees/",
        {
          first_name: first_name,
          last_name: last_name,
          email: email,
          phone_number: phone_number,
          age: age,
          country: country,
        }
      );
      setSuccess(response.data.message);
      setSave(true);
      // setTimeout(() => navigate("/"), 2000);
    } catch (err) {
      console.error(err);
      setError("Failed to add employee. Please try again.");
      setFirstName("");
      setLastName("");
      setEmail("");
      setPhoneNumber("");
      setAge("");
      setCountry("");
    }
  };

  const cancelAddemployee = () => {
    navigate("/");
  };

  const clearFields = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhoneNumber("");
    setAge("");
    setCountry("");
    setClear(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.form}>
        <div>
          <h2 style={{ textAlign: "center" }}>Add New Employee</h2>
          {error && <p style={styles.error}>{error}</p>}
          {success && <p style={styles.success}>{success}</p>}
        </div>
        <div style={styles.inputField}>
          <TextField
            required
            id="outlined-required"
            label="First Name"
            defaultValue=""
            value={first_name}
            onChange={(e) => setFirstName(e.target.value)}
          />
          <TextField
            required
            id="outlined-required"
            label="Last Name"
            defaultValue=""
            value={last_name}
            onChange={(e) => setLastName(e.target.value)}
          />
          <TextField
            required
            id="outlined-required"
            type="email"
            label="Email"
            defaultValue=""
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            required
            id="outlined-required"
            type="number"
            label="Phone Number"
            defaultValue=""
            length="10"
            value={phone_number}
            onChange={(e) => setPhoneNumber(e.target.value)}
          />
          <TextField
            required
            id="outlined-required"
            type="number"
            label="Age"
            defaultValue=""
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
          <TextField
            required
            id="outlined-required"
            label="Country"
            defaultValue=""
            value={country}
            onChange={(e) => setCountry(e.target.value)}
          />
        </div>
        <div style={styles.button}>
          <Button variant="outlined" onClick={() => setClear(true)} disabled={!isEmpty}>
            Clear
          </Button>
          <Button variant="outlined" onClick={cancelAddemployee}>
            Back
          </Button>
          <Button variant="contained" onClick={addEmployee} disabled={!isEmpty}>
            Save
          </Button>
        </div>
        <CustomDialog
          open={isClear}
          title="Do you want to clear the details?"
          message="If you clear, you will need to enter your details again to add employee."
          onClose={() => setClear(false)}
          onConfirm={clearFields}
          showConfirm={true}
          confirmLabel="Confirm"
          closeLabel="Close"
        />

        <CustomDialog
          open={isSave}
          title="Added the employee details successfully..!!🎉"
          // message="If you clear, you will need to enter your details again to add employee."
          onClose={navigateHome}
          // onConfirm= {clearData}
          showConfirm={false} // show Confirm button
          // confirmLabel="Confirm"
          closeLabel="Close"
        />
      </div>
    </div>
  );
}

export default AddEmployee;
