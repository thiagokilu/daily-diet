import { FastifyInstance } from "fastify";
import { mealLog } from "./mealLog";

export async function mealLogRoutes(app: FastifyInstance) {
  app.register(mealLog);
}
