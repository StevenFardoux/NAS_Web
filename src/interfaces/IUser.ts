export interface IUser {
    userId: number;
    username: string;
    password: string;
    isAdmin: boolean;
    createdAt?: Date;
    updatedAt?: Date;
} 