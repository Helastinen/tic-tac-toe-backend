import GameHistoryModel from "../../models/gameHistory";

import { RawAggregateResult, SoloGameBucket, SoloGameStats, TotalStats } from "../../types/totalStats";
import { buildSoloGameStatsFromBuckets } from "./mapper/soloGames.mapper";

import { allGamesPipeline } from "./pipelines/allGames.pipeline";
import { soloGamesPipeline } from "./pipelines/soloGames.pipeline";
import { twoPlayerPipeline } from "./pipelines/twoPlayerGames.pipeline";

export const aggregateTotalStats = async (): Promise<TotalStats> => {
  const result = await GameHistoryModel.aggregate([
    { 
      $facet: {
        allGames: allGamesPipeline,
        soloGames: soloGamesPipeline,
        twoPlayerGames: twoPlayerPipeline
      }
    },
    {
      // flatten the array that $facet returns
      $project: {
        allGames: { $arrayElemAt: ["$allGames", 0] },
        soloGames: "$soloGames",
        twoPlayerGames: { $arrayElemAt: ["$twoPlayerGames", 0] },
      }
    }
  ]);
  console.log("aggregateTotalStats result", result);

  const stats: RawAggregateResult = result[0];
  const soloGames: SoloGameStats = buildSoloGameStatsFromBuckets(stats);

  // safe return, if stats do not exist
  return {
    allGames: stats.allGames ?? defaultTotalStats.allGames,
    soloGames: soloGames ?? defaultTotalStats.soloGames,
    twoPlayerGames: stats.twoPlayerGames ?? defaultTotalStats.twoPlayerGames,
  }
};

export const defaultTotalStats = {
  allGames: {
    totalGames: 0,
    wins: 0,
    ties: 0,
    aborted: 0,
    averageGameLength: 0,
  },
  soloGames: {
    easy: {
      totalGames: 0,
      humanWins: 0,
      computerWins: 0,
      ties: 0,
      aborted: 0,
      averageGameLength: 0,
    },
    medium: {
      totalGames: 0,
      humanWins: 0,
      computerWins: 0,
      ties: 0,
      aborted: 0,
      averageGameLength: 0,
    },
    hard: {
      totalGames: 0,
      humanWins: 0,
      computerWins: 0,
      ties: 0,
      aborted: 0,
      averageGameLength: 0,
    },
  },
  twoPlayerGames: {
    totalTwoPlayerGames: 0,
    playerOneWins: 0,
    playerTwoWins: 0,
    ties: 0,
    aborted: 0,
    averageGameLength: 0,
  },
};