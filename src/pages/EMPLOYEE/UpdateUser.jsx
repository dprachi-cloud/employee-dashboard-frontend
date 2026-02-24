import React from 'react'
import { useEffect, useState } from 'react';
import { Button, Form } from 'react-bootstrap';

import { useNavigate, useParams } from 'react-router-dom';

const UpdateUser = () => {

    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        // age: "",
        gender: "",
        dob:"",
        city: "",
        pincode: "",
        cibil: "",
        occupation: "",
        earning: "",
        email: "",
        phoneNumber: "",

    })
    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setFormData({
            ...formData,
            [name]: value
        })
    };

    useEffect(() => {
        const fetchEmployee = async () => {
            try {
                const response = await fetch(`http://172.104.206.193:8080/api/employee/${id}`);
                const data = await response.json();
                setFormData(data);

            }

            catch (error) {

                console.log("error fecthing employee", error.message);

            }
        }
        fetchEmployee();

    }, [id])

    // =============  TO HANDLE THE API CALL=============================
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(`http://172.104.206.193:8080/api/employee/${id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });
            const data = await response.json();
            console.log("User Updated Successfully", data);

         navigate("/dashboard");


        } catch (error) {
            console.log("Getting error", error.message);

        }


    }



    return (
        <>
            <div className='form-page'>
                <div className='form-box'>
                <h1>EDIT EMPLOYEE</h1>
                <Form onSubmit={handleSubmit}>
                    <Form.Group controlId='formBasicName'>
  {/*==========================NAME==============================================*/}           
                        <Form.Control
                            type='text'
                            name='name'
                            placeholder='enter your name'
                            value={formData.name}
                            onChange={handleInputChange}
                        />

 {/*==========================AGE==============================================*/}
                        {/* <Form.Control
                            type='text'
                            name='age'
                            placeholder='enter your age'
                            value={formData.age}
                            onChange={handleInputChange}
                        />  */}
{/*==========================GENDER==============================================*/}
                        <Form.Control
                            type='text'
                            name='gender'
                            placeholder='enter your gender'
                            value={formData.gender}
                            onChange={handleInputChange}
                        />
{/*==========================DOB==============================================*/}
                        <Form.Control
                            type='date'
                            name='dob'
                            placeholder='enter your dob'
                            value={formData.dob}
                            onChange={handleInputChange}
                        />
{/*==========================CITY==============================================*/}
                        <Form.Control
                            type='text'
                            name='city'
                            placeholder='enter your city'
                            value={formData.city}
                            onChange={handleInputChange}
                        />
{/*==========================PINCODE==============================================*/}
                        <Form.Control
                            type='number'
                            name='pincode'
                            placeholder='enter your pincode'
                            value={formData.pincode}
                            onChange={handleInputChange}
                        />
{/*==========================CIBIL==============================================*/}
                        <Form.Control
                            type='number'
                            name='cibil'
                            placeholder='enter your cibil'
                            value={formData.cibil}
                            onChange={handleInputChange}
                        />
{/*==========================OCCUPATION==============================================*/}
                        <Form.Control
                            type='text'
                            name='occupation'
                            placeholder='enter your occupation'
                            value={formData.occupation}
                            onChange={handleInputChange}
                        />
{/*==========================EARNING==============================================*/}
                        <Form.Control
                            type='number'
                            name='earning'
                            placeholder='enter your earning'
                            value={formData.earning}
                            onChange={handleInputChange}
                        />
{/*==========================EMAIL==============================================*/}
                        <Form.Control
                            type='text'
                            name='email'
                            placeholder='enter your email'
                            value={formData.email}
                            onChange={handleInputChange}
                        />
{/*==========================PHONENUMBER==============================================*/}
                        <Form.Control
                            type='tel'
                            name='phoneNumber'
                            placeholder='enter your phoneNumber'
                            value={formData.phoneNumber}
                            onChange={handleInputChange}
                        />
                    </Form.Group>
                    <Button type='submit' className='theme-btn'>EDIT Employee</Button>

                </Form>
</div>
            </div>
        </>
    )
}
export default UpdateUser;