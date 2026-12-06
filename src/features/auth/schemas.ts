import { z } from 'zod';

export const emailSchema = z.string().trim().min(1, 'Informe seu e-mail.').email('E-mail inválido.');
export const passwordSchema = z
  .string()
  .min(8, 'Use ao menos 8 caracteres.')
  .regex(/[A-Za-z]/, 'Inclua ao menos uma letra.')
  .regex(/[0-9]/, 'Inclua ao menos um número.');

export const loginSchema = z.object({ email: emailSchema, password: z.string().min(1, 'Informe sua senha.') });
export const signupSchema = z
  .object({
    fullName: z.string().trim().min(2, 'Informe seu nome.').max(120, 'Nome muito longo.'),
    email: emailSchema,
    password: passwordSchema,
    confirm: z.string(),
  })
  .refine((v) => v.password === v.confirm, { path: ['confirm'], message: 'As senhas não coincidem.' });
export const forgotSchema = z.object({ email: emailSchema });
export const resetSchema = z
  .object({ password: passwordSchema, confirm: z.string() })
  .refine((v) => v.password === v.confirm, { path: ['confirm'], message: 'As senhas não coincidem.' });

export type LoginForm = z.infer<typeof loginSchema>;
export type SignupForm = z.infer<typeof signupSchema>;
