
//class Represents a flashcard with a question and answer
public class Card {
    private String question;
    private String answer;
    private boolean wasIncorrect; // tracks if last answer was wrong

    // Constructor to create the cards
    public Card(String q, String a) {
        question = q;
        answer = a;
        wasIncorrect = false; // no mistakes at the begining
    }

    // Returns the question text
    public String getQuestion() {
        return question;
    }

    // Returns the correct answer
    public String getAnswer() {
        return answer;
    }

    // Checks if the card was answered incorrect
    public boolean getWasIncorrect() {
        return wasIncorrect;
    }

    // Marks the card as correct or incorrect
    public void setWasIncorrect(boolean value) {
        wasIncorrect = value;
    }
}