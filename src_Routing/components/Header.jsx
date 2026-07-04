
import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logoImage from '../assets/logo.png'
import { useAuthContext } from '../context/UserContext'

const Header = () => {
    let [scroll, setScroll] = useState(false)
    let { currentUser, logoutUser } = useAuthContext()
    let navigate = useNavigate()

    useEffect(() => {
        let handleScroll = () => {
            setScroll(window.scrollY > 50)
        }
        window.addEventListener("scroll", handleScroll)

    }, [])

    let handleLogout = () => {
        logoutUser()
        navigate('/login')
    }

    return (
        <div className={`fixed z-2 top-0 w-full ${scroll ? "bg-white shadow-md" : "bg-transparent"}`}>
            <header className="flex items-center justify-between mx-4  py-1">
                <img className="w-[80px]" src={logoImage} />
                <nav className="w-[60%] flex justify-between">
                    <div className="flex items-center gap-2">
                        <Link className="navLink" to="/">Home</Link>
                        <Link className="navLink" to="/about">About</Link>
                        <Link className="navLink" to="/contact">Contact</Link>
                    </div>
                    <div className="flex items-center gap-2">
                        {currentUser ? (
                            <>
                                <span className="text-sm font-medium">Welcome, <span className='text-red-600 cursor-pointer' onClick={()=>navigate("/user/:userid")}>{currentUser.username}</span></span>
                                <button onClick={handleLogout} className="userLink">Logout</button>
                            </>
                        ) : (
                            <>
                                <Link className="userLink" to="/login">Login</Link>
                                <Link className="userLink" to="/register">Register</Link>
                            </>
                        )}
                    </div>
                </nav>

            </header>

        </div>
    )
}

export default Header
