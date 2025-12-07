import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import styles from "./styles";
import { TextField, Button } from "@mui/material";
import CustomDialog from "./components/Dialog";
import axios from "axios";


function UpdateEmployee() {
  const navigate = useNavigate();
  const [first_name, setFirstName] = useState("");
  const [last_name, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone_number, setPhoneNumber] = useState("");
  const [age, setAge] = useState("");
  const [country, setCountry] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isClear, setClear] = useState(false);
  const [isUpdate, setUpdate] = useState(false);

const clearDetails = () => {
    setClear(true)
}

const navigateHome =() =>{
  setUpdate(false)
  setTimeout(() => navigate("/"), 500);
}

const clearData = () =>{
    setFirstName("")
    setLastName("")
    setEmail("")
    setAge("")
    setPhoneNumber("")
    setCountry("")
    setClear(false)
}

const cancelNavigation = () => {
  navigate('/');
}

const FetchEmployee = async () =>{
  try{
    const employeeId = window.location.pathname.split('/').pop()
    const result = await axios.get(`http://127.0.0.1:8000/api/employees/details/${employeeId}/`);
    setFirstName(result.data.first_name)
    setLastName(result.data.last_name)
    setEmail(result.data.email)
    setAge(result.data.age)
    setPhoneNumber(result.data.phone_number)
    setCountry(result.data.country) 
  }catch (err) {
      console.error(err);
  }
};

useEffect(() => {
  const fetch = async ()=>{
    await FetchEmployee();
  };
  fetch();
}, []);


const UpdateEmployee = async () => {
  try{
    const employeeId = window.location.pathname.split('/').pop()
    const response = await axios.put(`http://127.0.0.1:8000/api/employee/update/${employeeId}/`, {
      first_name:first_name,
      last_name: last_name,
      email: email,
      phone_number: phone_number,
      age: age,
      country: country,
    });
    setSuccess(response.data.message);
    setUpdate(true)
  }
  catch (err){
    console.error(err);
    setError("Failed to update employee. Please try again.");
  }
};



  return (
    <div style={styles.container}>
      <div style={styles.form}>
        <div>
          <h2 style={{ textAlign: "center" }}>Update Existing Employee</h2>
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
          <Button variant="outlined" onClick={clearDetails}>
            Clear
          </Button>
          <Button variant="outlined" onClick={cancelNavigation}>
            Back
          </Button>
          <Button variant="contained" onClick={UpdateEmployee}>
            Update
          </Button>
        </div>
        <CustomDialog
          open={isClear}
          title="Do you want to clear the details?"
          message="If you clear, you will need to enter your details again to add employee."
          onClose={()=>setClear(false)}
          onConfirm= {clearData}
          showConfirm={true} // show Confirm button
          confirmLabel="Confirm"
          closeLabel="Close"
        />

        <CustomDialog
          open={isUpdate}
          title="Updated the employee details successfully..!!"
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

export default UpdateEmployee;
