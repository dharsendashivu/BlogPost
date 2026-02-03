import { Outlet } from "react-router-dom";
import { Navbar } from "../component/Navbar";
import { Footer } from "../component/Footer";
import Snowfall from "react-snowfall";


export default function RootLayout(){
    return(
        <>
        <Navbar/>
        
      {/*   define nested root */}
        <Outlet/>
        <Snowfall 
        color="#5d88fc" 
        snowflakeCount={200}
        />  
        <Footer/>
        </>
    );

}