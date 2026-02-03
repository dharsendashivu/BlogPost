
import { Navbar } from "./Navbar";
import Lottie from 'react-lottie-player'
import lottieJson from '../assets/Page Not Found 404.json'


export default function NotFound() {
  return (
    <>
      <Navbar />

      <div style={{textAlign:"center",padding:"40px"}}>
        <h1>404 - Page Not Found</h1><br/>
       <center>
       <Lottie
            loop
            animationData={lottieJson}
            play
            style={{ width: 400, height: 400,alignItems:"center"}}
        />
        </center>
       

        
      </div>
    </>
  );
}
