"use client"
import Button from "./Button";
import Agent from "./Agent";
import Resources from "./Resources";
import Solutions from "./Solutions";
import Products from "./Products";
import { useState } from "react";


const Navbar = () => {
  const [active, setActive] = useState(false);
  return (
    <div className="sticky top-0">
      <nav className="bg-white w-full border-b-2 border-b-gray-200  flex   py-1   items-center lg:justify-evenly justify-between text-2xl lg:px-30 px-5">
        <img
          src="/media/zlogo.svg"
          className="size-30 hidden lg:block"
          alt="LOGO"
        />
        <img
          src="/media/z.png"
          className="size-30 block lg:hidden h-8"
          alt="LOGO"
        />
        <ul className="hidden lg:flex  items-center w-full lg:justify-evenly justify-between pl-20">
          <li className="hover:bg-amber-300 flex group">
            <img src="/media/stars.svg" className="mr-2" alt="" />
            Zendesk AI Agents
            <Agent />
          </li>

          <li className="group">
            Products
            <Products />
          </li>
          <li className="group">
            Solutions
            <Solutions />
          </li>
          <li className="group">
            Resources
            <Resources />
          </li>
          <li>Pricing</li>
          <Button text={"Try for free"} />
          <button className="text-xl mb-5 border-2 py-3 px-8 rounded-4xl border-gray-500 mt-3 hover:bg-gray-50">
            View Demo
          </button>
        </ul>

        <img
          src={active? "/media/x.png":"/media/handburger.svg"}
          className="block lg:hidden size-12 "
          alt=""
          onClick={() => setActive(!active)}
        />

        
      </nav>
      <div className={active ? "flex flex-col fixed top-18 left-0 bg-background w-full z-10" : "hidden"}>
          <ul className="w-full">
            <li className="w-full border rounded-none hover:bg-hover p-4" onClick={() => setActive(!active)}>Zendesk AI Agent</li>
            <li onClick={() => setActive(!active)} className="w-full border-b rounded-none hover:bg-hover p-4">Products</li>
            <li onClick={() => setActive(!active)} className="w-full border-b rounded-none hover:bg-hover p-4">Solutions</li>
            <li onClick={() => setActive(!active)} className="w-full border-b rounded-none hover:bg-hover p-4">Resources</li>
            <li onClick={() => setActive(!active)} className="w-full border-b rounded-none hover:bg-hover p-4">Pricing</li>
            <li onClick={() => setActive(!active)} className="w-full border-b rounded-none hover:bg-hover p-4">Company</li>
            <li onClick={() => setActive(!active)} className="w-full border-b rounded-none hover:bg-hover p-4">Language</li>
            <li onClick={() => setActive(!active)} className="w-full border-b rounded-b-[] hover:bg-hover p-4">Sign In</li>
            <li onClick={() => setActive(!active)} className="w-full border-b rounded-none hover:bg-hover p-4">Contact</li>
          </ul>
          <button className="w-full bg-lime-500 text-white rounded-2xl py-4 my-1">Try for Free</button>
          <button className="w-full  border rounded-2xl py-4 my-1">View Demo</button>
        </div>
    </div>
  );
};

export default Navbar;
