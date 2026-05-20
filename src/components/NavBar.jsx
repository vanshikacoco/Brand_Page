import { useState } from "react";
import {NavLink } from "react-router-dom";
import { SiNike } from "react-icons/si";
import brand_logo from "../assets/brand_logo.png";
const NavBar = () => {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <nav className="flex  justify-around bg-gray-100 h-20 items-center">
      <div className="h-12 w-12 flex items-center justify-center">
       <img src={brand_logo}/>
      </div>
      <div >
        <ul className="flex justify-center gap-20 ">
          <li>
            <NavLink className={({ isActive }) => isActive ? "text-orange-700 font-bold" : "text-gray-700"} to="/">Home</NavLink>
          </li>
          <li>
            <NavLink className={({ isActive }) => isActive ? "text-orange-700 font-bold" : "text-gray-700"} to="/about">About</NavLink>
          </li>
          <li>
            <NavLink className={({isActive})=>isActive?"text-orange-700 font-bold":"text-gray-700"} to="/contact">Contact</NavLink>
          </li>
          <li>
            <NavLink className={({isActive})=>isActive?"text-orange-700 font-bold":"text-gray-700"} to="/setting">Setting</NavLink>
          </li>
        </ul>
      </div>
       <div className="h-12 w-20 border-2 rounded-md text-center p-2 bg-orange-500">
        <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
          {isLoggedIn ? "Logout" : "Login"}
        </button>
      </div>
    </nav>
  );
};
export default NavBar;
