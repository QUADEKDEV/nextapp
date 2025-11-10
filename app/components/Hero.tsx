import React from 'react'

const Hero = () => {
  return (
    <div>
       <div className="lg:px-48 p-2 flex justify-center items-center">
        <img
          src="/media/p1.webp"
          className="lg:block hidden rounded-4xl transition-transform   w-96 transform translate-x-36 translate-y-2 duration-800 h-68 z-[-2]"
          alt=""
        />
        <img
          src="/media/p2.webp"
          className="lg:block hidden rounded-4xl w-96  h-96 transform translate-x-24 translate-y-2 z-[-1]"
          alt=""
        />
        <img
          src="/media/hero.webp"
          className="lg:rounded-4xl  rounded-xl lg:w-3/5 w-full"
          alt=""
        />
        <img
          src="/media/p3.webp"
          className="lg:block hidden rounded-4xl w-96  h-96 transform -translate-x-24 translate-y-2 z-[-1]"
          alt=""
        />
        <img
          src="/media/p4.webp"
          className="lg:block hidden rounded-4xl w-96 transform -translate-x-36 translate-y-2 h-68 z-[-2]"
          alt=""
        />
      </div>
    </div>
  )
}

export default Hero
