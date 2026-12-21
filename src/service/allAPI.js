import apiService from "../api/apiService";

// user registration api call
export const regUser = async (userDetails)=>{
    return await apiService('POST','/users',userDetails)    
}

// owner registration api call
export const regOwner = async (userDetails)=>{
    return await apiService('POST','/owners',userDetails)    
}
