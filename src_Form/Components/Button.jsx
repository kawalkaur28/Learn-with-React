let Button = ({btype="button", className}) => {
    return (
        <button type={btype} className ={`border p-[2px] w-[100px] bg-[#b2b2b2] tracking-wider hover:bg-[#2e2e2e] hover:text-white cursor-pointer ${className}`}>Visit</button>
    )
}

export default Button