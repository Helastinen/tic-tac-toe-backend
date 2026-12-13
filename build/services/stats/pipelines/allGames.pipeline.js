"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.allGamesPipeline = void 0;
exports.allGamesPipeline = [
    {
        $group: {
            _id: null,
            totalGames: { $sum: 1 },
            wins: {
                $sum: {
                    $cond: [
                        {
                            $or: [
                                { $eq: ["$winnerName", "$playerOne"] },
                                { $eq: ["$winnerName", "$playerTwo"] },
                                { $eq: ["$computerWon", true] },
                            ]
                        },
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
            totalGames: 1,
            wins: 1,
            ties: 1,
            aborted: 1,
            averageGameLength: { $round: ["$averageGameLength", 2] }
        }
    }
];
