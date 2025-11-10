import Chatbutton from "../components/Chatbutton";
const page = () => {
  return (
    <div>
      <nav className="bg-white w-screen border-b-2 border-b-gray-200 fixed top-0 flex justify-between  lg:py-4 py-0 px-36 flex-wrap">
        <img src="/media/zlogo.svg" className="size-30" alt="LOGO" />
        <div className="flex gap-7 pt-8">
          <button className=" mb-5 lg:text-xl text-sm py-3  px-8 rounded-4xl border-gray-500 bg-lime-300 ">
            Try for free
          </button>
          <button className="text-xl mb-5 border-2 py-3 px-8 rounded-4xl border-gray-500">
            View Demo
          </button>
        </div>
      </nav>
      <div className="flex  w-screen justify-center ">
        <div className="min-w-xs border-b-2 border-b-gray-200  mt-62 mb-24 pb-12 w-2/6">
          <h1 className="lg:text-5xl  text-3xl lg:leading-20 leading-15">Sign in to Zendesk</h1>
          <p className="lg:text-3xl text-xl leading-24">yoursubdomain.zendesk.com</p>
          <div className="flex justify-between border p-3 rounded-2xl ">
            <input type="text" className="border-r-1 w-full mr-2" />
            <p>.zendesk.com</p>
          </div>
          <p className="mb-4 underline leading-12">Forgot your subdomain?</p>
          <button className="block mb-5 py-4 px-5 rounded-2xl  bg-lime-300 w-full text-2xl">
            Sign in
          </button>
          <button className="block mb-5 border-2 py-4 px-5 rounded-2xl border-gray-500 w-full text-2xl">
            New here? Start free trial
          </button>
        </div>
      </div>
      <ul className="flex gap-5 w-screen justify-center">
        <li className="text-decoration-line: underline">Sign in to Chat</li>
        <li className="text-decoration-line: underline">Sign in to Sell</li>
        <li className="text-decoration-line: underline">Sign in to Sunshine Conversations</li>
      </ul>

      <footer className="border-t-gray-700 w-screen py-16">
        <ul className="flex gap-5 w-screen justify-center">
          <li>Terms of Use</li>
          <li>Privacy Notice</li>
          <li>Cookie Notice</li>
          <li>Cookie settings</li>
          <li>Trust Center</li>
          <li>©Zendesk 2025</li>
        </ul>
      </footer>
      <Chatbutton/>
    </div>
  );
};

export default page;
