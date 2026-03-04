import React, { createContext, useState, useContext } from 'react';

type UserContextType = {
    email: string;
    name: string;
    login: (email: string) => void;
    logout: () => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');

    const login = (userEmail: string) => {
        setEmail(userEmail);
        // capitalize first letter of the email's prefix
        const prefix = userEmail.split('@')[0];
        const capitalizedName = prefix.charAt(0).toUpperCase() + prefix.slice(1);
        setName(capitalizedName);
    };

    const logout = () => {
        setEmail('');
        setName('');
    };

    return (
        <UserContext.Provider value={{ email, name, login, logout }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};
