import { FastifyInstance } from "fastify";
import { prisma } from "../../lib/prisma";
import { authGuard } from "../../middlewares/check-authguard";

export function getUser(app: FastifyInstance) {
  app.get("/getuser/", { preHandler: authGuard }, async (req, res) => {
    const { userId } = req.user;

    const id = userId;

    try {
      const user = await prisma.user.findUnique({
        where: { id },
      });

      if (!user) {
        return res.status(404).send({
          message: "Usuário não encontrado",
        });
      }

      return res.status(200).send({
        message: "Usuário encontrado com sucesso",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      });
    } catch (error) {
      req.log.error(error);
      return res.status(500).send({
        message: "Erro ao buscar usuário",
      });
    }
  });
}
