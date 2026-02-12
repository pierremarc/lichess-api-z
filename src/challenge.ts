import { z } from "zod/v4";
import { ColorZ, PerfTypeZ, VariantZ } from "./stem";
import { SpeedZ } from "./stem";
import { GameStatusNameZ, SourceZ, GameCompatZ } from "./board";

export const ChallengeStatusZ = z.union([
  z.literal("created"),
  z.literal("offline"),
  z.literal("canceled"),
  z.literal("declined"),
  z.literal("accepted"),
]);

export const ChallengeUserZ = z.object({
  id: z.string(),
  name: z.string(),
  rating: z.number(),
  title: z.string().nullable().optional(),
  flair: z.string().optional(),
  patron: z.boolean().optional(),
  provisional: z.boolean().optional(),
  online: z.boolean().optional(),
  lag: z.number().optional(),
});

export const RealTimeZ = z.object({
  type: z.literal("clock"),
  limit: z.number(),
  increment: z.number(),
  show: z.string(),
});

export const CorrespondenceZ = z.object({
  type: z.literal("correspondence"),
  daysPerTurn: z.number(),
});

export const UnlimitedZ = z.object({
  type: z.literal("unlimited"),
});

export const TimeControlZ = z.union([RealTimeZ, CorrespondenceZ, UnlimitedZ]);

export const ChallengeJsonZ = z.object({
  id: z.string(),
  url: z.url(),
  status: ChallengeStatusZ,
  challenger: ChallengeUserZ,
  destUser: ChallengeUserZ.nullable(),
  variant: VariantZ,
  rated: z.boolean(),
  speed: SpeedZ,
  timeControl: TimeControlZ,
  color: z.union([ColorZ, z.literal("random")]),
  finalColor: ColorZ,
  perf: z.object({ icon: z.string(), name: z.string() }),
  direction: z.union([z.literal("in"), z.literal("out")]).optional(),
  initialFen: z.string().optional(),
  rematchOf: z.string().optional(), // not documented
});

export const ChallengeAIJsonZ = z.object({
  id: z.string(),
  fullId: z.string(),
  status: z.object({ id: z.int(), name: GameStatusNameZ }),
  variant: VariantZ,
  rated: z.boolean(),
  speed: SpeedZ,
  perf: PerfTypeZ,
  direction: z.union([z.literal("in"), z.literal("out")]).optional(),
  fen: z.string().optional(),
  turns: z.int().optional(),
  source: SourceZ.optional(),
  createdAt: z.number().optional(),
  player: ColorZ.optional(),
});

export const ChallengeEventZ = z.object({
  type: z.literal("challenge"),
  challenge: ChallengeJsonZ,
  compat: GameCompatZ.optional(),
});

export const ChallengeCanceledEventZ = z.object({
  type: z.literal("challengeCanceled"),
  challenge: ChallengeJsonZ,
  compat: GameCompatZ.optional(),
});

export const DeclineReasonZ = z.union([
  z.literal("generic"),
  z.literal("later"),
  z.literal("tooFast"),
  z.literal("tooSlow"),
  z.literal("timeControl"),
  z.literal("rated"),
  z.literal("casual"),
  z.literal("standard"),
  z.literal("variant"),
  z.literal("noBot"),
  z.literal("onlyBot"),
]);

export const ChallengeDeclinedJsonZ = ChallengeJsonZ.extend({
  declineReason: z.string(),
  declineReasonKey: DeclineReasonZ,
});

export const ChallengeDeclinedEventZ = z.object({
  type: z.literal("challengeDeclined"),
  challenge: ChallengeDeclinedJsonZ,
  compat: GameCompatZ.optional(),
});
