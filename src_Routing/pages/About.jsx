import gallary_first from '../assets/gallary_1.png'
import gallary_second from '../assets/gallary_2.png'
import gallary_third from '../assets/gallary_3.png'

const About = () => {
  return (
    <>
      <div className="flex items-center justify-center gap-[1rem] mx-4 mt-[6rem]">
        <div className="rounded-xl shadow-2xl">
          <img className=" rounded-xl border-[#765457] p-2 max-h-[300px] min-w-[300px] object-cover" src={gallary_first} />
          <h3 className="text-3xl text-center text-[#765467] my-4 tracking-widest">Image Title here</h3>
        </div>
        <div className="rounded-xl shadow-2xl">
          <img className=" rounded-xl border-[#765457] p-2 max-h-[300px] min-w-[300px] object-cover" src={gallary_second} />
          <h3 className="text-3xl text-center text-[#765467] my-4 tracking-widest">Image Title here</h3>
        </div>
        <div className="rounded-xl shadow-2xl">
          <img className=" rounded-xl border-[#765457] p-2 max-h-[300px] min-w-[300px] object-cover" src={gallary_third} />
          <h3 className="text-3xl text-center text-[#765467] my-4 tracking-widest">Image Title here</h3>
        </div>
      </div>
    </>
  )
}

export default About
