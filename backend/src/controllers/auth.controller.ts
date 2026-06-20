import { Request, Response } from 'express';
export const login = async (req: Request, res: Response) => {
  // Stub for login logic
  res.json({ token: 'stub-jwt-token' });
};
export const signup = async (req: Request, res: Response) => {
  // Stub for signup logic
  res.status(201).json({ message: 'User created' });
};
