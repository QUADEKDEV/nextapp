"use client"
const Button = ({text}: { text: string }) => {
  return (
    <div>
      <div>
            <button  className="text-2xl mb-5 py-3 px-8 rounded-4xl border-gray-500 mt-3 bg-lime-300 hover:bg-lime-500 text-black">
              {text}
            </button>
        </div>
    </div>
  )
}

export default Button
