import { Button } from "@mui/material";
import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import CustomDialog from "./components/Dialog";
import Table from "./components/Table";

function Home() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [isDelete, setDelete] = useState(false);
  const [isLogout, setLogout] = useState(false);
  const [isDeleteAll, setDeleteAll] = useState(false);
  const [selectedEmployeeID, setSelectedEmployeeID] = useState(0);
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [searchText, setSearchText] = useState("");

  const fetchEmployees = async () => {
    try {
      const result = await axios.get("http://127.0.0.1:8000/api/employees/");
      setEmployees(result.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const fetch = async () => {
      await fetchEmployees();
    };
    fetch();
  }, []);

  const handleSelectAll = () =>{
    if (selectedEmployees.length === employees.length){
      setSelectedEmployees([]);
    }else{
      setSelectedEmployees(employees.map((emp)=>String(emp.id)));
    }
  };

  const handleSelectOne = (id) => {
    id = String(id)
    if(selectedEmployees.includes(id)){
      setSelectedEmployees(selectedEmployees.filter((empId) => empId !== id));
    }else{
      setSelectedEmployees([...selectedEmployees, id]);
    }
  };

  const handleAction = (action, id) => {
    console.log(`Action: ${action}, Employee ID: ${id}`);
    if (action === "edit") {
      //   console.log("Navigating to edit page");
      navigate(`/update-Employee/${id}`);
      setSelectedEmployeeID(id);
    } else if (action === "delete") {
      setDelete(true);
      setSelectedEmployeeID(id);
    }
  };

  // DEBUG: shows selected IDs whenever they change
  useEffect(() => {
    console.log("Selected IDs:", selectedEmployees);
  }, [selectedEmployees]);

  const navigatePage = async (e, page) => {
    e.preventDefault();
    navigate(page);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    // setOpen(false);
    window.location.href = "/";
  };

  const handleDeleteEmployee = async () => {
    try {
      await axios.delete(
        `http://127.0.0.1:8000/api/employees/${selectedEmployeeID}/`
      );
      setDelete(false);
      alert("Employee deleted successfully");
      fetchEmployees();
    } catch (error) {
      console.error("Error deleting employee:", error);
      alert("Failed to delete employee. Please try again.");
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    axios
      .get("http://127.0.0.1:8000/api/profile/", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((response) => {
        setUser(response.data);
      })
      .catch((error) => {
        console.error("Error fetching user data:", error);
        handleLogout();
      });
  }, [navigate]);

  const handleDeleteAll = async () =>{
    try{
      await axios.post("http://127.0.0.1:8000/api/employees/delete-all/", {
        ids: selectedEmployees.map(id=>Number(id)),
      });
      fetchEmployees();
      setSelectedEmployees([]);
      setDeleteAll(false)
    }catch (err){
      console.error(err);
    }
  };

  const searchEmployees = async () => {
    try{
      const response = await axios.get("http://127.0.0.1:8000/api/employees/search/",{
        params: {
          search: searchText
        }
      });
      setEmployees(response.data)
    }catch(err){
      console.error(err);
    }
  };

  useEffect(()=>{
    const fetch = setTimeout(()=>{
      searchEmployees();
    }, 500);
    return () => clearTimeout(fetch);
  }, [searchText]);


  const exportCSV = () => {
    if(!employees || employees.length === 0){
      alert("No data available to export.");
      return;
    }

    const header = [
      "First Name",
      "Last Name",
      "Email",
      "Phone Number",
      "Age",
      "Country"
    ];

    const rows = employees.map(emp=>[
      emp.first_name,
      emp.last_name,
      emp.email,
      emp.phone_number,
      emp.age,
      emp.country
    ]);

    const csvContent = [header, ...rows].map(e=>e.join(",")).join("\n");

    // creating blob
    const blob = new Blob([csvContent], {type: "text/csv;charset=utf-8;"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "employees.csv";
    a.click()
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <div style={styles.sidenav}>
        <div style={styles.profile}>
          <div style={styles.logo}>
            <img style={{width:"3rem", height:"3rem"}} src="/public/Dashboard1.png" alt="" />
            <h3 style={{color:"blue"}}>{user ? user.username.toUpperCase() : "Loading..."}</h3>
          </div>
          {/* <img style={{width:"3rem", height:"3rem"}} src="/public/Dashboard1.png" alt="" />
          <h3 style={{color:"blue"}}>{user ? user.username.toUpperCase() : "Loading..."}</h3> */}
          <h1>Employee Dashboard</h1>
          <Button
            variant="contained"
            style={{ backgroundColor: "red" }}
            onClick={() => setLogout(true)}
          >
            Logout
          </Button>
          <CustomDialog
            open={isLogout}
            title="Do you want to logout?"
            message="If you logout, you will need to enter your credentials to login
                again."
            onClose={() => setLogout(false)}
            onConfirm={handleLogout}
            showConfirm={true} // show Confirm button
            confirmLabel="Confirm"
            closeLabel="Close"
          />
        </div>
      </div>
      <div>
        <div>
          <div style={{display:"flex", flexDirection:"row", justifyContent:"space-evenly", alignItems:"center", alignContent:"center", padding: "5px"}}>
            <input placeholder="Search by Fistname or Lastname or Email or Country..." style={styles.searchbar} type="search" name="search" id="search" value={searchText} onChange={(e)=>setSearchText(e.target.value)}/>
            <Button variant="contained" onClick={(e) => navigatePage(e, "/add-employee")}>
                Add Employee
              </Button>
              <Button variant="contained">
                Import Data
              </Button>
              <Button variant="contained" style={{color:selectedEmployees.length===0 ? "black":"white", cursor:selectedEmployees.length===0?"not-allowed":"pointer"}} onClick={exportCSV} disabled={selectedEmployees.length===0}>
              Export Data
            </Button>
            <Button variant="contained" style={{backgroundColor:selectedEmployees.length===0 ? "#ccc":"red", color:selectedEmployees.length===0 ? "black":"white", cursor:selectedEmployees.length===0?"not-allowed":"pointer"}} onClick={() => setDeleteAll(true)} disabled={selectedEmployees.length===0}>
              Delete All
            </Button>
          </div>
          <Table
            employees={employees}
            selectedEmployees={selectedEmployees}
            onSelectAll={handleSelectAll}
            onSelectOne={handleSelectOne}
            onAction={handleAction}
          />
        </div>
        <CustomDialog
          open={isDelete}
          title="Do you want to delete the employee?"
          message="If you delete, you will need to add employee again."
          onClose={() => setDelete(false)}
          onConfirm={handleDeleteEmployee}
          showConfirm={true} // show Confirm button
          confirmLabel="Confirm"
          closeLabel="Close"
        />

        <CustomDialog
          open={isDeleteAll}
          title="Do you want to delete all the employee?"
          message="If you delete, you will need to add employees again."
          onClose={() => setDeleteAll(false)}
          onConfirm={handleDeleteAll}
          showConfirm={true} // show Confirm button
          confirmLabel="Confirm"
          closeLabel="Close"
        />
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
    gap: "20px",
    padding: "20px",
  },
  sidenav: {
    width: "100%",
    backgroundColor: "#F9F8F6",
    display: "flex",
    alignContent: "center",
    justifyContent: "space-evenly",
    padding: "10px",
  },

  profile: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "200px",
  },

  sidenavItems: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-evenly",
    gap: "50px",
  },

  navItem: {
    textAlign: "center",
    padding: "20px",
  },

  tableData: {
    marginTop: "50px",
  },

  searchbar: {
    width: "35rem",
    height: "2.2rem",
    padding: "1rem",
    border: "1px solid black",
    borderRadius: "10px"
  },

  logo: {
    display:"flex",
    alignItems: "center",
    gap: "10px"
  }
};

export default Home;
