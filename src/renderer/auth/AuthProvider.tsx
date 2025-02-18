import api from "@renderer/lib/api";
import { IUser } from "@src/types";
import * as React from "react";

interface AuthContextType {
  user: IUser | null;
  isError: boolean;
  signIn: (
    credentials: { username: string; password: string },
    callback: VoidFunction
  ) => void;
  signOut: (callback: VoidFunction) => void;
  resetErrors: VoidFunction;
}

const AuthContext = React.createContext<AuthContextType>({
  user: null,
  isError: false,
  signOut: () => undefined,
  signIn: () => undefined,
  resetErrors: () => undefined,
});

export const useAuth = () => {
  return React.useContext(AuthContext);
};

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = React.useState<IUser | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [isError, setIsError] = React.useState<boolean>(false);

  const signIn = React.useCallback(
    async (
      credentials: {
        username: string;
        password: string;
      },
      callback: VoidFunction
    ) => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await api.post("action", "/login", credentials);

        // // Store the token securely
        // localStorage.setItem('token', response.token);
        // setUser(response.user);
        // callback()
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const signOut = (callback: VoidFunction) => {
    return callback();
  };

  const resetErrors = () => setIsError(false);

  const value = { user, signIn, signOut, isError, resetErrors };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
