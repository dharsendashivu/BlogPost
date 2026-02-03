import { Navigate } from "react-router-dom";
import RootLayout from "../Pages/RootLayout";

export default function AuthGuard(){
    const logInData=JSON.parse(localStorage.getItem("logInData"));

    if(!logInData)
        {
        //using replace not add a new entry,oveewrite the current one

        return<Navigate to="/login" replace />;
        }
        return<RootLayout/>
    }