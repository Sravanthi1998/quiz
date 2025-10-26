// Quiz data from Questions.txt
const quizData = [
    {
        question: "India's first-ever national police museum will establish in which city?",
        options: ["Chennai", "Delhi", "Nagpur", "Kolkata"],
        correct: "Delhi"
    },
    {
        question: "Which country will host the 45th G7 summit 2019?",
        options: ["Italy", "Germany", "France", "Canada"],
        correct: "France"
    },
    {
        question: "Which country's women cricket team has clinched the Asia Cup Twenty-20 tournament 2018?",
        options: ["SouthKorea", "Bangladesh", "India", "Pakistan"],
        correct: "Bangladesh"
    },
    {
        question: "Who has won the men's singles French Open tennis tournament 2018?",
        options: ["NovakDjokovic", "DominicThiem", "RogerFederer", "Rafael Nadal"],
        correct: "Rafael Nadal"
    },
    {
        question: "Which country's football team has lifted the 2018 Intercontinental Cup football title?",
        options: ["India", "SriLanka", "Kenya", "Argentina"],
        correct: "India"
    },
    {
        question: "Which of the following personalities from India is the only winner of Special Oscar in the history of Indian Cinema so far?",
        options: ["Mrinal Sen", "Shyam Bengal", "Satyajit Ray", "Mira Nair"],
        correct: "Satyajit Ray"
    },
    {
        question: "Who wrote Arthashastra?",
        options: ["Kalhan", "Visakhadatta", "Bana Bhatta", "Chanakya"],
        correct: "Chanakya"
    },
    {
        question: "H.J. Kania was the first...",
        options: ["Chief Justice of the Supreme Court of India", "Attorney-General of India", "Solicitor-General of India", "None of them"],
        correct: "Chief Justice of the Supreme Court of India"
    },
    {
        question: "Which is the world's largest dry desert?",
        options: ["Sahara", "Thar of Desert", "Black Rock Desert", "Gobi Desert"],
        correct: "Sahara"
    },
    {
        question: "What is the best conductor of electricity?",
        options: ["Salt water", "Green water", "Cold water", "sweet water"],
        correct: "Salt water"
    }
];

class Quiz {
    constructor() {
        this.selectedQuestions = [];
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.correctAnswers = 0;
        this.wrongAnswers = 0;
        this.selectedOption = null;
        
        this.initializeQuiz();
        this.bindEvents();
    }

    initializeQuiz() {
        // Randomly select 5 questions from 10
        this.selectedQuestions = this.getRandomQuestions(5);
        this.displayQuestion();
    }

    getRandomQuestions(count) {
        const shuffled = [...quizData].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    }

    displayQuestion() {
        const question = this.selectedQuestions[this.currentQuestionIndex];
        const questionNumber = this.currentQuestionIndex + 1;
        
        // Update question number
        document.getElementById('questionNumber').textContent = `#${questionNumber} Question`;
        
        // Update question text (we'll add this to the question box)
        const questionBox = document.querySelector('.question-box');
        if (!questionBox.querySelector('.question-text')) {
            const questionText = document.createElement('p');
            questionText.className = 'question-text';
            questionText.style.fontSize = '1.2rem';
            questionText.style.marginTop = '15px';
            questionText.style.color = '#ccc';
            questionBox.appendChild(questionText);
        }
        questionBox.querySelector('.question-text').textContent = question.question;
        
        // Update options
        const options = ['A', 'B', 'C', 'D'];
        options.forEach((option, index) => {
            document.getElementById(`option${option}`).textContent = question.options[index];
        });
        
        // Reset selection
        this.selectedOption = null;
        document.querySelectorAll('.option').forEach(option => {
            option.classList.remove('selected');
        });
        
        // Update submit button
        const submitBtn = document.getElementById('submitBtn');
        submitBtn.disabled = true;
        submitBtn.textContent = this.currentQuestionIndex === this.selectedQuestions.length - 1 ? 'SUBMIT' : 'NEXT';
    }

    bindEvents() {
        // Option selection
        document.querySelectorAll('.option').forEach(option => {
            option.addEventListener('click', () => {
                this.selectOption(option);
            });
        });

        // Submit button
        document.getElementById('submitBtn').addEventListener('click', () => {
            this.handleSubmit();
        });

        // Close button
        document.getElementById('closeBtn').addEventListener('click', () => {
            this.closeQuiz();
        });
    }

