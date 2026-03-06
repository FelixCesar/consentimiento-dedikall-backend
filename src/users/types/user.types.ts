import { User } from '../schemas/user.schema';
import { Types } from 'mongoose';

export type UserWithoutPassword = Omit<User, 'password'> & {
  _id: Types.ObjectId;
  id?: string;
};