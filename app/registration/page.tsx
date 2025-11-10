"use client";

import { addProduct, sendMail } from "../utils/action";
import { useRef, useTransition } from "react";
import { useActionState,startTransition } from "react";
const Page =() => {
    const [ispending,startTransition]=useTransition()
  const fullname = useRef<HTMLInputElement>(null);
  const email = useRef<HTMLInputElement>(null);

  const createAccount = async () => {
    const fullName = fullname.current?.value;
    const eMail = email.current?.value;

    if (fullName && eMail) {
        startTransition(async()=>{ await sendMail({ fullName, eMail });})
     ;
    }
  };

  return (
    <div className="flex items-center justify-center bg-neutral-100 h-screen w-screen ">
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
          <h1 className="text-2xl font-semibold mb-4">Create Account</h1>

          <form className="space-y-4">
            <input
              ref={fullname}
              type="text"
              placeholder="Full Name"
              className="w-full border p-2 rounded"
            />

            <input
              ref={email}
              type="email"
              placeholder="Email"
              className="w-full border p-2 rounded"
            />

            <button
             onClick={createAccount}
              className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
            >
                {ispending? "Creating product":"create"}
            
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Page;
