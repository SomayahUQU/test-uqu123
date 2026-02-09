"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Card = void 0;
// Represents a flashcard with a question and answer
var Card = /** @class */ (function () {
    // Constructor to create a new card
    function Card(q, a) {
        this.question = q;
        this.answer = a;
        this.wasIncorrect = false; // initially no mistakes
    }
    // Returns the question text
    Card.prototype.getQuestion = function () {
        return this.question;
    };
    // Returns the correct answer
    Card.prototype.getAnswer = function () {
        return this.answer;
    };
    // Checks if the card was answered incorrectly
    Card.prototype.getWasIncorrect = function () {
        return this.wasIncorrect;
    };
    // Marks the card as correct or incorrect
    Card.prototype.setWasIncorrect = function (value) {
        this.wasIncorrect = value;
    };
    return Card;
}());
exports.Card = Card;
