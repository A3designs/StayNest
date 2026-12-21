import apiService from "../api/apiService";

export const regUser = async (userDetails)=>{
    return await apiService('POST','/users',userDetails)    
}