import { z } from "zod";

export const registerSchema = z.object({
    fullName: z
        .string()
        .trim()
        .min(2, "Informe o seu nome completo!"),
    telephone: z
        .string()
        .trim()
        .transform((value) => value.replace(/\D/g, ""))
        .refine((digits) => digits.length >= 10 && digits.length <= 13, {
            message: "Informe um número de celular/WhatsApp válido",
        }),
    password: z
        .string()
        .min(8, "A senha deve ter no mínimo 8 caracteres")
        .regex(/(?=(?:.*\d){6,})/, "A senha deve conter pelo menos 6 números")
        .regex(/[a-z]/, "A senha deve conter pelo menos uma letra minúscula")
        .regex(/[A-Z]/, "A senha deve conter pelo menos uma letra maiúscula"),
    alert: z.boolean()
});

export type RegisterFormData = z.infer<typeof registerSchema>;