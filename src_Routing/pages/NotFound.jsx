import notFoundImg from "../assets/notFound.jpg"


const NotFound = () => {
  return (
    <div className="flex items-center justify-center mt-[6rem]">
        <img src={notFoundImg} className="w-[400px]"/>
    </div>
  )
}

export default NotFound