"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.twoPlayerPipeline = void 0;
exports.twoPlayerPipeline = [
    { $match: { isSinglePlayerGame: false } },
    {
        $group: {
            _id: null,
            totalTwoPlayerGames: { $sum: 1 },
            playerOneWins: {
                $sum: {
                    $cond: [
                        { $eq: ["$winnerName", "$playerOne"] },
                        1,
                        0
                    ]
                }
            },
            playerTwoWins: {
                $sum: {
                    $cond: [
                        { $eq: ["$winnerName", "$playerTwo"] },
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
            _id: 0,
            totalTwoPlayerGames: 1,
            playerOneWins: 1,
            playerTwoWins: 1,
            ties: 1,
            aborted: 1,
            averageGameLength: { $round: ["$averageGameLength", 2] }
        }
    }
];
