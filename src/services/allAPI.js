import apiService from "../API/apiService";


// register api : called by Auth component when register button clicked

export const registerApi = async(userData) => {
  return await apiService("POST", "/register", userData)
}
// login api : called by Auth component when login button clicked

export const loginApi = async(userData) => {
  return await apiService("POST", "/login", userData)
}

//Google login api : called by Auth component when login button clicked
export const googleLoginApi = async(userData) => {
  return await apiService("POST", "/google-login", userData)
}

// userEditApi : called by Edit component when update button is clicked
export const userUpdateApi = async(userId, userData) => {
  return await apiService("PUT", `user/${userId}`, userData)
}

