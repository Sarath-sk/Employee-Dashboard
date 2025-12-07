import Login from "./Login";
import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./Home";
import Signup from "./Signup";
import AddEmployee from "./AddEmployee";
import UpdateEmployee from "./UpdateEmployee";

function App() {
  const token = localStorage.getItem("token");
  return (
    <Routes>
      <Route 
        path="/" 
        element={ token ? <Home /> : <Navigate to="/login" replace />} 
      />
      <Route
        path="/login"
        element={<Login />}
      />
      <Route
        path="/signup"
        element={<Signup />}
      />
      <Route
        path="/add-employee"
        element={ token ? <AddEmployee /> : <Navigate to="/login" replace />}
      />
      <Route
        path="/update-employee/:id"
        element={ token ? <UpdateEmployee /> : <Navigate to="/login" replace />}
      />
    </Routes>
  );
}

export default App;