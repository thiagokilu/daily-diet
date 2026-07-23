import { FastifyInstance } from "fastify";
import { z } from "zod";
import { prisma } from "../../lib/prisma";
import { authGuard } from "../../middlewares/check-authguard";
import { mealLogSchema } from "../../schemas/mealLogSchema";

export function mealLog(app: FastifyInstance) {
  app.post("/createmeal/", { preHandler: authGuard }, async (req, res) => {
    const { userId } = req.user;

    const result = mealLogSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).send({
        message: "Dados de validação incorretos",
        errors: result.error.format(),
      });
    }

    const { name, quantity, unit, calories, protein, carbs, fat } = result.data;

    try {
      // CORREÇÃO: 'mealLog' com a primeira letra minúscula e dentro do try/catch
      const newMealLog = await prisma.mealLog.create({
        data: {
          userId,
          name,
          quantity,
          unit,
          calories,
          protein,
          carbs,
          fat,
        },
      });

      return res.status(201).send({
        message: "Refeição criada com sucesso",
        data: newMealLog,
      });
    } catch (error) {
      req.log.error(error);
      return res.status(500).send({
        message: "Erro ao criar refeição",
      });
    }
  });

  app.get("/getmeal/", { preHandler: authGuard }, async (req, res) => {
    const { userId } = req.user;

    const id = userId;

    try {
      const mealLog = await prisma.mealLog.findMany({
        where: { userId },
      });

      if (!mealLog) {
        return res.status(404).send({
          message: "Refeições não encontradas",
        });
      }

      return res.status(200).send({
        message: "Refeições encontradas com sucesso",
        data: mealLog,
      });
    } catch (error) {
      req.log.error(error);
      return res.status(500).send({
        message: "Erro ao buscar refeições",
      });
    }
  });

  app.patch(
    "/updatemeal/:mealId",
    { preHandler: authGuard },
    async (req, res) => {
      const { userId } = req.user;
      const { mealId } = req.params as { mealId: string };

      const id = userId;

      const result = mealLogSchema.safeParse(req.body);

      if (!result.success) {
        return res.status(400).send({
          message: "Dados de validação incorretos",
          errors: result.error.format(),
        });
      }

      const { name, quantity, unit, calories, protein, carbs, fat } =
        result.data;

      try {
        const mealLog = await prisma.mealLog.update({
          where: { userId, id: mealId },
          data: {
            name,
            quantity,
            unit,
            calories,
            protein,
            carbs,
            fat,
          },
        });

        if (!mealLog) {
          return res.status(404).send({
            message: "Refeição não encontrada",
          });
        }

        return res.status(200).send({
          message: "Refeição atualizada com sucesso",
          data: mealLog,
        });
      } catch (error) {
        req.log.error(error);
        console.log(error);
        return res.status(500).send({
          message: "Erro ao atualizar refeição",
        });
      }
    },
  );

  app.delete(
    "/deletemeal/:mealId",
    { preHandler: authGuard },
    async (req, res) => {
      const { userId } = req.user;
      const { mealId } = req.params as { mealId: string };

      const id = userId;

      try {
        const mealLog = await prisma.mealLog.delete({
          where: { userId, id: mealId },
        });

        if (!mealLog) {
          return res.status(404).send({
            message: "Refeição não encontrada",
          });
        }

        return res.status(200).send({
          message: "Refeição apagada com sucesso",
          data: mealLog,
        });
      } catch (error) {
        req.log.error(error);
        return res.status(500).send({
          message: "Erro ao apagar refeição",
        });
      }
    },
  );
}
