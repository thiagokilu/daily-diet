import { prisma } from "../lib/prisma";
import { FastifyReply, FastifyRequest } from "fastify";

export async function authGuard(req: FastifyRequest, reply: FastifyReply) {
  try {
    await req.jwtVerify();

    const { userId } = req.user;

    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
    });

    if (!user) {
      return reply.status(401).send({
        message: "Não autorizado",
      });
    }
  } catch {
    return reply.status(401).send({
      message: "Não autorizado",
    });
  }
}
