import axiosInstance from "./axiosinstance";

const apiService = async(httpMethod,url,reqBody) => {
    const reqConfig ={
        method: httpMethod,
        url,
        data:reqBody
    }
    return axiosInstance(reqConfig);
}

export default apiService;