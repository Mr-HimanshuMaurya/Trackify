import { API_PATHS } from "./apiPath";
import axiosInstance from "./axiosinstance";

const uploadImage = async (imageFile) => {
    const formData = new FormData();
    //Append imagefile to form data
    formData.append('image', imageFile);

    try{
        const response = await axiosInstance.post("http://localhost:8000/api/auth/upload-image", formData,{
            headers:{
                'Content-Type':'multipart/form-data', //Set header for file Upload
            },
        });
        return response.data; //Return response data
    }catch(error){
        console.error('Error uploading the image', error);
        throw error; //Rethrow error for handling
    }
};

export default uploadImage;