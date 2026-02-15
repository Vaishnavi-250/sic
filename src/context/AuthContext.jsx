import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for saved user in localStorage (Mock Persistence)
        const savedUser = localStorage.getItem('sic_user');
        if (savedUser) {
            setCurrentUser(JSON.parse(savedUser));
        }
        setLoading(false);
    }, []);

    const signup = async (email, password, name) => {
        // Mock Signup
        const user = { email, displayName: name, uid: Date.now().toString() };
        setCurrentUser(user);
        localStorage.setItem('sic_user', JSON.stringify(user));
        return user;
    };

    const login = async (email, password) => {
        // Mock Login
        // In a real app, verify password here
        const user = { email, displayName: email.split('@')[0], uid: Date.now().toString() };
        setCurrentUser(user);
        localStorage.setItem('sic_user', JSON.stringify(user));
        return user;
    };

    const logout = () => {
        setCurrentUser(null);
        localStorage.removeItem('sic_user');
    };

    const value = {
        currentUser,
        signup,
        login,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
