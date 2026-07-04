import Form from "../components/Form"
import Button from "../components/Button"
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import toast, {Toaster} from 'react-hot-toast'
import {useAuthContext} from '../context/UserContext'

const Register = () => {
    let navigate = useNavigate()
    let { register, handleSubmit, formState: { errors } } = useForm()
    let {registerUser} = useAuthContext()

    let submitForm = (data) => {
        registerUser(data)
        toast.success("Registration successful")
    }

    let errForm = () => {
        toast.error("Registration failed")
    }

    return (
        <div className="flex items-center justify-center mt-[6rem]">
            <Toaster/>
            <form onSubmit={handleSubmit(submitForm,errForm)} className="shadow-2xl p-5 w-[400px]  rounded-xl">
                <h1 className="text-2xl font-bold mb-3">Sign-Up<span className="text-sm ml-2 font-normal">(Don't have an account)</span></h1>
                <Form label="UserName" itype="text" {...register("username", {
                    required: "Username is required",
                    pattern: {
                        value: /^[a-zA-Z0-9_-]{5,9}$/,
                        message: "Enter atleast 5 to 9 characters with no special characters"
                    }
                })} />
                {errors.username && <p className="text-red-500">{errors.username.message}</p>}
                <Form label="Email" itype="email" {...register("email", {
                    required: "Email is required",
                    pattern: {
                        value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                        message: "Enter a valid email address"
                    }
                })} />
                {errors.email && <p className="text-red-500">{errors.email.message}</p>}
                <Form label="Password" itype="password" {...register("password", {
                    required: "Password is required",
                    pattern: {
                        value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                        message: "Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character"
                    }
                })} />
                {errors.password && <p className="text-red-500">{errors.password.message}</p>}
                <Button btext="Register here" btype="submit" className="mt-4" />
                <p className="text-center mt-4 font-medium">Already have an account?
                    <span className="ml-2 text-blue-600 cursor-pointer" onClick={() => navigate("/login")}>Login here</span>
                </p>
            </form>
        </div>
    )
}

export default Register
