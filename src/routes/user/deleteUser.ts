import { FastifyInstance } from "fastify";
import { prisma } from "../../lib/prisma";
import { authGuard } from "../../middlewares/check-authguard";

export function deleteUser(app: FastifyInstance) {
  app.delete("/deleteuser/", { preHandler: authGuard }, async (req, res) => {
    const { userId } = req.user as { userId: string };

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
      await prisma.user.delete({
        where: { id },
      });

      return res.status(200).send({
        message: "Usuário deletado com sucesso",
      });
    } catch (error) {
      req.log.error(error);
      return res.status(500).send({
        message: "Erro ao deletar usuário",
      });
    }
  });
}
