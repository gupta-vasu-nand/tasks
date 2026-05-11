export interface UserTheme {
    primary: string;
    secondary: string;
    gradient: string;
    darkMode: boolean;
    fontSize?: 'small' | 'medium' | 'large';
}

export interface User {
    uid: string;
    name: string;
    email: string;
    photoURL: string;
    createdAt: Date;
    theme: UserTheme;
}