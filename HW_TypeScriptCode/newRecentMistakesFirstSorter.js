"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.newRecentMistakesFirstSorter = void 0;
var newRecentMistakesFirstSorter = /** @class */ (function () {
    function newRecentMistakesFirstSorter() {
    }
    // Orders cards based on the last round results, keeping relative order stable
    newRecentMistakesFirstSorter.prototype.organize = function (cards) {
        var wrongOnes = [];
        var rightOnes = [];
        for (var i = 0; i < cards.length; i++) {
            if (cards[i].getWasIncorrect()) {
                wrongOnes.push(cards[i]);
            }
            else {
                rightOnes.push(cards[i]);
            }
        }
        return __spreadArray(__spreadArray([], wrongOnes, true), rightOnes, true);
    };
    return newRecentMistakesFirstSorter;
}());
exports.newRecentMistakesFirstSorter = newRecentMistakesFirstSorter;
