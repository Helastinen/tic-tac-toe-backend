"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.defaultTotalStats = exports.aggregateTotalStats = void 0;
const gameHistory_1 = __importDefault(require("../../models/gameHistory"));
const soloGames_mapper_1 = require("./mapper/soloGames.mapper");
const allGames_pipeline_1 = require("./pipelines/allGames.pipeline");
const soloGames_pipeline_1 = require("./pipelines/soloGames.pipeline");
const twoPlayerGames_pipeline_1 = require("./pipelines/twoPlayerGames.pipeline");
const aggregateTotalStats = async () => {
    const result = await gameHistory_1.default.aggregate([
        {
            $facet: {
                allGames: allGames_pipeline_1.allGamesPipeline,
                soloGames: soloGames_pipeline_1.soloGamesPipeline,
                twoPlayerGames: twoPlayerGames_pipeline_1.twoPlayerPipeline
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
    const stats = result[0];
    const soloGames = (0, soloGames_mapper_1.buildSoloGameStatsFromBuckets)(stats);
    // safe return, if stats do not exist
    return {
        allGames: stats.allGames ?? exports.defaultTotalStats.allGames,
        soloGames: soloGames ?? exports.defaultTotalStats.soloGames,
        twoPlayerGames: stats.twoPlayerGames ?? exports.defaultTotalStats.twoPlayerGames,
    };
};
exports.aggregateTotalStats = aggregateTotalStats;
exports.defaultTotalStats = {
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
