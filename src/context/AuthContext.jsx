import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const [token, setToken] = useState(() => {
        return localStorage.getItem("token");
    });

    const login = (authData) => {
        localStorage.setItem("token", authData.token);
        localStorage.setItem(
            "user",
            JSON.stringify({
                id: authData.userId,
                name: authData.name,
                email: authData.email,
                role: authData.role,
            })
        );

        setToken(authData.token);

        setUser({
            id: authData.userId,
            name: authData.name,
            email: authData.email,
            role: authData.role,
        });
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                login,
                logout,
                isAuthenticated: !!token,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};