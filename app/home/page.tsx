import Chatbutton from "../components/Chatbutton";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import Card from "../components/Card";
import Button from "../components/Button";
import Header from "../components/Header";
import Header2 from "../components/Header2";
import Hero from "../components/Hero";


const page = () => {
   
  return (
    <div>
      <Header />
      <Header2/>
      <Navbar />

      <div className="flex  w-full justify-center ">
        <div className="min-w-xs lg:mt-30 mt-10 lg:mb-24 mb-5 pb-12 lg:px-24 px-5 text-center">
          <h1 className="lg:text-8xl  text-3xl lg:leading-20 leading-10">
            Deliver beautifully simple service with Zendesk AI Agents
          </h1>
          <p className="lg:text-3xl text-xl lg:leading-24 leading-12">
            Powering over 10,000 AI customers and counting
          </p>
          <div className="flex justify-center flex-wrap min-w-xs">
            <input
              type="text"
              className="lg:w-2/5 w-full border mr-3 border-gray-400 rounded-2xl text-xl p-3 "
              placeholder="Enter Work email"
            />
            <Button text={"Try for free"} />
          </div>
        </div>
      </div>
     <Hero/>
      <section className=" mt-5 flex flex-col justify-center items-center">
        <div className=" flex items-center flex-col md:flex-row justify-center w-[90%] md:gap-20 gap-5 mt-8">
          <h3 className="text-sm uppercase font-bold">
            Trusted by 100,000+ companies
          </h3>

          <div className=" relative overflow-hidden">
            <div className="scroll absolute top-0 left-0 w-32 h-32 bg-gradient-to-r from-white via-transparent to-transparent z-[-1]" />
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-l from-white via-transparent to-transparent z-10" />
            <div className="flex w-[200%] scroll">
              <div className="flex gap-5 items-center justify-center w-1/2">
                <img
                  src="https://web-assets.zendesk.com/is/image/zendesk/Squarespace_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2"
                  alt=""
                  className="w-40 object-cover"
                />
                <img
                  src="https://web-assets.zendesk.com/is/image/zendesk/Uber_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2"
                  alt=""
                  className="w-15  object-cover"
                />
                <img
                  src="https://web-assets.zendesk.com/is/image/zendesk/StanleyBlackDecker_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2"
                  alt=""
                  className="w-50 object-cover"
                />
                <img
                  src="https://web-assets.zendesk.com/is/image/zendesk/Tesco_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2"
                  alt=""
                  className="w-25 object-cover"
                />
                <img
                  src="https://web-assets.zendesk.com/is/image/zendesk/Lush_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2"
                  alt=""
                  className="w-20 object-cover"
                />
                <img
                  src="https://web-assets.zendesk.com/is/image/zendesk/IngramMicro_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2"
                  alt=""
                  className="w-30 object-cover"
                />
                <img
                  src="https://web-assets.zendesk.com/is/image/zendesk/Grubhub_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2"
                  alt=""
                  className="w-30 object-cover"
                />
                <img
                  src="https://web-assets.zendesk.com/is/image/zendesk/Liberty_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2"
                  alt=""
                  className="w-30 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="flex flex-wrap  lg:mx-20 rounded-3xl  ">
        <div className="lg:rounded-l-4xl rounded-l-0 lg:w-1/3 w-full bg-[url(/media/bggreen.png)] text-white flex flex-col justify-center items-center lg:px-16 px-5 bg-cover py-10">
        <img src="/media/z25.png" alt="" />
          <h1 className="text-5xl lg:leading-36 leading-15">Zendesk AI Summit</h1>
          <p className=" text-xl leading-10">
            Top innovators and leaders from Linkedin and OpenAI shared how
            they're making AI work in the rea world. Explore their insights,
            deep dives, and new products on-demand
          </p>
          <button className="block  py-4 px-5 rounded-2xl  bg-lime-300  text-2xl text-black font-semibold">
           Watch now
          </button>
        </div>
        <div className="lg:w-2/3 w-full bg-green-950 text-white lg:rounded-r-4xl rounded-r-0 lg:p-15 p-5">
          <div className="flex items-center w-full flex-wrap">
            <img src="/media/1.png" className="lg:w-2/5  w-full" alt="" />
            <div className="lg:p-20 p-5 lg:w-3/5 w-full">
              <h3 className="text-3xl font-semibold">
                
                Introducing Zendesk Voice
              </h3>
              <p className="text-2xl">
                AI agents AI agents that are purpose-built for the voice channel
                and designed to understand natural speech, take action, and
                resolve issues without needing to escalate.
              </p>
              <p className="underline-offset-8 underline text-2xl">
                Find out more
              </p>
            </div>
          </div>

          <div className="flex items-center w-full flex-wrap">
            <img src="/media/2.png" className="lg:w-2/5 w-full" alt="" />
            <div className="lg:p-20 p-5 lg:w-3/5 w-full">
              <h3 className="text-3xl font-semibold">
                {" "}
                Introducing Zendesk Admin Copilot
              </h3>
              <p className="text-2xl">
                The only proactive AI assistant builtfor admins—delivering a
                personalized digest to highlight priorities,a conversational
                assistant, and carrying out approved changes. Find out more
              </p>
              <p className="underline-offset-8 underline text-2xl">
                Find out more
              </p>
            </div>
          </div>

          <div className="flex items-center flex-wrap">
            <img src="/media/3.png" className="lg:w-2/5 w-full" alt="" />
            <div className="lg:p-20 p-5 lg:w-3/5 w-full">
              <h3 className="text-3xl font-semibold">
                {" "}
                Introducing Zendesk IT asset management
              </h3>
              <p className="text-2xl">
                Native IT asset management brings real-time tracking, faster
                troubleshooting, and proactive lifecycle management—directly
                from your service desk.
              </p>
              <p className="underline-offset-8 underline text-2xl">
                Find out more
              </p>
            </div>
          </div>
        </div>
      </div>

      <section>
        <div className="flex lg:mx-30 mx-5 flex-wrap">
          <div className="lg:w-2/5 w-full">
            <p className="text-2xl font-semibold">
              Our award-winning service solution{" "}
            </p>
            <h1 className="lg:text-6xl text-4xl lg:leading-16 leading-10">
              Recognized by industry leaders
            </h1>
          </div>
          <div className="flex justify-around flex-wrap w-full lg:w-3/5">
            <img src="/media/logo1.svg" alt="" className="size-62" />
            <img src="/media/logo2.svg" alt="" className="size-62" />
            <img src="/media/logo3.svg" alt="" className="size-62" />
            <img src="/media/logo4.svg" alt="" className="size-62" />
          </div>
        </div>
      </section>

      <div className="flex w-full flex-wrap lg:mt-42 mt-5">
        <div className="lg:w-1/2 w-full lg:pr-10 px-5 mb-5">
          <img src="/media/girl.webp" alt="" />
        </div>
        <div className="lg:w-1/2 w-full mb-10 lg:px-30 px-5 flex flex-col justify-between ">
          <h1 className="lg:text-6xl text-4xl lg:leading-16 leading-10">
            The complete customer service solution{" "}
          </h1>
          <p className="text-2xl leading-8 mb-5">
            {" "}
            Bring together customer conversations from all channels, giving
            agents the context they need. Access dashboards and data easily for
            better service quality. Start resolving requests automatically with
            Zendesk AI from day one.{" "}
          </p>
          <div className="flex items-center justify-between">
            <button className="text-xl  font-semibold border-2 py-3 px-8 rounded-4xl border-gray-500 mt-3 hover:bg-gray-50 lg:w-2/3 w-full">
              Explore customer service
            </button>
            <img src="/media/play.svg" className="size-6 mb-5" alt="" />
            <p className="underline-offset-4 underline text-2xl">Watch video</p>
          </div>
        </div>
      </div>
      <div className="flex w-full flex-wrap items-center">
        <div className="lg:w-1/2 w-full lg:px-30 px-5">
          <h1 className="lg:text-6xl text-4xl lg:leading-16 leading-10">
            Make employee service effortless
          </h1>
          <p className="text-2xl leading-8">
            Our employee service solution with Zendesk AI makes it simple for
            teams to get the help they need and stay efficient at scale.{" "}
          </p>
          <button className="text-xl  font-semibold border-2 py-3 px-8 rounded-4xl border-gray-500 mt-3 hover:bg-gray-50  lg:w-2/3 w-full mb-5">
            Explore customer service
          </button>
        </div>
        <div className="lg:w-1/2 w-full lg:px-30 px-5">
          <img src="/media/comp.webp" alt="" />
        </div>
      </div>

      <div className="flex justify-evenly flex-wrap gap-5 lg:p-30 p-5">
        <h1 className="lg:text-6xl text-4xl w-screen leading-42 sm:text-left text-center">
          Additional resources
        </h1>
        <Card
          image={"/media/orange.jpeg"}
          icon={"/media/product.svg"}
          title={"PRODUCTS"}
          content={"A powerful, flexible platform"}
        />
        <Card
          image={"/media/c2.webp"}
          icon={"/media/report.svg"}
          title={"REPORT"}
          content={"CX Trends 2025"}
        />
        <Card
          image={"/media/c3.webp"}
          icon={"/media/guide.svg"}
          title={"GUIDE"}
          content={"Zendesk AI: the service superpower"}
        />
        <Card
          image={"/media/c4.webp"}
          icon={"/media/article.svg"}
          title={"ARTICLE"}
          content={"What is customer support?"}
        />
      </div>

      <div className="lg:px-30 px-5 bg-green-800 lg:m-20 m-5 rounded-4xl py-20 text-white lg:text-4xl text-2xl flex flex-wrap items-center justify-between">
        <p className="lg:text-left text-center">
          Exceed every customer expectation
        </p>
        <div className="flex gap-5 ">
          <Button text={"Try for free"} />
          <button className="text-xl mb-5 border-2 py-3 px-8 rounded-4xl border-gray-500 text-white hover:bg-green-700">
            Get a demo
          </button>
        </div>
      </div>
      <div className="flex lg:mx-20 mx-5 justify-between flex-wrap">
        <div className="lg:w-1/2 w-full lg:px-10 px-5">
          <h4 className="text-2xl font-semibold">Return on investment</h4>{" "}
          <h1 className="lg:text-6xl text-4xl w-screen leading-28 sm:text-left text-center">
            Maximize your ROI
          </h1>{" "}
          <p className="text-xl mb-10">
            You’ll save time and money with Zendesk. But don’t take it from us;
            take it from Forrester. Their Total Economic Impact™ (TEI) study
            showed 301% return on investment over three years.
          </p>{" "}
          <p className="underline-offset-8 underline text-2xl">
            Read the full study
          </p>
        </div>
        <div className="lg:w-1/2 w-full lg:px-30 px-5">
          <h1 className="text-xl flex items-center font-semibold leading-10 gap-5">
            <img src="/media/markcircle.svg" className="size-5" alt="" />
            Improve time to value{" "}
          </h1>
          <p className="pl-10 text-xl">
            Zendesk works out of the box. Solve customer problems right away,
            rather than configuring complex software.
          </p>{" "}
          <h1 className="text-xl flex items-center font-semibold leading-10 gap-5">
            <img src="/media/markcircle.svg" className="size-5" alt="" />
            Reduce effort per ticket
          </h1>
          <p className="pl-10 text-xl">
            {" "}
            Self-service and automation deflect up to 25% of agent contacts.
            Resolve remaining tickets faster with rich customer insights.
          </p>
          <h1 className="text-xl flex items-center font-semibold leading-10 gap-5">
            <img src="/media/markcircle.svg" className="size-5" alt="" /> Keep
            costs low
          </h1>{" "}
          <p className="pl-10 text-xl">
            You don’t need a developer army to start using Zendesk, or an influx
            of agents to keep using it. Efficiency and automation are baked in.
          </p>
        </div>
      </div>

      <div className="flex justify-evenly flex-wrap gap-5 mt-10">
        <div className="text-center lg:size-96 w-full">
          <h1 className="lg:text-8xl text-6xl">301%</h1>
          <h2 className="text-3xl">Average ROI</h2>{" "}
          <p className="text-xl">Customers achieved over three years</p>
        </div>
        <div className="text-center lg:size-96 w-full">
          <h1 className="lg:text-8xl text-6xl">$23</h1>
          <h2 className="text-3xl">Million</h2>{" "}
          <p className="text-xl">
            Net present value customers reached over three years
          </p>
        </div>
        <div className="text-center lg:size-96 w-full">
          <h1 className="lg:text-8xl text-6xl">6</h1>
          <h2 className="text-3xl">Months</h2>{" "}
          <p className="text-xl">
            Time it took for customers to receive payback
          </p>
        </div>
      </div>
      <div className="flex flex-wrap bg-green-900 text-white lg:p-20 p-5">
        <div className="lg:w-1/2 w-full p-10 items-center">
          <h3 className="text-3xl leading-16 "> The #1 service solution </h3>
          <h1 className="text-6xl leading-16 ">
            Powering 100,000+ of the best customer and employee experiences
          </h1>
          <div className="flex flex-wrap gap-10 mt-10">
            <Button text={"Try for free"} />
            <button className="text-xl mb-5 border-2 py-3 px-8 rounded-4xl border-gray-500 text-white hover:bg-green-700">
              Get a demo
            </button>
          </div>
        </div>


        <div className=" lg:w-1/2 w-full p-5">
          <img src="/media/2p.webp" alt="" />
        </div>
        <div className=" relative w-full overflow-hidden">
            <div className="scroll absolute top-0 left-0 w-32 h-32 bg-gradient-to-r from-green-900 via-transparent to-transparent z-10" />
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-l from-green-700 via-transparent to-transparent z-10" />
            <div className="flex w-[200%] scroll">
              <div className="flex gap-5 items-center justify-center w-1/2">
                <img
                  src="https://web-assets.zendesk.com/is/image/zendesk/Squarespace_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2"
                  alt=""
                  className="w-40 object-cover"
                />
                <img
                  src="https://web-assets.zendesk.com/is/image/zendesk/Uber_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2"
                  alt=""
                  className="w-15  object-cover"
                />
                <img
                  src="https://web-assets.zendesk.com/is/image/zendesk/StanleyBlackDecker_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2"
                  alt=""
                  className="w-50 object-cover"
                />
                <img
                  src="https://web-assets.zendesk.com/is/image/zendesk/Tesco_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2"
                  alt=""
                  className="w-25 object-cover"
                />
                <img
                  src="https://web-assets.zendesk.com/is/image/zendesk/Lush_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2"
                  alt=""
                  className="w-20 object-cover"
                />
                <img
                  src="https://web-assets.zendesk.com/is/image/zendesk/IngramMicro_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2"
                  alt=""
                  className="w-30 object-cover"
                />
                <img
                  src="https://web-assets.zendesk.com/is/image/zendesk/Grubhub_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2"
                  alt=""
                  className="w-30 object-cover"
                />
                <img
                  src="https://web-assets.zendesk.com/is/image/zendesk/Liberty_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2"
                  alt=""
                  className="w-30 object-cover"
                />
              </div>
            </div>
          </div>
      
        
      </div>
      <Footer />
      <Chatbutton />
    </div>
  );
};

export default page;
