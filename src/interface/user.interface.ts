export enum UserRole {
  ADMIN = 'admin',
  USER = 'user'
}

export interface IUser {
  id?:string;
  name?: string;
  email?: string;
  password_hash?: string;
  role?: UserRole;
  invited_by?:string
  createdAt?: Date;
  updatedAt?: Date;
}