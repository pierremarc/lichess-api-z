import { z } from "zod/v4";
import { ColorZ, PerfNameZ, SpeedZ, VariantKeyZ, VariantZ } from "./stem";
import {
  ChallengeCanceledEventZ,
  ChallengeDeclinedEventZ,
  ChallengeEventZ,
  ChallengeJsonZ,
} from "./challenge";
import { TitleZ } from "./user";

export const StatusZ = z.union([
  z.object({ id: z.literal(10), name: z.literal("created") }),
  z.object({ id: z.literal(20), name: z.literal("started") }),
  z.object({ id: z.literal(25), name: z.literal("aborted") }),
  z.object({ id: z.literal(30), name: z.literal("mate") }),
  z.object({ id: z.literal(31), name: z.literal("resign") }),
  z.object({ id: z.literal(32), name: z.literal("stalemate") }),
  z.object({ id: z.literal(33), name: z.literal("timeout") }),
  z.object({ id: z.literal(34), name: z.literal("draw") }),
  z.object({ id: z.literal(35), name: z.literal("outoftime") }),
  z.object({ id: z.literal(36), name: z.literal("cheat") }),
  z.object({ id: z.literal(37), name: z.literal("noStart") }),
  z.object({ id: z.literal(38), name: z.literal("unknownFinish") }),
  z.object({ id: z.literal(60), name: z.literal("variantEnd") }),
]);

export const SourceZ = z.union([
  z.literal("lobby"),
  z.literal("friend"),
  z.literal("ai"),
  z.literal("api"),
  z.literal("tournament"),
  z.literal("position"),
  z.literal("import"),
  z.literal("importlive"),
  z.literal("simul"),
  z.literal("relay"),
  z.literal("pool"),
  z.literal("swiss"),
  z.literal("arena"), // not documented
]);

export const GameEventOpponentZ = z.object({
  id: z.string(),
  username: z.string(),
  rating: z.number(),
  ratingDiff: z.number().optional(),
});

export const GameEventOpponentAIZ = z.object({
  id: z.string().nullable(),
  username: z.string(),
  rating: z.number().optional(),
  ai: z.number(),
});

export const GameCompatZ = z.object({
  bot: z.boolean(),
  board: z.boolean(),
});

export const GameEventInfoZ = z.object({
  id: z.string(),
  fullId: z.string(),
  gameId: z.string(),
  fen: z.string(),
  color: ColorZ,
  lastMove: z.string(),
  source: SourceZ,
  status: StatusZ,
  variant: VariantZ,
  speed: SpeedZ,
  perf: z.string(),
  rated: z.boolean(),
  hasMoved: z.boolean(),
  opponent: z.union([GameEventOpponentZ, GameEventOpponentAIZ]),
  isMyTurn: z.boolean(),
  secondsLeft: z.number().optional(),
  compat: GameCompatZ,
  winner: ColorZ.optional(),
  ratingDiff: z.number().optional(),
  tournamentId: z.string().optional(),
});

export const GameStartEventZ = z.object({
  type: z.literal("gameStart"),
  game: GameEventInfoZ,
});

export const GameFinishEventZ = z.object({
  type: z.literal("gameFinish"),
  game: GameEventInfoZ,
});

export const GameStatusNameZ = z.union([
  z.literal("created"),
  z.literal("started"),
  z.literal("aborted"),
  z.literal("mate"),
  z.literal("resign"),
  z.literal("stalemate"),
  z.literal("timeout"),
  z.literal("draw"),
  z.literal("outoftime"),
  z.literal("cheat"),
  z.literal("noStart"),
  z.literal("unknownFinish"),
  z.literal("variantEnd"),
]);

export const StreamEventZ = z.union([
  GameStartEventZ,
  GameFinishEventZ,
  ChallengeEventZ,
  ChallengeCanceledEventZ,
  ChallengeDeclinedEventZ,
]);

export const ChallengeListZ = z.object({
  in: ChallengeJsonZ.array(),
  out: ChallengeJsonZ.array(),
});

