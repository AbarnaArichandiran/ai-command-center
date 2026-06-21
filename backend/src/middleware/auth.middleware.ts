import { Request, Response, NextFunction } from 'express';
export const authenticate = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  // Stub token validation
  (req as any).user = { id: 'stub-id', role: 'USER' };
  next();
};
