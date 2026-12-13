export interface AllGameStats {
  totalGames: number;
  wins: number;
  ties: number;
  aborted: number;
  averageGameLength: number;
}

export interface SoloGameStats {
  summary: SoloGameDifficultyStats;
  easy: SoloGameDifficultyStats;
  medium: SoloGameDifficultyStats;
  hard: SoloGameDifficultyStats;
}

export interface SoloGameDifficultyStats {
  totalSoloGames: number;
  humanWins: number;
  computerWins: number;
  ties: number;
  aborted: number;
  averageGameLength: number;
}

export interface SoloGameBucket {
  _id: "Easy" | "Medium" | "Hard";
  totalGames: number;
  humanWins: number;
  computerWins: number;
  ties: number;
  aborted: number;
  averageGameLength: number;
}

export interface TwoPlayerGameStats {
  totalTwoPlayerGames: number;
  playerOneWins: number;
  playerTwoWins: number;
  ties: number;
  aborted: number;
  averageGameLength: number;
}

export interface TotalStats {
  allGames: AllGameStats;
  soloGames: SoloGameStats;
  twoPlayerGames: TwoPlayerGameStats;
}

export interface RawAggregateResult {
  allGames: {
    totalGames: number;
    wins: number;
    ties: number;
    aborted: number;
    averageGameLength: number;
  } | null;

  soloGames: SoloGameBucket[];

  twoPlayerGames: {
    totalTwoPlayerGames: number;
    playerOneWins: number;
    playerTwoWins: number;
    ties: number;
    aborted: number;
    averageGameLength: number;
  } | null;
}