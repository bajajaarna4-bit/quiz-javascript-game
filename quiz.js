
// Assignment 4: Prompt Quizzer - A Quiz Game

// Step 1: Create an array of questions and answers
const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "Paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "Mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Who is the President of Russia?",
        answer: "Vladimir Putin"
    },
    {
        question: "Which language is used for web development?",
        answer: "JavaScript"
    }
];

// Step 2: Create a function to run the quiz
function runQuiz() {

    // Step 3: Initialize the score
    let score = 0;

    // Step 4: Loop through all questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // Step 5: Take user input
        const userAnswer = prompt(quizQuestions[i].question);

        // Step 6: Normalize the user's answer
        const normalizedAnswer = (userAnswer || "")
            .toLowerCase()
            .trim();

        // Step 7: Check the answer
        if (
            normalizedAnswer ===
            quizQuestions[i].answer.toLowerCase().trim()
        ) {
            score++;
            alert("Correct!");
        } else {
            alert(
                "Wrong! The correct answer is: " +
                quizQuestions[i].answer
            );
        }
    }

    // Step 8: Display the final score
    alert(
        "Quiz Over! Your final score is " +
        score +
        " out of " +
        quizQuestions.length
    );
}

// Step 9: Start the quiz
runQuiz();

