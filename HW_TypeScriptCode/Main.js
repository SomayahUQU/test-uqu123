"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var Card_1 = require("./Card");
var newRecentMistakesFirstSorter_1 = require("./newRecentMistakesFirstSorter");
var readline = require("readline");
var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
var ask = function (question) {
    return new Promise(function (resolve) { return rl.question(question, resolve); });
};
function main() {
    return __awaiter(this, void 0, void 0, function () {
        var cards, sorter, keepPlaying, roundNumber, correct, wrong, i, c, ans, reordered, response;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    cards = [];
                    // Create flashcards about Operating Systems
                    cards.push(new Card_1.Card("OS stands for?", "operating system"));
                    cards.push(new Card_1.Card("RAM stands for?", "random access memory"));
                    cards.push(new Card_1.Card("ROM stands for?", "read only memory"));
                    cards.push(new Card_1.Card("Is the OS consider as SW or HW?", "SW"));
                    cards.push(new Card_1.Card("FIFO stands for?", "first in first out"));
                    cards.push(new Card_1.Card("A program in execution is called?", "process"));
                    sorter = new newRecentMistakesFirstSorter_1.newRecentMistakesFirstSorter();
                    console.log("=== OS Flashcard System ===\n");
                    keepPlaying = true;
                    roundNumber = 1;
                    _a.label = 1;
                case 1:
                    if (!keepPlaying) return [3 /*break*/, 7];
                    console.log("========================================");
                    console.log(" ROUND " + roundNumber);
                    console.log("========================================\n");
                    correct = 0;
                    wrong = 0;
                    i = 0;
                    _a.label = 2;
                case 2:
                    if (!(i < cards.length)) return [3 /*break*/, 5];
                    c = cards[i];
                    console.log("Q".concat(i + 1, ": ").concat(c.getQuestion()));
                    return [4 /*yield*/, ask("Your answer: ")];
                case 3:
                    ans = _a.sent();
                    if (ans.toLowerCase() === c.getAnswer().toLowerCase()) {
                        console.log("Correct!\n");
                        c.setWasIncorrect(false);
                        correct++;
                    }
                    else {
                        console.log("Wrong! Answer: " + c.getAnswer() + "\n");
                        c.setWasIncorrect(true);
                        wrong++;
                    }
                    _a.label = 4;
                case 4:
                    i++;
                    return [3 /*break*/, 2];
                case 5:
                    console.log("=== Results ===");
                    console.log("Correct:", correct);
                    console.log("Wrong:", wrong);
                    reordered = sorter.organize(cards);
                    cards.length = 0;
                    cards.push.apply(cards, reordered);
                    console.log("\n=== Cards Reordered (Stable Sort) ===");
                    console.log("Incorrect answers first, then correct answers:\n");
                    cards.forEach(function (c, index) {
                        var status = c.getWasIncorrect() ? "[INCORRECT]" : "[CORRECT]";
                        console.log("".concat(index + 1, ". ").concat(status, " ").concat(c.getQuestion()));
                    });
                    return [4 /*yield*/, ask("\nDo you want another round? (yes/no): ")];
                case 6:
                    response = (_a.sent())
                        .trim()
                        .toLowerCase();
                    if (response === "yes" || response === "y") {
                        roundNumber++;
                        console.log();
                    }
                    else {
                        keepPlaying = false;
                        console.log("\nThank you for playing! Goodbye!");
                    }
                    return [3 /*break*/, 1];
                case 7:
                    rl.close();
                    return [2 /*return*/];
            }
        });
    });
}
main();
