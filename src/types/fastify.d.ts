import "@fastify/jwt";

declare module "@fastify/jwt" {
  interface FastifyJWT {
    payload: {
      userId: string;
    };
    user: {
      userId: string;
    };
  }
}

declare module "fastify" {
  interface FastifyInstance {
    jwt: import("@fastify/jwt").JWT;
  }

  interface FastifyRequest {
    jwtVerify(): Promise<void>;
    user: {
      userId: string;
    };
  }
}
