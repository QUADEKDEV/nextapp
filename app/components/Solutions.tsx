import React from "react";

const Solutions = () => {
  return (
    <div className=" hidden group-hover:flex  fixed top-52 left-30 w-4/5 bg-background [box-shadow:30px_30px_30px_60px_#EFEFEF] rounded-4xl p-7">
      <div className="flex flex-wrap w-3/4 border-b-2 border-gray-300">
        <div
          className="w-1/3 
        "
        >
          <ul>
            <li className="hover:bg-hover">Trust and security</li>
            <li className="hover:bg-hover">Events and webinars</li>
            <li className="hover:bg-hover">Customer stories</li>
            <li className="hover:bg-hover">Blog</li>
            <li className="hover:bg-hover">CX Trends</li>
          </ul>
        </div>
        <div
          className="w-1/3 
        "
        >
          <ul>
            <li className="hover:bg-hover"> What’s New with Zendesk</li>
            <li className="hover:bg-hover">Newsroom </li>
            <li className="hover:bg-hover">API and developers </li>
            <li className="hover:bg-hover">Partners</li>
            <li className="hover:bg-hover"> Professional services</li>
          </ul>
        </div>
        <div
          className="w-1/3
        "
        >
          <ul>
            <li className="hover:bg-hover">Training and certifications</li>
            <li className="hover:bg-hover">Zendesk Help center</li>
            <li className="hover:bg-hover">Community</li>
          </ul>
        </div>

        <div className="w-full border-t-2 mr-20 ml-5 py-3  mt-5 border-gray-200">
          Need more help?  Contact Professional Services
        </div>
      </div>
      <div className="w-1/4 bg-gray-200 pt-10 overflow-hidden flex flex-col justify-center items-center ">
        <img
          src="/media/g25.png"
          alt=""
           className="size-66 rounded-2xl"
        />
        Zendesk AI Summit 2025
Join 20,000+ leaders at our biggest digital event to see how AI delivers resolutions at scale.


        <p className="underline underline-offset-6">Watch now</p>
      </div>
    </div>
  );
};

export default Solutions;
