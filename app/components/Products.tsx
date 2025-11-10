import React from "react";

const Products = () => {
  return (
   <div className=" hidden group-hover:flex  fixed top-52 left-30 w-4/5 bg-background [box-shadow:30px_30px_30px_60px_#EFEFEF] rounded-4xl p-7">
       <div className="flex flex-wrap w-3/4 border-b-2 border-gray-300">
        <div className="p-5 w-1/2 hover:bg-hover rounded-3xl">
          <h1 className="text-3xl font-semibold mb-5">
            Zendesk for customer service
          </h1>

          <p className="text-xl tracking-wide">
            The complete AI-powered solution
          </p>
          <img src="/media/pd.jpeg" alt="" className="mt-5 rounded-3xl" />
          <p className="text-2xl font-bold leading-10">Enhance your workflows</p>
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
              <span> Ticketing</span>
            </li>
            <li className="flex  hover:bg-hover items-center gap-2  h-12">
              <img src="/media/i2.svg" className="size-5" alt="" />
              <span>Messaging and live chat</span>
            </li>
            <li className="flex  hover:bg-hover items-center gap-2  h-12">
              <img src="/media/i5.svg" className="size-5" alt="" />
              <span>Help center</span>
            </li>

            <li className="flex  hover:bg-hover items-center gap-2  h-12">
              <img src="/media/i4.svg" className="size-5" alt="" />
              <span>Voice</span>
            </li>
            <li className="flex  hover:bg-hover items-center gap-2  h-12">
              <img src="/media/i3.svg" className="size-5" alt="" />
              <span>Quality assurance</span>
            </li>
            <li className="flex  hover:bg-hover items-center gap-2  h-12">
              <img src="/media/i2.svg" className="size-5" alt="" />
              <span>Data privacy and protection</span>
            </li>
            <li className="flex  hover:bg-hover items-center gap-2  h-12">
              <img src="/media/i1.svg" className="size-5" alt="" />
              <span>Workforce management</span>
            </li>
            <li className="flex  hover:bg-hover items-center gap-2  h-12">
              <img src="/media/i5.svg" className="size-5" alt="" />
              <span>Enhance your workflows</span>
            </li>
          </ul>
        </div>
        <div className="w-full border-t-2 mr-20 ml-5 py-3  mt-5 border-gray-200">
          <ul className="flex gap-7 text-[16px] font-semibold">
            <li>Zendesk for employee service <button className="p-2 bg-lime-300 rounded-xl">Featured</button></li>
            <li>Zendesk for contact center</li>
            <li>Zendesk Platform</li>
          </ul>

</div>
      </div>
      <div className="w-1/4 bg-gray-200 pt-20 overflow-hidden">
        <img src="/media/dash.webp" alt="" className="translate-x-30 hover:translate-x-10 transition h-[450px] mb-5" />
       <p className="underline underline-offset-6">Take a quick tour</p>
      </div>
    </div>
  );
};

export default Products;
