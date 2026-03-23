import { createContext, useState } from "react";
import { logout as logoutApi } from "./services/auth.api";

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => { 

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    const handleLogout = async () => {
        try {
            await logoutApi()
            setUser(null)
            window.location.href = "/login"
        } catch (err) {
            console.error("Logout failed:", err)
            window.location.href = "/login"
        }
    }

    return (
        <AuthContext.Provider value={{ user, setUser, loading, setLoading, handleLogout }}>
            {children}
        </AuthContext.Provider>
    )
}
