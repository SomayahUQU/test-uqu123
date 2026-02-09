import { Card } from "./Card";
import { CardOrganizer } from "./CardOrganizer";

export class newRecentMistakesFirstSorter implements CardOrganizer {

    // Orders cards based on the last round results, keeping relative order stable
    organize(cards: Card[]): Card[] {
        const wrongOnes: Card[] = [];
        const rightOnes: Card[] = [];

        for (let i = 0; i < cards.length; i++) {
            if (cards[i].getWasIncorrect()) {
                wrongOnes.push(cards[i]);
            } else {
                rightOnes.push(cards[i]);
            }
        }

        return [...wrongOnes, ...rightOnes];
    }
}

