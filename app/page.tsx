import Image from "next/image";
//xs,sm,md,base,xl,2xl,3xl, ... 6xl
//0.5,1,1.5,2 ... 12,16,20,24,28,32,36,40 ...96
export default function Home() {
  return (

    <div>
      <div>
        <div className="size-96 border"></div>
        <div className="w-screen size-2.5 border"></div>
        <div className="max-w-60 size-2.5 border"></div>

      </div>

      
      <p className="text-xl font-bold text-red-900 leading-10 text-justify tracking-widest underline italic line-clamp-2">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Modi dolor eum ipsam cumque pariatur, odit illo et nihil, facere sapiente delectus. Tempore laboriosam enim, quas asperiores excepturi assumenda laborum omnis!</p>
      <div className="size-70 p-4 border mb-2 ">
        <p className="text-blue-500">5-days mini-course</p>
        <h1 className="text-xl mb-3">Build UIs that don't suck.</h1>
          Short, tactical video lessons form the creator of Tailwind css, delivered directly to you inbox everyday for a week.
         <button className="border rounded-3xl  mt-3 w-fit bg-blue-300 p-3"> Get the free course →</button>
        
      </div>
      <div className="text-[20rem] hover:scale-50 animate-bounce">ABOUT</div>
      <div className="text-[20rem] hover:translate-x-20 transition animate-ping">ABOUT</div>
      
      <div className="border-[2rem] size-96 m-20 rounded-[5rem] group">
      <div className="group-hover:translate-x-20 size-12 border group-hover:scale-50">sdsfghjk</div>
      </div>
      <div className="[line-height:5rem] ">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis magni dolore nemo doloremque accusamus laborum rerum. Ex laudantium iste ipsum, consequatur aut laborum asperiores molestiae non dicta dolores eveniet autem.</div>
      <h3 className="[box-shadow:5px_10px_#ccc] m-20 bg-amber-100 text-3xl hover:skew-x-2"></h3>
      </div>
      
  );
}
