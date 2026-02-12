import { z } from "zod/v4";
import {
  ArenaPositionZ,
  ArenaTournamentResponseZ,
  ArenaTournamentZ,
} from "./arena";
import {
  BoardEventZ,
  BoardMoveZ,
  ChallengeListZ,
  ChatLineEventZ,
  ClockZ,
  CorrespondenceDaysZ,
  GameCompatZ,
  GameEventInfoZ,
  GameEventOpponentZ,
  GameEventPlayerZ,
  GameFinishEventZ,
  GameFullEventZ,
  GameStartEventZ,
  GameStateEventZ,
  GameStatusNameZ,
  OpponentGoneEventZ,
  RequesChallengeCreateAIZ,
  RequesChallengeCreateCorrespondenceZ,
  RequesChallengeCreateZ,
  RequestChallengeCreateClockZ,
  RequestSeekClockZ,
  ResponseIdZ,
  RulesZ,
  SourceZ,
  StatusZ,
  StreamEventZ,
} from "./board";
import {
  ChallengeAIJsonZ,
  ChallengeCanceledEventZ,
  ChallengeDeclinedEventZ,
  ChallengeDeclinedJsonZ,
  ChallengeEventZ,
  ChallengeJsonZ,
  ChallengeStatusZ,
  ChallengeUserZ,
  CorrespondenceZ,
  DeclineReasonZ,
  RealTimeZ,
  TimeControlZ,
  UnlimitedZ,
} from "./challenge";
import { ColorZ, PerfNameZ, ResponseOkZ, SpeedZ, VariantKeyZ } from "./stem";
import {
  PerfZ,
  PerfsZ,
  PlayTimeZ,
  ProfileZ,
  RealTimeUserStatusRequestZ,
  RealTimeUserStatusZ,
  TitleZ,
  UserZ,
} from "./user";

export * from "./arena";
export * from "./board";
export * from "./challenge";
export * from "./stem";
export * from "./user";

export type Color = z.infer<typeof ColorZ>;
export type Source = z.infer<typeof SourceZ>;
export type Status = z.infer<typeof StatusZ>;
export type Speed = z.infer<typeof SpeedZ>;
export type GameEventOpponent = z.infer<typeof GameEventOpponentZ>;
export type GameCompat = z.infer<typeof GameCompatZ>;
export type VariantKey = z.infer<typeof VariantKeyZ>;
export type GameEventInfo = z.infer<typeof GameEventInfoZ>;
export type GameStartEvent = z.infer<typeof GameStartEventZ>;
export type GameFinishEvent = z.infer<typeof GameFinishEventZ>;
export type ChallengeStatus = z.infer<typeof ChallengeStatusZ>;
export type ChallengeUser = z.infer<typeof ChallengeUserZ>;
export type RealTime = z.infer<typeof RealTimeZ>;
export type Correspondence = z.infer<typeof CorrespondenceZ>;
export type Unlimited = z.infer<typeof UnlimitedZ>;
export type TimeControl = z.infer<typeof TimeControlZ>;
export type ChallengeJson = z.infer<typeof ChallengeJsonZ>;
export type ChallengeAIJson = z.infer<typeof ChallengeAIJsonZ>;
export type ChallengeEvent = z.infer<typeof ChallengeEventZ>;
export type ChallengeCanceledEvent = z.infer<typeof ChallengeCanceledEventZ>;
export type DeclineReason = z.infer<typeof DeclineReasonZ>;
export type ChallengeDeclinedJson = z.infer<typeof ChallengeDeclinedJsonZ>;
export type ChallengeDeclinedEvent = z.infer<typeof ChallengeDeclinedEventZ>;
export type StreamEvent = z.infer<typeof StreamEventZ>;

export type ChallengeList = z.infer<typeof ChallengeListZ>;
export type Rules = z.infer<typeof RulesZ>;
export type RequesChallengeCreateClock = z.infer<
  typeof RequestChallengeCreateClockZ
>;
export type CorrespondenceDays = z.infer<typeof CorrespondenceDaysZ>;
export type RequesChallengeCreateCorrespondence = z.infer<
  typeof RequesChallengeCreateCorrespondenceZ
>;
export type RequesChallengeCreate = z.infer<typeof RequesChallengeCreateZ>;
export type RequesChallengeCreateAI = z.infer<typeof RequesChallengeCreateAIZ>;
export type ResponseOk = z.infer<typeof ResponseOkZ>;
export type RequestSeekClock = z.infer<typeof RequestSeekClockZ>;
export type ResponseId = z.infer<typeof ResponseIdZ>;

export type Clock = z.infer<typeof ClockZ>;
export type PerfName = z.infer<typeof PerfNameZ>;
export type Title = z.infer<typeof TitleZ>;
export type GameEventPlayer = z.infer<typeof GameEventPlayerZ>;
export type GameStatusName = z.infer<typeof GameStatusNameZ>;
export type GameStateEvent = z.infer<typeof GameStateEventZ>;
export type GameFullEvent = z.infer<typeof GameFullEventZ>;
export type ChatLineEvent = z.infer<typeof ChatLineEventZ>;
export type OpponentGoneEvent = z.infer<typeof OpponentGoneEventZ>;
export type BoardEvent = z.infer<typeof BoardEventZ>;
export type BoardMove = z.infer<typeof BoardMoveZ>;
export type User = z.infer<typeof UserZ>;
export type Perf = z.infer<typeof PerfZ>;
export type Perfs = z.infer<typeof PerfsZ>;
export type Profile = z.infer<typeof ProfileZ>;
export type PlayTime = z.infer<typeof PlayTimeZ>;
export type RealTimeUserStatus = z.infer<typeof RealTimeUserStatusZ>;
export type RealTimeUserStatusRequest = z.infer<
  typeof RealTimeUserStatusRequestZ
>;

export type ArenaTournament = z.infer<typeof ArenaTournamentZ>;
export type ArenaPosition = z.infer<typeof ArenaPositionZ>;
export type ArenaTournamentResponse = z.infer<typeof ArenaTournamentResponseZ>;
