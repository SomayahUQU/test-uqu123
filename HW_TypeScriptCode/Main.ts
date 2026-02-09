import { Card } from "./Card";
import { CardOrganizer } from "./CardOrganizer";
import { newRecentMistakesFirstSorter } from "./newRecentMistakesFirstSorter";
import * as readline from "readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const ask = (question: string): Promise<string> => {
    return new Promise(resolve => rl.question(question, resolve));
};

async function main() {

    const cards: Card[] = [];

    // Create flashcards about Operating Systems
    cards.push(new Card("OS stands for?", "operating system"));
    cards.push(new Card("RAM stands for?", "random access memory"));
    cards.push(new Card("ROM stands for?", "read only memory"));
    cards.push(new Card("Is the OS consider as SW or HW?", "SW"));
    cards.push(new Card("FIFO stands for?", "first in first out"));
    cards.push(new Card("A program in execution is called?", "process"));


    const sorter: CardOrganizer = new newRecentMistakesFirstSorter();

    console.log("=== OS Flashcard System ===\n");

    let keepPlaying = true;
    let roundNumber = 1;

    while (keepPlaying) {

        console.log("========================================");
        console.log(" ROUND " + roundNumber);
        console.log("========================================\n");

        let correct = 0;
        let wrong = 0;

        for (let i = 0; i < cards.length; i++) {
            const c = cards[i];

            console.log(`Q${i + 1}: ${c.getQuestion()}`);
            const ans = await ask("Your answer: ");

            if (ans.toLowerCase() === c.getAnswer().toLowerCase()) {
                console.log("Correct!\n");
                c.setWasIncorrect(false);
                correct++;
            } else {
                console.log("Wrong! Answer: " + c.getAnswer() + "\n");
                c.setWasIncorrect(true);
                wrong++;
            }
        }

        console.log("=== Results ===");
        console.log("Correct:", correct);
        console.log("Wrong:", wrong);

        const reordered = sorter.organize(cards);
        cards.length = 0;
        cards.push(...reordered);

        console.log("\n=== Cards Reordered (Stable Sort) ===");
        console.log("Incorrect answers first, then correct answers:\n");

        cards.forEach((c, index) => {
            const status = c.getWasIncorrect() ? "[INCORRECT]" : "[CORRECT]";
            console.log(`${index + 1}. ${status} ${c.getQuestion()}`);
        });

        const response = (await ask("\nDo you want another round? (yes/no): "))
            .trim()
            .toLowerCase();

        if (response === "yes" || response === "y") {
            roundNumber++;
            console.log();
        } else {
            keepPlaying = false;
            console.log("\nThank you for playing! Goodbye!");
        }
    }

    rl.close();
}

main();
