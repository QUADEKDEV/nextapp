import React from "react";

const Resources = () => {
  return (
    <div className=" hidden group-hover:flex  fixed top-52 left-30 w-2/3 bg-background [box-shadow:30px_30px_30px_60px_#EFEFEF] rounded-4xl p-7">
      <div className="flex text-[20px] leading-5 justify-between  gap-10 w-full ">
        <div
          className="w-1/3 
        "
        >
          <ul>
            <li className="hover:bg-hover">Trust and security</li>
            <li className="hover:bg-hover">Events and webinars</li>
            <li className="hover:bg-hover" >Customer stories</li>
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
      </div>
    </div>
  );
};

export default Resources;
