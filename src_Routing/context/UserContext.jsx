import { createContext, useContext, useState, useEffect } from 'react'

let AuthContext = createContext()

export let AuthContextProvider = ({children}) => {
    let [user, setUser] = useState(() => {
        return JSON.parse(localStorage.getItem("users")) || []
    })
    let [currentUser, setCurrentUser] = useState(() => {
        return JSON.parse(localStorage.getItem("currentUser")) || null
    })
    let registerUser = (data) => {
        setUser(prev => [...prev, data])
    }
    let loginUser = (data) => {
        let foundUser = user.find((uz) => uz.email === data.email && uz.password === data.password)

        if (foundUser) {
            localStorage.setItem('currentUser', JSON.stringify(foundUser))
            setCurrentUser(foundUser)
            return true
        }
        return false
    }
    let logoutUser = () => {
        localStorage.removeItem('currentUser')
        setCurrentUser(null)
    }
    useEffect(() => {
        localStorage.setItem("users", JSON.stringify(user))
    }, [user])
    return (
        <AuthContext.Provider value={{user, registerUser, loginUser, currentUser, logoutUser}}>
            {children}
        </AuthContext.Provider >
    )
}

export function useAuthContext() {
    return useContext(AuthContext)
}