import { z } from "zod";

export const userSchema = z.object({
  name: z.string().min(2, "Nome é obrigatório"),
  email: z.email("E-mail inválido"),
  password: z.string().min(6, "A senha precisa ter no mínimo 6 caracteres"),
});
