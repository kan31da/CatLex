import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase/config";
import { logoutUser } from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        return onAuthStateChanged(auth, (firebaseUser) => {
            setUser(
                firebaseUser
                    ? {
                        uid: firebaseUser.uid,
                        email: firebaseUser.email ?? "",
                    }
                    : null
            );
            setLoading(false);
        });
    }, []);

    const signOut = async () => {
        await logoutUser();
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                signOut,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }
    return context;
}
