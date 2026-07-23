import { FastifyInstance } from "fastify";
import bcrypt from "bcrypt";
import { prisma } from "../../lib/prisma";
import { userSchema } from "../../schemas/userSchema";

export function createUser(app: FastifyInstance) {
  app.post("/createuser", async (req, res) => {
    const result = userSchema.safeParse(req.body);

    if (!result.success) {
      // Retorna os erros de validação formatados para o cliente
      return res.status(400).send({
        message: "Dados de validação incorretos",
        errors: result.error.format(),
      });
    }

    const { name, email, password } = result.data;

    const hashedPassword = await bcrypt.hash(password, 10);

    try {
      const verificaUser = await prisma.user.findUnique({
        where: { email },
      });

      if (verificaUser) {
        return res.status(400).send({
          message: "E-mail já cadastrado",
        });
      }

      const newUser = await prisma.user.create({
        data: {
          name,
          email,
          password: hashedPassword,
        },
      });

      return res.status(201).send({
        message: "Usuário criado com sucesso",
        user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
        },
      });
    } catch (error) {
      req.log.error(error);
      return res.status(500).send({
        message: "Erro ao criar usuário",
      });
    }
  });
}
