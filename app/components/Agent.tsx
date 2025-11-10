import React from "react";

const Agent = () => {
  return (
    <div className=" hidden group-hover:flex  fixed top-52 left-30 w-2/3 bg-background [box-shadow:30px_30px_30px_60px_#EFEFEF] rounded-4xl p-7">
      <div className="p-5 w-1/2 hover:bg-hover rounded-3xl">
        <h1 className="text-3xl font-semibold mb-5">Zendesk AI Agents </h1>
        <p className="text-xl tracking-wide">
          Resolve customer and employee conversations across any channel
        </p>
        <img src="/media/aiagent.png" alt="" className="mt-5 rounded-3xl" />
      </div>
      <div className="w-1/2">
        <ul>
          <li className="flex hover:bg-hover w-full items-center gap-2 h-12">
            <img src="/media/i1.svg" className="size-5 " alt="" />
            <span>AI agents</span>
          </li>
          <li className="flex  hover:bg-hover items-center gap-2 h-12">
            <img src="/media/i4.svg" className="size-5" alt="" />
            <span> Copilot</span>
          </li>
          <li className="flex  hover:bg-hover items-center gap-2  h-12">
            <img src="/media/i3.svg" className="size-5" alt="" />
            <span> Zendesk AI</span>
          </li>
          <li className="flex  hover:bg-hover items-center gap-2  h-12">
            <img src="/media/i2.svg" className="size-5" alt="" />
            <span>AI research</span>
          </li>
          <li className="flex  hover:bg-hover items-center gap-2  h-12">
            <img src="/media/i5.svg" className="size-5" alt="" />
            <span>Trust and security</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Agent;
