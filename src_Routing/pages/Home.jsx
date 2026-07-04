
import homeImage from '../assets/bg-white.jpg'
import Button from '../components/Button'

const Home = () => {
  return (
    <div>
      <img className="w-full relative z-[-1] max-h-[500px]" src={homeImage} alt="Home"/>
      <div className="text-center absolute z-1 top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]">
        <h1 className="text-4xl font-extrabold mb-5 text-[#6371d9]">AI Streamlines</h1>
        <p className="text-lg">Join the safefound future evaluations to demonstrate your trading skills. Join the safefound future evaluations to demonstrate your trading skills.</p>
        <Button btext="Get Funded" className="!bg-black hover:!bg-[#6371d9] text-white text-lg mt-5 p-3 !w-1/2"/>
      </div>
    </div>
  )
}

export default Home
