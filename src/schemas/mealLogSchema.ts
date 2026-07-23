import { z } from "zod";

export const mealLogSchema = z.object({
  name: z.string(),
  quantity: z.number(),
  unit: z.string(), //                           // Unidade (ex: "g", "ml")
  calories: z.number(),
  protein: z.number().optional(),
  carbs: z.number().optional(),
  fat: z.number().optional(),
});
