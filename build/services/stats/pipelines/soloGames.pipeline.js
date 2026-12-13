"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.soloGamesPipeline = void 0;
// Aggregates stats for solo games only. human player always plays as playerOne
exports.soloGamesPipeline = [
    { $match: { isSinglePlayerGame: true } },
    {
        $group: {
            _id: "$difficulty",
            totalGames: { $sum: 1 },
            humanWins: {
                $sum: {
                    $cond: [
                        { $eq: ["$winnerName", "$playerOne"] },
                        1,
                        0
                    ]
                }
            },
            computerWins: {
                $sum: {
                    $cond: [
                        { $eq: ["$computerWon", true] },
                        1,
                        0
                    ]
                }
            },
            ties: {
                $sum: {
                    $cond: [
                        { $eq: ["$status", "completed_with_tie"] },
                        1,
                        0
                    ]
                }
            },
            aborted: {
                $sum: {
                    $cond: [
                        { $eq: ["$status", "aborted"] },
                        1,
                        0
                    ]
                }
            },
            averageGameLength: { $avg: "$gameLengthInMoves" }
        }
    },
    {
        $project: {
            _id: 1,
            totalGames: 1,
            humanWins: 1,
            computerWins: 1,
            ties: 1,
            aborted: 1,
            averageGameLength: { $round: ["$averageGameLength", 2] }
        }
    }
];
