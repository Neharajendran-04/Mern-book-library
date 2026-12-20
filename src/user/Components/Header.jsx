import React, { useEffect, useState } from 'react'
import { FaBars, FaFacebookSquare, FaInstagram, FaTwitter, FaUser, FaPowerOff, FaCog } from "react-icons/fa";
import { Link } from 'react-router-dom';
import axiosInstance from '../../API/axiosInstance'

function Header() {
  const [toggle, setToggle] = useState(false)
  const [dp, setDp] = useState("")
  const [token, setToken] = useState("")
  const [dropdown, setDropdown] = useState(false)
  const [userId, setUserId] = useState("")

  useEffect(() => {
    if (sessionStorage.getItem("token") && sessionStorage.getItem('users')) {
      const userToken = sessionStorage.getItem("token")
      const user = JSON.parse(sessionStorage.getItem("users"))
      setDp(user?.picture)
      setToken(userToken)
      setUserId(user?._id)
    }
  }, [token])
  return (
    <>
      <div className='grid grid-cols-3 p-3'>
        <div className='flex items-center'>
          <img width={"50px"} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx3GRtkod8-hsLa53F2UXCpMSIt6AFMRR73XqfaC0pYwe6xWFtNFXiRRA9&s=10" alt="logo" />
          <h1 className='text-2xl ms-3 font-bold md:hidden'>Bookstore</h1>
        </div>
        {/* Title */}
        <div className='md:flex justify-center items-center hidden'>
          <h1 className='text-2xl font-bold'>Bookstore</h1>
        </div>
        {/* Login */}
        <div className='md:flex justify-end items-center hidden'>
          <FaInstagram />
          <FaTwitter className='mx-2' />
          <FaFacebookSquare className='me-2' />
          {
            !token ?
              <Link to={'/login'} className='flex justify-center items-center ms-5 border rounded px-3 py-3 hover:bg-black hover:text-white'> <FaUser className='me-1' />
                Login</Link>
              :
              <div>
                {/* profile icon */}
                <button className='shadow-500 rounded hover:bg-gray-100' onClick={() => setDropdown(!dropdown)}>
                  <img width={'40px'} height={'40px'} style={{ borderRadius: '50%' }} src={dp == "" ? "https://img.magnific.com/premium-vector/avatar-profile-icon-flat-style-female-user-profile-vector-illustration-isolated-background-women-profile-sign-business-concept_157943-38866.jpg?semt=ais_hybrid&w=740&q=80" : dp.startsWith('https://lh3.googleusercontent.com') ? dp : `${axiosInstance.defaults.baseURL}/uploads/${dp}`} alt="profile icon" />
                </button>
                {/* dropdown menu */}
                {
                  dropdown &&
                  <div className='flex flex-col bg-white absolute right-0 z-10 w-40 p-2 shadow rounded mt-2 ring-1 ring-black/9'>
                    {/* profile link */}
                    <Link to={`/profile/${userId}`} className='flex items-center text-gray-600 text-sm px-3 py-2'><FaCog className='me-1' /> Profile</Link>
                    {/* logout button */}
                    <button className='flex items-center text-gray-600 text-sm px-3 py-2'>
                      <FaPowerOff className='me-1' /> Logout
                    </button>
                  </div>
                }
              </div>
          }
        </div>
      </div>
      {/* Navigation part */}
      <nav className='bg-black w-full text-white md:flex justify-center items-center p-3'>
        {/* menu and login at smal screens */}
        <div className='flex justify-between items-center text-2xl md:hidden'>
          <button onClick={() => { setToggle(!toggle) }}><FaBars /></button>
          {
            !token ?
              <Link to={'/login'} className='flex justify-center items-center ms-5 border rounded px-3 py-3 hover:bg-black hover:text-white'> <FaUser className='me-1' />
                Login</Link>
              :
              <div>
                {/* profile icon */}
                <button className='shadow-500 rounded hover:bg-gray-100' onClick={() => setDropdown(!dropdown)}>
                  <img width={'40px'} height={'40px'} style={{ borderRadius: '50%' }} src={dp == "" ? "https://img.magnific.com/premium-vector/avatar-profile-icon-flat-style-female-user-profile-vector-illustration-isolated-background-women-profile-sign-business-concept_157943-38866.jpg?semt=ais_hybrid&w=740&q=80" : dp.startsWith('https://lh3.googleusercontent.com') ? dp : `${axiosInstance.defaults.baseURL}/uploads/${dp}`} alt="profile icon" />            </button>
                {/* dropdown menu */}
                {
                  dropdown &&
                  <div className='flex flex-col bg-white absolute right-0 z-10 w-40 p-2 shadow rounded mt-2 ring-1 ring-black/9'>
                    {/* profile link */}
                    <Link to={`/profile/${userId}`} className='flex items-center text-gray-600 text-sm px-3 py-2'><FaCog className='me-1' /> Profile</Link>
                    {/* logout button */}
                    <button className='flex items-center text-gray-600 text-sm px-3 py-2'>
                      <FaPowerOff className='me-1' /> Logout
                    </button>
                  </div>
                }
              </div>
          }
        </div>
        <ul className={toggle ? 'flex flex-col' : 'md:flex hidden'}>
          <li><Link to={'/'} className='md:mx-4 mt-2'>HOME</Link></li>
          <li><Link to={'/books'} className='md:mx-4 mt-2'>BOOKS</Link></li>
          <li><Link to={'/contact'} className='md:mx-4 mt-2'>CONTACT</Link></li>
        </ul>
      </nav>
    </>
  )
}

export default Header
