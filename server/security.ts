import {
  randomBytes,
  scryptSync,
  timingSafeEqual,
  createHash,
} from 'node:crypto';
import type { Request, Response, NextFunction } from 'express';
import type { UserRow, OrderRow, UploadRow } from './models.js';
import { db } from './db.js';

export const token = () => randomBytes(24).toString('hex');
export const hash = (value: string) =>
  createHash('sha256').update(value).digest('hex');
export const passwordHash = (password: string) => {
  const salt = randomBytes(16).toString('hex');
  return `${salt}:${scryptSync(password, salt, 64).toString('hex')}`;
};
export const matches = (password: string, saved: string) => {
  const [salt, value] = saved.split(':');
  return timingSafeEqual(
    scryptSync(password, salt, 64),
    Buffer.from(value, 'hex'),
  );
};
export const dummyPassword = passwordHash(token());
export const publicUser = (user?: UserRow) =>
  user
    ? {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone,
      }
    : null;
export const fail = (res: Response, error: string, status = 400) =>
  res.status(status).json({ error });
export const clean = (value: unknown) =>
  typeof value === 'string' ? value.trim() : '';
export const emailOf = (value: string) => clean(value).toLowerCase();
export const validEmail = (value: string) =>
  value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
export const validPassword = (value: string) =>
  typeof value === 'string' && value.length >= 10 && value.length <= 128;
export function newSession(
  req: Request,
  res: Response,
  userId: string | null = null,
) {
  const id = token();
  const expires = Date.now() + 30 * 86400_000;
  db.prepare('INSERT INTO sessions VALUES (?, ?, ?)').run(id, userId, expires);
  if (req.session && (!req.session.userId || req.session.userId === userId)) {
    db.prepare(
      'UPDATE uploads SET sessionId = ?, userId = COALESCE(userId, ?) WHERE sessionId = ?',
    ).run(id, userId, req.session.id);
    db.prepare(
      'UPDATE orders SET sessionId = ?, userId = COALESCE(userId, ?) WHERE sessionId = ?',
    ).run(id, userId, req.session.id);
  }
  if (req.session)
    db.prepare('DELETE FROM sessions WHERE id = ?').run(req.session.id);
  req.session = { id, userId, expires };
  res.cookie('freshpress_session', id, {
    httpOnly: true,
    sameSite: 'strict',
    secure: req.secure,
    maxAge: 30 * 86400_000,
    path: '/',
  });
}
export function sessionMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const cookie = req.headers.cookie
    ?.split(';')
    .map((s) => s.trim())
    .find((s) => s.startsWith('freshpress_session='))
    ?.split('=')[1];
  const session = cookie
    ? db
        .prepare<[string, number], Request['session']>(
          'SELECT * FROM sessions WHERE id = ? AND expires > ?',
        )
        .get(cookie, Date.now())
    : null;
  if (session) req.session = session;
  else newSession(req, res);
  req.user = req.session.userId
    ? db
        .prepare<[string], UserRow>('SELECT * FROM users WHERE id = ?')
        .get(req.session.userId)
    : undefined;
  next();
}
export const requireUser = (req: Request, res: Response, next: NextFunction) =>
  req.user ? next() : fail(res, 'Увійдіть у свій акаунт.', 401);

export const owns = (req: Request, row: OrderRow | UploadRow | undefined) =>
  row &&
  (row.sessionId === req.session.id ||
    (req.user && row.userId === req.user.id));