export const RulesZ = z.union([
  z.literal("noAbort"),
  z.literal("noRematch"),
  z.literal("noGiveTime"),
  z.literal("noClaimWin"),
  z.literal("noEarlyDraw"),
]);

export const RequestChallengeCreateClockZ = z.object({
  rated: z.boolean(),
  "clock.limit": z.int(),
  "clock.increment": z.int(),
  color: z.union([ColorZ, z.literal("random")]),
  variant: VariantKeyZ,
  fen: z.string().optional(),
  keepAliveStream: z.boolean(),
  rules: RulesZ.optional(),
});

export const RequestSeekClockZ = z.object({
  time: z.int(),
  increment: z.int(),
  rated: z.boolean().optional(),
  color: z.union([ColorZ, z.literal("random")]),
  variant: VariantKeyZ,
  ratingRange: z.string().optional(),
});

export const ResponseIdZ = z.object({ id: z.string() });

export const CorrespondenceDaysZ = z.union([
  z.literal(1),
  z.literal(2),
  z.literal(3),
  z.literal(4),
  z.literal(5),
  z.literal(7),
  z.literal(10),
  z.literal(14),
]);

export const RequesChallengeCreateCorrespondenceZ = z.object({
  rated: z.boolean(),
  days: CorrespondenceDaysZ,
  color: z.union([ColorZ, z.literal("random")]),
  variant: VariantKeyZ,
  fen: z.string().optional(),
  keepAliveStream: z.boolean(),
  rules: RulesZ.optional(),
});

export const RequesChallengeCreateZ = z.union([
  RequestChallengeCreateClockZ,
  RequesChallengeCreateCorrespondenceZ,
]);

export const RequesChallengeCreateAIZ = z.object({
  "clock.limit": z.int(),
  "clock.increment": z.int(),
  color: z.union([ColorZ, z.literal("random")]),
  variant: VariantKeyZ,
  fen: z.string().optional(),
  level: z.union([
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
    z.literal(8),
  ]),
});

export const ClockZ = z.object({
  initial: z.int(),
  increment: z.int(),
});

export const GameEventPlayerNormalZ = z.object({
  id: z.string(),
  name: z.string(),
  title: TitleZ.nullable(),
  rating: z.int().nullable(),
  provisional: z.boolean().optional(),
});

export const GameEventPlayerAIZ = z.object({
  aiLevel: z.int(),
});

export const GameEventPlayerZ = z.union([
  GameEventPlayerNormalZ,
  GameEventPlayerAIZ,
]);

export const GameStateEventZ = z.object({
  type: z.literal("gameState"),
  moves: z.string(),
  wtime: z.int(),
  btime: z.int(),
  winc: z.int(),
  binc: z.int(),
  status: GameStatusNameZ,
  winner: ColorZ.optional(),
  wdraw: z.boolean().optional(),
  bdraw: z.boolean().optional(),
  wtakeback: z.boolean().optional(),
  btakeback: z.boolean().optional(),
});

export const GameFullEventZ = z.object({
  type: z.literal("gameFull"),
  id: z.string(),
  variant: VariantZ,
  clock: ClockZ.optional(),
  speed: SpeedZ,
  perf: PerfNameZ,
  rated: z.boolean(),
  createdAt: z.int(),
  white: GameEventPlayerZ,
  black: GameEventPlayerZ,
  initialFen: z.string(),
  state: GameStateEventZ,
  tournamentId: z.string().optional(),
});

export const ChatLineEventZ = z.object({
  type: z.literal("chatLine"),
  room: z.union([z.literal("player"), z.literal("spectator")]),
  username: z.string(),
  text: z.string(),
});

export const OpponentGoneEventZ = z.object({
  type: z.literal("opponentGone"),
  gone: z.boolean(),
  claimWinInSeconds: z.int().optional(),
});

export const BoardEventZ = z.union([
  GameStateEventZ,
  GameFullEventZ,
  ChatLineEventZ,
  OpponentGoneEventZ,
]);

export const BoardMoveZ = z.object({
  gameId: z.string(),
  move: z.string(),
  offeringDraw: z.boolean().optional(),
});
