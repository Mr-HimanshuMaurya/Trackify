import { useContext, useEffect } from "react"
import { UserContext } from "../context/forUserContext.jsx";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../utils/axiosinstance.js"
import { API_PATHS } from "../utils/apiPath.js";


export const useUserAuth =() =>{
    const {user, updateUser, clearUser} = useContext(UserContext);
    const navigate = useNavigate();

    useEffect(()=>{
        if (user) return;

        let isMounted = true;

        const fetchUserInfo = async () =>{
            try{
                const response =- await axiosInstance.get(API_PATHS.Auth.GET_USER_INFO);

                if(isMounted && response.data ){
                    updateUser(response.data);
                }
            }catch(error){
                console.error("FAILED TO FETCH USER INFO", error);
                if(isMounted){
                    clearUser();
                    navigate("./login")
                }
            }
        };

        fetchUserInfo();

        return()=>{
            isMounted = false;
        }
    }, [updateUser, clearUser, navigate])
} 