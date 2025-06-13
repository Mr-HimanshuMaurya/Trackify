let IS_PROD = true;

const server = IS_PROD ?

    "https://trackify-backend-ly4a.onrender.com"    

           :   

     "http://localhost:8000"
     


export default server;