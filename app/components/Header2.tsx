import React from 'react'

const Header2 = () => {
  return (
    <div>
        <div className="hidden md:block ">
        <ul className="flex justify-end lg:mr-32 mr-10 gap-5 text-lg font-semibold cursor-pointer items-center">
          <li className=" hover:underline underline-offset-5">Sign in</li>
          <li className=" hover:underline underline-offset-5">
            Zendesk Help center
          </li>
          <li className=" hover:underline underline-offset-5">Company</li>
          <li className=" hover:underline underline-offset-5">Contact us</li>
          <li className=" hover:underline underline-offset-5">Language</li>
        </ul>
      </div>
      
    </div>
  )
}

export default Header2
