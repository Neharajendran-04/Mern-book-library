import { useFormik } from 'formik'
import * as Yup from 'yup'
import React, { useState } from 'react'
import { FaEye, FaEyeSlash, FaUser } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import { googleLoginApi, loginApi, registerApi } from '../services/allAPI'
import { ToastContainer, toast } from 'react-toastify';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";

function Auth({ insideRegister }) {
  const [togglePasswordType, setTogglePasswordType] = useState(false)
  const navigate = useNavigate()

  const formik = useFormik({
    initialValues: {
      username: "Demo",
      email: "",
      password: ""
    },
    validationSchema: Yup.object({
      username: Yup.string().min(3, "Must be atleast 3 characters").required("required"),
      email: Yup.string().email("Invalid Email").required("required"),
      password: Yup.string().required("required")
    }),
    onSubmit: (values, { resetForm }) => {
      console.log(values);
      if (insideRegister) {
        handleRegister(values)
      } else {
        console.log("Login API call");
        handleLogin(values)
      }
      resetForm()
    }

  })
  
  const handleGoogleLogin = async (credentialResponse) => {
    console.log("Google response:", credentialResponse);
    const credential = jwtDecode(credentialResponse.credential)
    console.log(credential);
     const { email, name, picture } = credential;
    console.log(email, name, picture);

    // api call
    const result = await googleLoginApi({username : name, email, picture, password : "googlePassword"})
    if(result.status == 200){
      toast.success("Login Successful...")
      sessionStorage.setItem("token", result.data.token)
      sessionStorage.setItem("users", JSON.stringify(result.data.user))
      setTimeout(() => {
        if (result.data.user.role == 'admin') {
          navigate('/admin')
        } else {
          navigate('/')
        }
      }, 2500)
    } 
  }
  const handleLogin = async (userData) => {
    const result = await loginApi(userData)
    console.log(result);
    if (result.status == 200) {
      toast.success("Login Successful")
      sessionStorage.setItem('token', result.data.token)
      sessionStorage.setItem('users', JSON.stringify(result.data.user))
      setTimeout(() => {
        if (result.data.user.role == 'admin') {
          navigate('/admin')
        } else {
          navigate('/')
        }
      }, 2500)
    } else {
      toast.error(result.response)
    }

  }

  const handleRegister = async (userData) => {
    const result = await registerApi(userData)
    console.log(result);
    if (result.status == 201) {
      toast.success("Register Successful... Please login")

    } else {
      toast.error(result.response)

    }
    navigate('/login')

  }

  return (
    <div style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} className='w-full min-h-screen flex justify-center items-center bg-[url(landing.png)] bg-cover text-white'>
      <div className='p-10'>
        <h1 className='font-bold text-3xl text-center'>BOOKSSTORE</h1>
        <div  className='bg-black text-white p-5 flex justify-center items-center flex-col my-5 w-full max-w-[400px]'>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%' }} className='border mb-5 flex justify-center items-center  '>
            <FaUser className='text-3xl ' />
          </div>
          <h1 className='text-2xl'>{insideRegister ? "Register" : "Login"}</h1>
          <form onSubmit={formik.handleSubmit} className='my-5 w-full' action="">
            {/* Username */}
            {
              insideRegister &&
              <>
                <input name='username' value={formik.values.username} onChange={formik.handleChange} type='text' placeholder='Username' className='bg-white text-black p-2 my-5 w-full rounded' />
                <div className='text-yellow-400 text-xs mb-1'>{formik.errors.username}</div>
              </>
            }
            {/* Email */}
            <input type="email" name='email' value={formik.values.email} onChange={formik.handleChange} placeholder='E mail' className='bg-white text-black p-2 mb-5 w-full rounded' />
            <div className='text-yellow-400 text-xs mb-1'>{formik.errors.email}</div>
            {/* Password */}
            <div className='flex items-center'>
              <input type={togglePasswordType ? "text" : "password"} name='password' value={formik.values.password} onChange={formik.handleChange} placeholder='Password' className='bg-white text-black p-2 mb-5 w-full rounded' />
              {
                togglePasswordType ?
                  <FaEyeSlash onClick={() => setTogglePasswordType(!togglePasswordType)} className='text-gray-500 cursor-pointer' style={{ marginLeft: "-40px", marginTop: "-20px" }} />
                  :
                  <FaEye onClick={() => setTogglePasswordType(!togglePasswordType)} className='text-gray-500 cursor-pointer' style={{ marginLeft: "-40px", marginTop: "-20px" }} />
              }
            </div>
            <div className='text-yellow-400 text-xs mb-1'>{formik.errors.password}</div>
            {/* Forgot password */}
            <div className='flex justify-between mb-5'>
              <p className='text-xs text-orange-300'>*Never share your password with others</p>
              {
                !insideRegister &&
                <button className='text-xs underline'>Forgot password</button>
              }
            </div>
            {/*  Login / Register button */}
            <div className='my-5 text-center '>
              {
                insideRegister ?
                  <button className='bg-green-800 w-full p-2 rounded'>Register</button>
                  :
                  <button className='bg-green-800 w-full p-2 rounded'>Login</button>
              }
            </div>
            {/* Google authentication */}
            {
              !insideRegister &&
              <div className='text-center my-5'>
                <p>-----------------or------------------</p>
                <div className='flex justify-center items-center w-full mt-2'>
                  <GoogleLogin
                    onSuccess={credentialResponse => {
                      handleGoogleLogin(credentialResponse);
                    }}
                    onError={() => {
                      console.log('Login Failed');
                    }}
                  />
                </div>
              </div>
            }

            {/* New or already user */}
            <div className='text-center'>
              {
                insideRegister ?
                  <button type='submit' className='text-blue-500'>Existing User? <Link to={'/login'} className='ms-4 underline'>Login</Link></button>
                  :
                  <button type='submit' className='text-blue-500'>New User? <Link to={'/register'} className='ms-4 underline'>Register</Link></button>
              }

            </div>
          </form>
        </div>
      </div>
      <ToastContainer position='top-center' theme='colored' autoClose={3000} />
    </div>
  )
}

export default Auth
