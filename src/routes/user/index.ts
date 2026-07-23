import { FastifyInstance } from "fastify";
import { createUser } from "./createUser";
import { getUser } from "./getUser";
import { deleteUser } from "./deleteUser";
import { loginUser } from "./loginUser";

export async function userRoutes(app: FastifyInstance) {
  app.register(createUser);
  app.register(getUser);
  app.register(deleteUser);
  app.register(loginUser);
}
