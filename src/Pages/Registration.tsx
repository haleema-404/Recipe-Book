import {Alert, Box, Button, FormControl, FormLabel, Input, Sheet, Typography } from '@mui/joy';
import { useState } from 'react';
import { useNavigate } from "react-router-dom";
import {type UserRegisterModel } from '../Components/InterfaceModels';
import api from '../API/api';
import background from "../Images/olive-green-background.jpg";

function Registration(){

    const navigate = useNavigate();
    const[registerData, setRegisterData] = useState<UserRegisterModel>({
        username: "",
        email: "",
        password: "",
        confirmPassword: ""
    })  
    const [errorMessage, setErrorMessage] = useState("")

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const name = event.target.name;
        const value = event.target.value;

        setRegisterData({...registerData,
            [name]: value
        })
    }

    const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()

        if(registerData.password !== registerData.confirmPassword){
            setErrorMessage("Passwords do not match. Try again!")
            return;
        }

        // API CALL
        try{
            const payload = {
                username: registerData.username,
                email: registerData.email,
                password: registerData.password,
            }
            // BACKEND CHECK
            console.log("TO BACKEND: ", payload)
            const response = await api.post('/register', payload)
            const data = response.data;

            setRegisterData({
                username: "",
                email: "",
                password: "",
                confirmPassword: ""
            })
            // CONSOLE MESSAGE
            console.log("BACKEND RESPONSE: ", data.message)
            navigate("/Login");
        }
        catch(error){
            // const errorReceived = error.response.data.detail;
            console.log(error)
            // setErrorMessage(error)
        }
    }

    return(
        <Sheet 
            sx={{
                // border: 'solid',
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                mx: 'auto',
                mt: 15,
                width: 660,
                height: 500,
                // maxHeight: 500,
                boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.4)',
            }}>
                {/* LEFT SIDE */}
                <Box
                sx={{
                    // bgcolor: '#5a9140',
                    backgroundImage: `url(${background})`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                    backgroundSize: 'cover',
                    width: 300,
                    height: 500,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems:'center',
                    px: 2
                }}>
                    <Typography level='h1' sx={{letterSpacing: 2, mt: 19, mb: 2, color: 'white', textShadow: '0px 4px 20px rgba(0, 0, 0, 0.72)'}}> Register</Typography>
                    <Typography sx={{letterSpacing: 2, color: 'white',textShadow: '0px 4px 20px rgba(0, 0, 0, 0.49)'}} > Already have an account?</Typography>
                    <Button onClick={()=> navigate('/Login')} sx={{mt: 2, width: 150, bgcolor: '#ccc9c92f', border: 'solid 1px #ffffff95',
                        '&:hover': {bgcolor: '#ccc9c95c'}
                    }}> Login</Button>
                </Box>
                {/* RIGHT SIDE */}
                <Box 
                sx={{
                    // bgcolor: 'blue',
                    width: 300,
                    height: 500,
                    px: 2,
                }}>
                    <form onSubmit={handleSubmit}>
                        <Typography level='h4' sx={{justifySelf: 'center',my: 2,}}> Create your Account</Typography>
                        <FormControl required
                        sx={{mb: 2,}} >
                            <FormLabel>Username</FormLabel>
                            <Input type='text' placeholder='Enter username here' 
                            name='username'
                            value={registerData.username}
                            onChange={handleChange}
                            />
                        </FormControl>

                        <FormControl required
                        sx={{mb: 2,}} >
                            <FormLabel>Email</FormLabel>
                            <Input type='email' placeholder='Enter email here' 
                            name='email'
                            value={registerData.email}
                            onChange={handleChange}
                            />
                        </FormControl>
                        
                        <FormControl required
                        sx={{mb: 2,}} >
                            <FormLabel>Password</FormLabel>
                            <Input type='password' placeholder='8 characters suggested' 
                            name='password'
                            value={registerData.password}
                            onChange={handleChange}
                            />
                        </FormControl>

                        <FormControl
                        sx={{mb: 2,}} >
                            <FormLabel>Confirm Password</FormLabel>
                            <Input type='password' placeholder='Confirm your password' 
                            name='confirmPassword'
                            value={registerData.confirmPassword}
                            onChange={handleChange}
                            />
                        </FormControl>

                        {errorMessage && 
                        <Alert color='danger'
                        sx={{mb:2, height: 10}}>
                            {errorMessage}
                        </Alert>}

                        <Button type='submit'
                        sx={{width: 300, bgcolor: '#3d6b2c', '&:hover': {bgcolor: '#3d6b2ce4',} }}>
                            Register
                        </Button>
                    </form>
                </Box>
                
        </Sheet>
    )
}

export default Registration