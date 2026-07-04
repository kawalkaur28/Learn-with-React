

const Form = ({label, itype, className,...rest}) => {
    return (
        <div>
            <div className="flex flex-col gap-2">
                <label>{label}</label>
                <input type={itype} className={`border rounded-md p-1 border-[#cecece] ${className}`} {...rest}/>
            </div>
        </div>
    )
}

export default Form
