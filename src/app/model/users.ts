
export interface IUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  contact: string;
  gender: 'male' | 'female' | 'other';
  isActive: boolean;
  role: 'admin' | 'user' | 'manager';
}
