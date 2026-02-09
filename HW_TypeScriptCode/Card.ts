// Represents a flashcard with a question and answer
export class Card {
    private question: string;
    private answer: string;
    private wasIncorrect: boolean; // tracks if last answer was wrong

    // Constructor to create a new card
    constructor(q: string, a: string) {
        this.question = q;
        this.answer = a;
        this.wasIncorrect = false; // initially no mistakes
    }

    // Returns the question text
    getQuestion(): string {
        return this.question;
    }

    // Returns the correct answer
    getAnswer(): string {
        return this.answer;
    }

    // Checks if the card was answered incorrectly
    getWasIncorrect(): boolean {
        return this.wasIncorrect;
    }

    // Marks the card as correct or incorrect
    setWasIncorrect(value: boolean): void {
        this.wasIncorrect = value;
    }
}

