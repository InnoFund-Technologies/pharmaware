import React from 'react';
import fakeAuthProvider from '../auth/auth';

interface User {
    username: string;
    password: string;
    designation: string;
}

interface AuthContextType {
    user: User | null;
    isError: boolean;
    signIn: (user: User, callback: VoidFunction) => void;
    signOut: (callback: VoidFunction) => void;
    resetErrors: VoidFunction;
}

const AuthContext = React.createContext<AuthContextType>({
    user: {
        username: '',
        password: '',
        designation: ''
    },
    isError: false,
    signOut: () => undefined,
    signIn: () => undefined,
    resetErrors: () => undefined
});

export const useAuth = () => {
    return React.useContext(AuthContext);
};

export default function AuthProvider({
                                         children,
                                     }: {
    children: React.ReactNode;
}) {
    const [user, setUser] = React.useState<User | null>(null);
    const [isError, setIsError] = React.useState<boolean>(false);

    const signIn = (newUser: User | null, callback: VoidFunction) => {
        return fakeAuthProvider.signIn(() => {
            setUser(newUser);
            callback();
        });
    };

    const signOut = (callback: VoidFunction) => {
        return fakeAuthProvider.signOut(() => {
            setUser(null);
            callback();
        });
    };

    const resetErrors = () => setIsError(false);

    const value = {user, signIn, signOut, isError, resetErrors};

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
