
import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

import type { AuthUser } from "../types/auth.types";

// #storage - Keys used in localStorage. Everything here is client-only: there is no backend.
const USERS_KEY = "fithub.users";
const SESSION_KEY = "fithub.user";

// #storage - Map of every username that has ever logged in, to its password
type StoredUsers = Record<string, string>;

// #helper - Read the stored users map, tolerating missing/invalid JSON
const readUsers = (): StoredUsers => {

    try {

        const raw = localStorage.getItem(USERS_KEY);
        return raw ? (JSON.parse(raw) as StoredUsers) : {};

    } catch {

        return {};

    }

};

// #helper - Read the currently logged-in user, tolerating missing/invalid JSON
const readSession = (): AuthUser | null => {

    try {

        const raw = localStorage.getItem(SESSION_KEY);
        return raw ? (JSON.parse(raw) as AuthUser) : null;

    } catch {

        return null;

    }

};

// #context - Auth state and actions, available anywhere via useAuth()
interface AuthContextValue {
    user: AuthUser | null;
    login: (username: string, password: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// #props - Children wrapped by the provider
interface AuthProviderProps {
    children: ReactNode;
}

// #component - Provides auth state, backed by localStorage, to the whole app
export const AuthProvider = ({ children }: AuthProviderProps) => {

    // #state - Logged-in user, rehydrated from localStorage on first render
    const [user, setUser] = useState<AuthUser | null>(() => readSession());


    // #action - Log in with a username/password. Unknown usernames are
    // created on the spot (this doubles as sign up); known usernames must
    // match their stored password.
    const login = async (username: string, password: string) => {

        const trimmedUsername = username.trim();

        if (!trimmedUsername || !password) {
            throw new Error("Enter a username and password.");
        }

        const users = readUsers();
        const existingPassword = users[trimmedUsername];

        if (existingPassword === undefined) {

            users[trimmedUsername] = password;
            localStorage.setItem(USERS_KEY, JSON.stringify(users));

        } else if (existingPassword !== password) {

            throw new Error("Invalid username or password.");

        }

        const loggedInUser: AuthUser = { username: trimmedUsername };

        localStorage.setItem(SESSION_KEY, JSON.stringify(loggedInUser));
        setUser(loggedInUser);

    };


    // #action - Clear the current session
    const logout = () => {

        localStorage.removeItem(SESSION_KEY);
        setUser(null);

    };


    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );

};

// #hook - Typed access to auth state, throws outside AuthProvider
export const useAuth = (): AuthContextValue => {

    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }

    return context;

};
