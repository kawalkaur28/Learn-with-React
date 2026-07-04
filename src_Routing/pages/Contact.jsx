import contact_us from '../assets/contact_us.jpg'
import Form from '../components/Form'
import Button from '../components/Button'

const Contact = () => {
  return (
    <div className="mt-[6rem] mx-4 flex items-start justify-evenly gap-[24px]">
      <div className=" border border-[#cecece] rounded-xl p-5 shadow-xl w-5/12">
        <h3 className="text-3xl text-medium mb-2">Contact Us</h3>
        <Form label="Name" itype="text" />
        <Form label="Email" itype="email" />
        <Form label="Message" itype="text" className="h-[100px]" />
        <Button btype="button" btext="Submit" className="mt-4"/>
      </div>
      <div className="shadow-xl w-6/12">
        <img className="h-[400px] w-[800px] rounded-md" src={contact_us} />
      </div>
    </div>
  )
}

export default Contact
