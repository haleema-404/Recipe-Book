// Creating the model requred here

interface UserRegisterModel{
    username: string,
    email: string,
    password: string,
    confirmPassword: string,
}

interface UserLoginModel{
    email: string,
    password: string
}

interface JWT_Token{
    username: string,
    email: string,
    exp: number,
}

// FOR AUTH CONTEXT/ AUTH PROTECTION
interface User{
    name: string;
    email: string;
}

interface AuthContextType{
    activeUser: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (token: string) => void;
    logout: () => void;
}

export {type UserRegisterModel, type UserLoginModel, type JWT_Token, type User, type AuthContextType}