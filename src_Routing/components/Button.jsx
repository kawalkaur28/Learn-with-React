

const Button = ({btype, btext, className}) => {
  return (
    <div>
      <button type={btype} className={`bg-blue-300 rounded-md font-medium w-full p-1 cursor-pointer ${className}`}>{btext}</button>
    </div>
  )
}

export default Button
