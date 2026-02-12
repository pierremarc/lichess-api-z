import { z } from "zod/v4";
import { PerfTypeZ, VariantZ } from "./stem";
import { LightUserZ } from "./user";

export const ArenaClockZ = z.object({
  limit: z.int(),
  increment: z.int(),
});

export const ArenaStatusZ = z.union([
  z.literal(10), // created
  z.literal(20), // started
  z.literal(30), // finished
]);

export const ArenaPerfZ = z.object({
  key: PerfTypeZ,
  name: z.string(),
  position: z.int(),
  icon: z.string().optional(),
});

export const ArenaRatingObjZ = z.object({
  perf: PerfTypeZ.optional(),
  rating: z.int(),
});

export const ThematicZ = z.object({
  eco: z.string().optional(),
  name: z.string(),
  fen: z.string(),
  url: z.string().optional(),
});
export const CustomPositionZ = z.object({
  name: z.string(),
  fen: z.string(),
});

export const ArenaPositionZ = z.union([ThematicZ, CustomPositionZ]);

export const ArenaTournamentZ = z.object({
  id: z.string(),
  createdBy: z.string(),
  system: z.literal("arena"),
  minutes: z.int(),
  clock: ArenaClockZ,
  rated: z.boolean(),
  fullName: z.string(),
  nbPlayers: z.int(),
  variant: VariantZ,
  startsAt: z.int(),
  finishesAt: z.int(),
  status: ArenaStatusZ,
  perf: ArenaPerfZ,
  // optionals
  secondsToStart: z.int().optional(),
  hasMaxRating: z.boolean().optional(),
  maxRating: ArenaRatingObjZ.optional(),
  minRating: ArenaRatingObjZ.optional(),
  minRatedGames: z.object({ nb: z.int() }).optional(),
  botsAllowed: z.boolean().optional(),
  minAccountAgeInDays: z.int().optional(),
  onlyTitled: z.boolean().optional(),
  teamMember: z.string().optional(),
  private: z.boolean().optional(),
  position: ArenaPositionZ.optional(),
  schedule: z
    .object({
      freq: z.string().optional(),
      speed: z.string().optional(),
    })
    .optional(),
  teamBattle: z
    .object({
      teams: z.string().array().optional(),
      nbLeaders: z.int().optional(),
    })
    .optional(),
  winner: LightUserZ.optional(),
});

export const ArenaTournamentResponseZ = z.object({
  created: ArenaTournamentZ.array(),
  started: ArenaTournamentZ.array(),
  finished: ArenaTournamentZ.array(),
});