    selectOption(selectedElement) {
        // Remove previous selection
        document.querySelectorAll('.option').forEach(option => {
            option.classList.remove('selected');
        });
        
        // Add selection to clicked option
        selectedElement.classList.add('selected');
        this.selectedOption = selectedElement.dataset.option;
        
        // Enable submit button
        document.getElementById('submitBtn').disabled = false;
    }

    handleSubmit() {
        if (!this.selectedOption) return;

        const currentQuestion = this.selectedQuestions[this.currentQuestionIndex];
        const selectedAnswer = currentQuestion.options[this.selectedOption.charCodeAt(0) - 65]; // Convert A,B,C,D to 0,1,2,3
        
        this.userAnswers.push({
            question: currentQuestion.question,
            selected: selectedAnswer,
            correct: currentQuestion.correct,
            isCorrect: selectedAnswer === currentQuestion.correct
        });

        if (selectedAnswer === currentQuestion.correct) {
            this.correctAnswers++;
        } else {
            this.wrongAnswers++;
        }

        this.currentQuestionIndex++;

        if (this.currentQuestionIndex < this.selectedQuestions.length) {
            this.displayQuestion();
        } else {
            this.showResults();
        }
    }

    showResults() {
        // Create pie chart
        this.createPieChart();
        
        // Show results modal
        const resultsModal = new bootstrap.Modal(document.getElementById('resultsModal'));
        resultsModal.show();
    }

    createPieChart() {
        const ctx = document.getElementById('pieChart').getContext('2d');
        
        // Destroy existing chart if any
        if (window.pieChartInstance) {
            window.pieChartInstance.destroy();
        }

        window.pieChartInstance = new Chart(ctx, {
            type: 'pie',
            data: {
                labels: [`${this.correctAnswers} Correct`, `${this.wrongAnswers} Wrong`],
                datasets: [{
                    data: [this.correctAnswers, this.wrongAnswers],
                    backgroundColor: ['#3385FF', '#D3D3D3'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        enabled: false
                    }
                },
                elements: {
                    arc: {
                        borderWidth: 0
                    }
                }
            }
        });

        // Add text labels inside the pie chart
        setTimeout(() => {
            this.addPieChartLabels();
        }, 100);
    }

    addPieChartLabels() {
        const canvas = document.getElementById('pieChart');
        const ctx = canvas.getContext('2d');
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        
        // Clear and redraw with labels
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw pie chart manually with labels
        const total = this.correctAnswers + this.wrongAnswers;
        const correctAngle = (this.correctAnswers / total) * 2 * Math.PI;
        const wrongAngle = (this.wrongAnswers / total) * 2 * Math.PI;
        
        // Draw correct answers slice
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, 120, 0, correctAngle);
        ctx.closePath();
        ctx.fillStyle = '#3385FF';
        ctx.fill();
        
        // Draw wrong answers slice
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, 120, correctAngle, correctAngle + wrongAngle);
        ctx.closePath();
        ctx.fillStyle = '#D3D3D3';
        ctx.fill();
        
        // Add text labels
        ctx.fillStyle = 'white';
        ctx.font = 'bold 16px Arial';
        ctx.textAlign = 'center';
        
        // Correct answers label
        const correctLabelX = centerX + Math.cos(correctAngle / 2) * 60;
        const correctLabelY = centerY + Math.sin(correctAngle / 2) * 60;
        ctx.fillText(`${this.correctAnswers} Correct`, correctLabelX, correctLabelY);
        
        // Wrong answers label
        const wrongLabelX = centerX + Math.cos(correctAngle + wrongAngle / 2) * 60;
        const wrongLabelY = centerY + Math.sin(correctAngle + wrongAngle / 2) * 60;
        ctx.fillStyle = 'black';
        ctx.fillText(`${this.wrongAnswers} Wrong`, wrongLabelX, wrongLabelY);
    }

    closeQuiz() {
        if (confirm('Are you sure you want to close the quiz? Your progress will be lost.')) {
            window.location.reload();
        }
    }
}

// Initialize quiz when page loads
document.addEventListener('DOMContentLoaded', () => {
    new Quiz();
});
