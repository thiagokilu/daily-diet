import { FastifyInstance } from "fastify";
import { z } from "zod";
import bcrypt from "bcrypt";
import { prisma } from "../../lib/prisma";

export function loginUser(app: FastifyInstance) {
  app.post("/login", async (req, res) => {
    const loginSchema = z.object({
      email: z.string().email("E-mail inválido"),
      password: z.string().min(6, "A senha precisa ter no mínimo 6 caracteres"),
    });

    const result = loginSchema.safeParse(req.body);

    if (!result.success) {
      // Retorna os erros de validação formatados para o cliente
      return res.status(400).send({
        message: "Dados de validação incorretos",
        errors: result.error.format(),
      });
    }

    const { email, password } = result.data;

    try {
      const user = await prisma.user.findUnique({
        where: { email },
      });

      if (!user) {
        return res.status(404).send({
          message: "Usuário não encontrado",
        });
      }

      const isPasswordCorrect = await bcrypt.compare(password, user.password);

      if (!isPasswordCorrect) {
        return res.status(401).send({
          message: "Senha incorreta",
        });
      }

      const token = await app.jwt.sign(
        { userId: user.id },
        { expiresIn: "1h" },
      );

      return res.status(200).send({
        message: "Login realizado com sucesso",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
        token,
      });
    } catch (error) {
      req.log.error(error);
      return res.status(500).send({
        message: "Erro ao realizar login",
      });
    }
  });
}
