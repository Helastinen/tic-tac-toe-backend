import express, { Request, Response, NextFunction } from "express";
import { HydratedDocument } from "mongoose";

import GameHistoryModel from "../models/gameHistory";
import { aggregateTotalStats } from "../services/stats/totalStats";
import { validate } from "../utils/middleware";
import { createGameHistorySchema } from "../validation/statsSchema";
import { gameHistoryLimiter } from "../utils/rateLimiter";
import { defaultTotalStats } from "../services/stats/totalStats";
import { GameHistory } from "../types/gameHistory";

const gameStatsRouter = express.Router();

gameStatsRouter.get("/", (request: Request, response: Response) => {
  response.send("<h1>Hello world</h1>");
});

gameStatsRouter.get("/gamehistory", (request: Request, response: Response, next: NextFunction) => {
  GameHistoryModel
    .find({})
    .then(gameHistory => response.json(gameHistory))
    .catch((error: Error) => next(error));
});

gameStatsRouter.get("/totalstats", (request: Request, response: Response, next: NextFunction) => {
  const result = aggregateTotalStats();

  result
    .then(totalStats => response.json(totalStats || defaultTotalStats))
    .catch((error: Error) => next(error));
});

gameStatsRouter.post(
  "/gamehistory",
  gameHistoryLimiter,
  validate(createGameHistorySchema),
  (request: Request<{}, {}, GameHistory>, response: Response, next: NextFunction) => {
    const newGameHistory = new GameHistoryModel(request.body);

    newGameHistory
      .save()
      .then((savedGameHistory: HydratedDocument<GameHistory>) => {
        response.json(savedGameHistory);
      })
      .catch((error: Error) => next(error));
  }
);

export default gameStatsRouter;