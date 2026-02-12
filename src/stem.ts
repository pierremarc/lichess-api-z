import { z } from "zod/v4";

export const ColorZ = z.union([z.literal("white"), z.literal("black")]);

export const ResponseOkZ = z.object({
  ok: z.boolean(),
});

export const PerfNameZ = z.object({ name: z.string() });

export const VariantKeyZ = z.union([
  z.literal("standard"),
  z.literal("chess960"),
  z.literal("crazyhouse"),
  z.literal("antichess"),
  z.literal("atomic"),
  z.literal("horde"),
  z.literal("kingOfTheHill"),
  z.literal("racingKings"),
  z.literal("threeCheck"),
  z.literal("fromPosition"),
]);

export const VariantZ = z.object({
  key: VariantKeyZ,
  name: z.string(),
  short: z.string().optional(),
});
export const PerfTypeZ = z.union([
  z.literal("ultraBullet"),
  z.literal("bullet"),
  z.literal("blitz"),
  z.literal("rapid"),
  z.literal("classical"),
  z.literal("correspondence"),
  z.literal("chess960"),
  z.literal("crazyhouse"),
  z.literal("antichess"),
  z.literal("atomic"),
  z.literal("horde"),
  z.literal("kingOfTheHill"),
  z.literal("racingKings"),
  z.literal("threeCheck"),
]);
export const SpeedZ = z.union([
  z.literal("ultraBullet"),
  z.literal("bullet"),
  z.literal("blitz"),
  z.literal("rapid"),
  z.literal("classical"),
  z.literal("correspondence"),
]);
