import {useState } from 'react';

import { Button, Form } from 'react-bootstrap';
import { useNavigate} from 'react-router-dom';

const PostUser = () => {

    const [formData, setFormData] = useState({
        name: "",
        // age:"",
        gender:"",
        dob:"",
        city:"",
        pincode:"",
        cibil:"",
        occupation:"",
        earning:"",
        email: "",
        phoneNumber:"",
    });

    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setFormData({
            ...formData,
            [name]: value
        })
    };

//=============USED TO NAVIGATE THE PAGES==============    
    const navigate= useNavigate();

//=========PREVENT TO RELOAD THE WEBSITE===========    
    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log(formData);


        try {
            const response = await fetch("http://172.104.206.193:8080/api/employee",{
                method:"POST",
                headers:{"Content-Type":"application/json"},
                body:JSON.stringify(formData)
            });

            const data= await response.json();
            console.log("Employee created",data);
            navigate("/dashboard");            
        }
         catch (error) {
            console.log("error creating employee",error.message);
            
            
        }

    };

    return (
  <div className="form-page">
    <div className="form-box">
      <h1>New Employee</h1>

      <Form onSubmit={handleSubmit} className="grid-form">

        <Form.Control
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleInputChange}
        />

        {/* <Form.Control
          type="text"
          name="age"
          placeholder="Enter Age"
          value={formData.age}
          onChange={handleInputChange}
        /> */}

        <Form.Control
          type="text"
          name="gender"
          placeholder="Enter Gender"
          value={formData.gender}
          onChange={handleInputChange}
        />

        <Form.Control
          type="date"
          name="dob"
          value={formData.dob}
          onChange={handleInputChange}
        />

        <Form.Control
          type="text"
          name="city"
          placeholder="Enter City"
          value={formData.city}
          onChange={handleInputChange}
        />

        <Form.Control
          type="number"
          name="pincode"
          placeholder="Enter Pincode"
          value={formData.pincode}
          onChange={handleInputChange}
        />

        <Form.Control
          type="number"
          name="cibil"
          placeholder="Enter CIBIL"
          value={formData.cibil}
          onChange={handleInputChange}
        />

        <Form.Control
          type="text"
          name="occupation"
          placeholder="Enter Occupation"
          value={formData.occupation}
          onChange={handleInputChange}
        />

        <Form.Control
          type="number"
          name="earning"
          placeholder="Enter Earning"
          value={formData.earning}
          onChange={handleInputChange}
        />

        <Form.Control
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleInputChange}
        />

        <Form.Control
          type="tel"
          name="phoneNumber"
          placeholder="Enter Phone Number"
          value={formData.phoneNumber}
          onChange={handleInputChange}
        />

        <Button type="submit" className="theme-btn">
          Add Employee
        </Button>

      </Form>
    </div>
  </div>
);
}

export default PostUser;