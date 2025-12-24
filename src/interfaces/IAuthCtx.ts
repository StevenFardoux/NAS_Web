import { IUser } from "./IUser";

export interface IAuthCtx {
    user: IUser | null;
    isAuthenticated: boolean;
    login: (username: string, password: string) => Promise<IUser>;
    logout: () => Promise<void>;
    register: (username: string, password: string) => Promise<void>;
};