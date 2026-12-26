import { z } from "zod";

export const loginSchema = z.object({
  telephone: z
    .string()
    .trim()
    .min(1, "Informe seu número de celular ou WhatsApp.")
    .transform((val) => val.replace(/\D/g, ""))
    .refine((digits) => digits.length >= 10 && digits.length <= 11, {
      message: "Informe um telefone válido com DDD.",
    }),
  password: z
    .string()
    .min(1, "Informe sua senha de acesso."),
});

export type LoginFormInput = z.input<typeof loginSchema>;
export type LoginFormOutput = z.output<typeof loginSchema>; 