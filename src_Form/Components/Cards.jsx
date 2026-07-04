import Button from "./Button"

let Cards = ({imgURL}) => {
    return (
        <div className="border rounded-md p-2 w-[300px]">
            <img className="h-[150px] w-full rounded-lg" src={imgURL} alt="Card Image"/>
            <h4 className="font-bold my-[5px]">Image here</h4>
           <Button/>
        </div>
    )
}

export default Cards