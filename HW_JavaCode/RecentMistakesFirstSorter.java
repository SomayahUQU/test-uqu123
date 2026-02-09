import java.util.List;
import java.util.ArrayList;

// Organizes cards by putting incorrect ones first
public class RecentMistakesFirstSorter implements CardOrganizer {

// Orders cards based on the last round results and keeping relative order stable
    public List<Card> organize(List<Card> cards) {
        List<Card> wrongOnes = new ArrayList<>(); // holds incorrect cards
        List<Card> rightOnes = new ArrayList<>(); // holds correct cards

        // Separate cards into two groups
        for (int i = 0; i < cards.size(); i++) {
            if (cards.get(i).getWasIncorrect() == true) {
                wrongOnes.add(cards.get(i));
            } else {
                rightOnes.add(cards.get(i));
            }
        }

        // Combine lists: wrong answers first
        List<Card> result = new ArrayList<>();
        for (int i = 0; i < wrongOnes.size(); i++) {
            result.add(wrongOnes.get(i));
        }
        for (int i = 0; i < rightOnes.size(); i++) {
            result.add(rightOnes.get(i));
        }

        return result;
    }
}