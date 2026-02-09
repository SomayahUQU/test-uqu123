import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Scanner input = new Scanner(System.in);
        List<Card> cards = new ArrayList<>();

        // Create flashcards about Operating Systems
        cards.add(new Card("OS stands for?", "operating system"));
        cards.add(new Card("RAM stands for?", "random access memory"));
        cards.add(new Card("ROM stands for?", "read only memory"));
        cards.add(new Card("Is the OS consider as SW or HW??", "SW"));
        cards.add(new Card("FIFO stands for?", "first in first out"));
        cards.add(new Card("A program in execution is called?", "process"));

        // Create the sorter
        CardOrganizer sorter = new RecentMistakesFirstSorter();

        System.out.println("== Operating System Flashcard ===\n");

        // Keep playing rounds
        boolean keepPlaying = true;
        int roundNumber = 1;

        while (keepPlaying) {

            System.out.println("========================================");
            System.out.println(" ROUND " + roundNumber);
            System.out.println("========================================\n");

            // Counters for results
            int correct = 0;
            int wrong = 0;

            // Ask all questions
            for (int i = 0; i < cards.size(); i++) {
                Card c = cards.get(i);

                System.out.println("Q" + (i + 1) + ": " + c.getQuestion());
                System.out.print("Your answer: ");
                String ans = input.nextLine();

                // Check if answer is correct
                if (ans.equalsIgnoreCase(c.getAnswer())) {
                    System.out.println("Correct!\n");
                    c.setWasIncorrect(false);
                    correct++;
                } else {
                    System.out.println("Wrong! Answer: " + c.getAnswer() + "\n");
                    c.setWasIncorrect(true);
                    wrong++;
                }
            }

            // Display results
            System.out.println("=== Results ===");
            System.out.println("Correct: " + correct);
            System.out.println("Wrong: " + wrong);

            // Reorder cards for next round
            cards = sorter.organize(cards);

            System.out.println("\n=== Cards Reordered ===");
            System.out.println("Incorrect answers first, then correct answers:\n");

            // Display reordered list
            for (int i = 0; i < cards.size(); i++) {
                Card c = cards.get(i);
                String status;
                if (c.getWasIncorrect()) {
                    status = "[INCORRECT]";
                } else {
                    status = "[CORRECT]";
                }
                System.out.println((i + 1) + ". " + status + " " + c.getQuestion());
            }

            // Ask if user wants another round
            System.out.print("\nDo you want another round? (yes/no): ");
            String response = input.nextLine().trim().toLowerCase();

            if (response.equals("yes")) {
                keepPlaying = true;
                roundNumber++;
                System.out.println();
            } else {
                keepPlaying = false;
                System.out.println("\nThank you for playing Goodbye!");
            }
        }
        input.close();
    }
}
