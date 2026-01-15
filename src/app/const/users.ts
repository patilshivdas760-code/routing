import { IUser } from '../model/users';

export const usersdata: IUser[] = [
  {
    id: 1,
    firstName: 'Shivdas',
    lastName: 'Patil',
    email: 'shivdas@gmail.com',
    contact: '9561218472',
    gender: 'male',
    isActive: true,
    role: 'admin',
  },
  {
    id: 2,
    firstName: 'Pooja',
    lastName: 'Sharma',
    email: 'pooja@gmail.com',
    contact: '9876543210',
    gender: 'female',
    isActive: true,
    role: 'manager',
  },
  {
    id: 3,
    firstName: 'Amit',
    lastName: 'Kulkarni',
    email: 'amit@gmail.com',
    contact: '9123456789',
    gender: 'male',
    isActive: false,
    role: 'user',
  },
  {
    id: 4,
    firstName: 'Neha',
    lastName: 'Deshmukh',
    email: 'neha@gmail.com',
    contact: '9988776655',
    gender: 'female',
    isActive: true,
    role: 'user',
  },
];
