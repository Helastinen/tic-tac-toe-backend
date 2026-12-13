import mongoose from "mongoose";
import { GameHistory } from "../types/gameHistory";
import { allowedChars } from "../constants";
import { Difficulty } from "../types/difficulty";

// GameHistory schema
const gameHistorySchema = new mongoose.Schema<GameHistory>({
  playerOne: { type: String, required: true, match: allowedChars, minLength: 3, maxLength: 20 },
  playerTwo: { type: String, required: true, match: allowedChars, minLength: 3, maxLength: 20 },
  winnerName: { type: String, required: false, match: allowedChars, minLength: 3, maxLength: 20 },
  winningMark: { type: String, required: false, enum: ["X", "O"] },
  // Game can not be won before turn 5
  gameLengthInMoves: { type: Number, required: false, min: 5, max: 9 },
  status: { 
    type: String,
    required: true,
    enum: [
    "aborted",
    "completed_with_winner",
    "completed_with_tie"
    ]
  },
  isSinglePlayerGame: { type: Boolean, required: true},
  computerWon: { type: Boolean, required: false},
  difficulty: { 
    type: String,
    required: false, 
    enum: [
      Difficulty.easy,
      Difficulty.medium,
      Difficulty.hard
    ]
  }
});

// remove redundant ids from response
gameHistorySchema.set("toJSON", {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString();
    delete returnedObject._id;
    delete returnedObject.__v;
  }
});

const GameHistoryModel = mongoose.model<GameHistory>(
  "GameHistory", 
  gameHistorySchema
);

export default GameHistoryModel;