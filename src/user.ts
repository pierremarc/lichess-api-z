import { z } from "zod/v4";

export const TitleZ = z.union([
  z.literal("GM"),
  z.literal("WGM"),
  z.literal("IM"),
  z.literal("WIM"),
  z.literal("FM"),
  z.literal("WFM"),
  z.literal("NM"),
  z.literal("CM"),
  z.literal("WCM"),
  z.literal("WNM"),
  z.literal("LM"),
  z.literal("BOT"),
]);

export const LightUserZ = z.object({
  id: z.string(),
  name: z.string(),
  flair: z.string().optional(),
  title: TitleZ.optional(),
  patron: z.boolean().optional(),
});

export const PuzzleModePerfZ = z.object({
  runs: z.int(),
  score: z.int(),
});

export const PerfZ = z.object({
  games: z.int(),
  rating: z.int(),
  rd: z.int(),
  prog: z.int(),
  prov: z.boolean().optional(),
});

export const PerfsZ = z.object({
  chess960: PerfZ.optional(),
  atomic: PerfZ.optional(),
  racingKings: PerfZ.optional(),
  ultraBullet: PerfZ.optional(),
  blitz: PerfZ.optional(),
  kingOfTheHill: PerfZ.optional(),
  threeCheck: PerfZ.optional(),
  antichess: PerfZ.optional(),
  crazyhouse: PerfZ.optional(),
  bullet: PerfZ.optional(),
  correspondence: PerfZ.optional(),
  horde: PerfZ.optional(),
  puzzle: PerfZ.optional(),
  classical: PerfZ.optional(),
  rapid: PerfZ.optional(),
  storm: PuzzleModePerfZ.optional(),
  racer: PuzzleModePerfZ.optional(),
  streak: PuzzleModePerfZ.optional(),
});

export const ProfileZ = z.object({
  flag: z.string().optional(),
  location: z.string().optional(),
  bio: z.string().optional(),
  realName: z.string().optional(),
  fideRating: z.int().optional(),
  uscfRating: z.int().optional(),
  ecfRating: z.int().optional(),
  cfcRating: z.int().optional(),
  rcfRating: z.int().optional(),
  dsbRating: z.int().optional(),
  links: z.string().optional(),
});

export const PlayTimeZ = z.object({
  total: z.int(),
  tv: z.int(),
});

export const UserZ = z.object({
  id: z.string(),
  username: z.string(),
  url: z.string().optional(),
  perfs: PerfsZ.optional(),
  title: TitleZ.optional(),
  flair: z.string().optional(),
  createdAt: z.int().optional(),
  disabled: z.boolean().optional(),
  tosViolation: z.boolean().optional(),
  profile: ProfileZ.optional(),
  seenAt: z.int().optional(),
  playTime: PlayTimeZ.optional(),
  patron: z.boolean().optional(),
  verified: z.boolean().optional(),
});

export const RealTimeUserStatusZ = z.object({
  id: z.string(),
  name: z.string(),
  flair: z.string().optional(),
  title: TitleZ.optional(),
  online: z.boolean().optional(),
  playing: z.boolean().optional(),
  streaming: z.boolean().optional(),
  patron: z.boolean().optional(),
});

export const RealTimeUserStatusRequestZ = z.object({
  ids: z.string(),
  withSignal: z.boolean().optional(),
  withGameIds: z.boolean().optional(),
  withGameMetas: z.boolean().optional(),
});
