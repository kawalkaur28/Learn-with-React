import Button from "./Components/Button"
import Input from "./Components/Input"
import Cards from "./Components/Cards"
import Form from "./Components/Form"

let App = () => {
    return (
        <>
            <div className="flex justify-center gap-3 my-[1rem]">
                <Cards imgURL="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3IedaDfxouwq2ao7UJFeM2tBIZ_11aUvXYQ&s" />
                <Cards imgURL="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUPIfiGgUML8G3ZqsNLHfaCnZK3I5g4tJabQ&s" />
                <Cards imgURL="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1zwhySGCEBxRRFYIcQgvOLOpRGqrT3d7Qng&s" />
                <Cards imgURL="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpjRkfdV2CW7Sg2sT7e3zRmUyUUIOh5IW0bw&s" />
            </div>
            <Form/>
        </>
    )
}

export default App