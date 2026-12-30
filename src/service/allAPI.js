import apiService from "../api/apiService";

// user registration api call
export const regUser = async (userDetails)=>{
    return await apiService('POST','/users',userDetails)    
}

// owner registration api call
export const regOwner = async (userDetails)=>{
    return await apiService('POST','/owners',userDetails)    
}


// login user api call
export const loginUser=async()=>{
    return await apiService('GET',`/users`,{})
}
// login owner api call
export const loginOwner=async()=>{
    return await apiService('GET',`/owners`,{})
}

// owner registration api call
export const regProperty = async (propertyDetails)=>{
    return await apiService('POST','/properties',propertyDetails)    
}

// owner can see there properties
export const getProperty=async(ownerId)=>{
    return await apiService('GET',`/properties?ownerId=${ownerId}`,{})
}

// user Home page display the all type of property
export const getAllProperty = async ()=>{
    return await apiService('GET','/properties',{})    
}

// wishlist api calls
export const getUserWishlist = async (userId)=>{
    return await apiService('GET',`/wishlist?userId=${userId}`,{})
}

export const saveWishlistItem = async (wishlistItem)=>{
    return await apiService('POST','/wishlist',wishlistItem)
}

export const deleteWishlistItem = async (wishlistId)=>{
    return await apiService('DELETE',`/wishlist/${wishlistId}`,{})
}