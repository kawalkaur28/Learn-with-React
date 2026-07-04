import { useParams } from "react-router-dom"

const User = () => {
   let {userid} = useParams()
  return (
    <div className="flex items-center justify-center gap-[1rem] mx-4 mt-[6rem]">

        <h1 className='text-3xl bg-gray-800 p-3 w-full text-center text-white'>This is User: 
           <span className="text-3xl text-red-600 font-bold">{userid}</span></h1>
    </div>
  )
}

export default User