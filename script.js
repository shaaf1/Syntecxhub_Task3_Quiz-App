        const quizQuestions = [
            {
                question: "Which country has won the most FIFA World Cup titles?",
                options: ["Brazil", "Germany", "Italy", "Argentina"],
                correctAnswer: 0
            },
            {
                question: "Who is the all-time top scorer in the UEFA Champions League?",
                options: ["Lionel Messi", "Cristiano Ronaldo", "Raúl", "Robert Lewandowski"],
                correctAnswer: 1
            },
            {
                question: "Which club has won the most UEFA Champions League titles?",
                options: ["AC Milan", "Liverpool", "Real Madrid", "Bayern Munich"],
                correctAnswer: 2
            },
            {
                question: "Who won the Ballon d'Or in 2022?",
                options: ["Karim Benzema", "Lionel Messi", "Kylian Mbappé", "Robert Lewandowski"],
                correctAnswer: 0
            },
            {
                question: "Which player has scored the most goals in a single Premier League season?",
                options: ["Alan Shearer", "Mohamed Salah", "Erling Haaland", "Andy Cole"],
                correctAnswer: 2
            }
        ];

        
        const questionSection = document.getElementById('question-section');
        const resultSection = document.getElementById('result-section');
        const scoreValue = document.getElementById('score-value');
        const questionCounter = document.getElementById('question-counter');
        const totalQuestions = document.getElementById('total-questions');
        const nextBtn = document.getElementById('next-btn');
        const restartBtn = document.getElementById('restart-btn');
        const finalScore = document.getElementById('final-score');
        const resultMessage = document.getElementById('result-message');

        
        let currentQuestionIndex = 0;
        let score = 0;
        let selectedOption = null;
        let isAnswered = false;

        
        function initQuiz() {
            totalQuestions.textContent = quizQuestions.length;
            showQuestion();
        }

        
        function showQuestion() {
            isAnswered = false;
            selectedOption = null;
            nextBtn.disabled = true;
            nextBtn.textContent = currentQuestionIndex === quizQuestions.length - 1 ? "Submit Quiz" : "Next Question";
            
            const currentQuestion = quizQuestions[currentQuestionIndex];
            
            
            questionCounter.textContent = currentQuestionIndex + 1;
            
            
            let questionHTML = `<h2 class="question fade-in">${currentQuestion.question}</h2>`;
            questionHTML += `<div class="options-container">`;
            
            
            const optionLetters = ['A', 'B', 'C', 'D'];
            currentQuestion.options.forEach((option, index) => {
                questionHTML += `
                    <div class="option" data-index="${index}">
                        <span class="option-letter">${optionLetters[index]}</span>
                        ${option}
                    </div>
                `;
            });
            
            questionHTML += `</div>`;
            
            questionSection.innerHTML = questionHTML;
            
            
            document.querySelectorAll('.option').forEach(option => {
                option.addEventListener('click', selectOption);
            });
            
            
            setTimeout(() => {
                document.querySelector('.question').classList.add('fade-in');
                document.querySelectorAll('.option').forEach(option => {
                    option.classList.add('fade-in');
                });
            }, 10);
        }

        
        function selectOption(e) {
            if (isAnswered) return;
            
            const selectedElement = e.currentTarget;
            const selectedIndex = parseInt(selectedElement.getAttribute('data-index'));
            
            
            document.querySelectorAll('.option').forEach(option => {
                option.classList.remove('selected');
            });
            
            
            selectedElement.classList.add('selected');
            selectedOption = selectedIndex;
            nextBtn.disabled = false;
        }

        
        function nextQuestion() {
            if (selectedOption === null && !isAnswered) return;
            
            
            if (!isAnswered) {
                checkAnswer();
                isAnswered = true;
                nextBtn.textContent = currentQuestionIndex === quizQuestions.length - 1 ? "Show Results" : "Continue";
                return;
            }
            
            
            if (currentQuestionIndex < quizQuestions.length - 1) {
                currentQuestionIndex++;
                showQuestion();
            } else {
                showResults();
            }
        }

        
        function checkAnswer() {
            const currentQuestion = quizQuestions[currentQuestionIndex];
            const options = document.querySelectorAll('.option');
            
            
            options.forEach((option, index) => {
                if (index === currentQuestion.correctAnswer) {
                    option.classList.add('correct');
                } else if (index === selectedOption) {
                    option.classList.add('wrong');
                }
                option.style.pointerEvents = 'none';
            });
            
            
            if (selectedOption === currentQuestion.correctAnswer) {
                score++;
                scoreValue.textContent = score;
            }
        }

        // Display final results
        function showResults() {
            questionSection.style.display = 'none';
            resultSection.style.display = 'block';
            
            // Calculate percentage
            const percentage = (score / quizQuestions.length) * 100;
            
            // Display final score
            finalScore.textContent = `${score}/${quizQuestions.length}`;
            
            
            let message = "";
            if (percentage === 100) {
                message = "Perfect! You're a football expert! ⚽";
            } else if (percentage >= 80) {
                message = "Excellent! You know your football! 👍";
            } else if (percentage >= 60) {
                message = "Good job! You have solid football knowledge!";
            } else if (percentage >= 40) {
                message = "Not bad! Keep learning about football!";
            } else {
                message = "Keep watching football to improve your knowledge!";
            }
            
            resultMessage.textContent = message;
        }

        
        function restartQuiz() {
            currentQuestionIndex = 0;
            score = 0;
            selectedOption = null;
            isAnswered = false;
            
            scoreValue.textContent = score;
            questionSection.style.display = 'flex';
            resultSection.style.display = 'none';
            
            showQuestion();
        }

        
        nextBtn.addEventListener('click', nextQuestion);
        restartBtn.addEventListener('click', restartQuiz);

        
        document.addEventListener('DOMContentLoaded', initQuiz);