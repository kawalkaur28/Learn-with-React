import Input from "./Input"
import Button from "./Button"

let Form = () => {
    return (
        <div className="w-full flex justify-center">
            <form className="flex flex-col border rounded-md p-5 w-[300px]">
                <label>UserName:</label>
                <Input itype="text" /> 
                 <label>Password:</label>
                <Input itype="password" />
                <Button className="mt-[10px] w-full" btype="submit"/>
            </form>
        </div>

    )
}

export default Form