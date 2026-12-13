import { Difficulty } from "./difficulty";

export interface GameHistory {
  playerOne: string;
  playerTwo: string;
  winnerName?: string;
  winningMark?: string;
  gameLengthInMoves?: number;
  status: string;
  isSinglePlayerGame: boolean;
  computerWon?: boolean;
  difficulty?: Difficulty;
  // Mongoose-added fields
  _id: ObjectId;
  __v?: number;
  // Added in toJSON transform
  id?: string;
}