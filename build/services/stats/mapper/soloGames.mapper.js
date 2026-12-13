"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildSoloGameStatsFromBuckets = void 0;
const buildSoloGameStatsFromBuckets = (stats) => {
    const emptyStats = {
        totalSoloGames: 0,
        humanWins: 0,
        computerWins: 0,
        ties: 0,
        aborted: 0,
        averageGameLength: 0,
    };
    const easy = stats.soloGames.find(g => g._id === "Easy");
    const medium = stats.soloGames.find(g => g._id === "Medium");
    const hard = stats.soloGames.find(g => g._id === "Hard");
    const calculateAverageGameLength = () => {
        const totalSoloGames = (easy?.totalGames ?? 0) +
            (medium?.totalGames ?? 0) +
            (hard?.totalGames ?? 0);
        const averageGameLength = totalSoloGames === 0
            ? 0
            : (((easy?.averageGameLength ?? 0) * (easy?.totalGames ?? 0)) +
                ((medium?.averageGameLength ?? 0) * (medium?.totalGames ?? 0)) +
                ((hard?.averageGameLength ?? 0) * (hard?.totalGames ?? 0))) / totalSoloGames;
        return averageGameLength;
    };
    return {
        summary: {
            totalSoloGames: (easy?.totalGames ?? 0) +
                (medium?.totalGames ?? 0) +
                (hard?.totalGames ?? 0),
            humanWins: (easy?.humanWins ?? 0) +
                (medium?.humanWins ?? 0) +
                (hard?.humanWins ?? 0),
            computerWins: (easy?.computerWins ?? 0) +
                (medium?.computerWins ?? 0) +
                (hard?.computerWins ?? 0),
            ties: (easy?.ties ?? 0) +
                (medium?.ties ?? 0) +
                (hard?.ties ?? 0),
            aborted: (easy?.aborted ?? 0) +
                (medium?.aborted ?? 0) +
                (hard?.aborted ?? 0),
            averageGameLength: calculateAverageGameLength()
        },
        easy: easy
            ? {
                totalSoloGames: easy.totalGames,
                humanWins: easy.humanWins,
                computerWins: easy.computerWins,
                ties: easy.ties,
                aborted: easy.aborted,
                averageGameLength: easy.averageGameLength,
            }
            : emptyStats,
        medium: medium
            ? {
                totalSoloGames: medium.totalGames,
                humanWins: medium.humanWins,
                computerWins: medium.computerWins,
                ties: medium.ties,
                aborted: medium.aborted,
                averageGameLength: medium.averageGameLength,
            }
            : emptyStats,
        hard: hard
            ? {
                totalSoloGames: hard.totalGames,
                humanWins: hard.humanWins,
                computerWins: hard.computerWins,
                ties: hard.ties,
                aborted: hard.aborted,
                averageGameLength: hard.averageGameLength,
            }
            : emptyStats,
    };
};
exports.buildSoloGameStatsFromBuckets = buildSoloGameStatsFromBuckets;
