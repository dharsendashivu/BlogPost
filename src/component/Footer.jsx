import "./Footer.css";
import { useContext, useState } from "react";
import ModeContext from "../context/ModeContext";

export function Footer() {
  const currentYear = new Date().getFullYear();

// ✅ useContext
const ctx = useContext(ModeContext);
  return (
    <footer className={`footer ${ctx.mode}`}>
       <p>&copy; {currentYear} ,All rights are reserved <b>BlogPost</b> </p>
    
    </footer>
  );
}
