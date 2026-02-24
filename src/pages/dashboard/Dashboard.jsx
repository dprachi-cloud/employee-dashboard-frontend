
import { useEffect, useState } from "react";
import { Button, Row, Col, Container, Table } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { API_BASE } from "../../deploymentConfig/config";

const Dashboard = () => {

  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  // ================= PROTECT ROUTE =================
  useEffect(() => {
    if (!user) {
      navigate("/");
    }
  }, [navigate, user]);

  // ================= FETCH EMPLOYEES =================
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        // const response = await fetch("http://localhost:8080/api/employees");
        const response = await fetch(`${API_BASE}/employees`);

        if (!response.ok) {
          throw new Error("Failed to fetch employees");
        }

        const data = await response.json();
        setEmployees(data);

      } catch (error) {
        console.log("getting issues", error.message);
      }
    };

    fetchEmployees();
  }, []);

  // ================= DELETE =================
  const handleDelete = async (employeeID) => {
    try {
      // const response = await fetch(
      //   `http://localhost:8080/api/employee/${employeeID}`,
      //   {
      //     method: "DELETE",
      //   }
      const response = await fetch(
  `${API_BASE}/employee/${employeeID}`,
  { method: "DELETE" }
);
      

      if (response.ok) {
        setEmployees((prevEmployees) =>
          prevEmployees.filter((employee) => employee.id !== employeeID)
        );
      }

    } catch (error) {
      console.log("Error deleting Employee:", error.message);
    }
  };

  // ================= UPDATE NAVIGATION =================
  const handleUpdate = (employeeID) => {
navigate(`/employee/${employeeID}`);  };

  // ================= LOGOUT =================
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="dashboard-container">
    <Container className="mt-5">

      <Row className="mb-3">
        <Col>
          <h2>Welcome, {user?.name}</h2>
        </Col>

        <Col className="text-end">
         |<Button onClick={handleLogout} className="header-btn">
          Logout
          </Button>
          </Col>
      </Row>

      <Row>
        <Col>
          <h3 className="text-center mb-4">Employee List</h3>

         <Table responsive className="table">    
                  <thead>
              <tr>
                <th>Name</th>
                {/* <th>Age</th> */}
                <th>Gender</th>
                <th>DOB</th>
                <th>City</th>
                <th>Pincode</th>
                <th>Cibil</th>
                <th>Occupation</th>
                <th>Earning</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.name}</td>
                  {/* <td>{employee.age}</td> */}
                  <td>{employee.gender}</td>
                  <td>
                    {employee.dob
                      ? new Date(employee.dob).toLocaleDateString()
                      : ""}
                  </td>
                  <td>{employee.city}</td>
                  <td>{employee.pincode}</td>
                  <td>{employee.cibil}</td>
                  <td>{employee.occupation}</td>
                  <td>{employee.earning}</td>
                  <td>{employee.email}</td>
                  <td>{employee.phoneNumber}</td>

                  <td>
                    <Button
                        className="theme-btn me-2"
                        onClick={() => handleUpdate(employee.id)}
                    >
                      UPDATE
                    </Button>

                    <Button
                      onClick={() => handleDelete(employee.id)}
                       className="theme-btn theme-btn-danger"
>
                      DELETE
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

        </Col>
      </Row>
    </Container>
    </div>
  );
};

export default Dashboard;


