import { fastify } from "fastify";
import { env } from "./env/env";
import fastifyJwt from "@fastify/jwt";
import { userRoutes } from "./routes/user";
import { mealLogRoutes } from "./routes/mealLog";

export const app = fastify();

app.register(fastifyJwt, {
  secret: env.JWT_SECRET,
});

app.register(userRoutes, { prefix: "/user" });
app.register(mealLogRoutes, { prefix: "/mealLog" });
