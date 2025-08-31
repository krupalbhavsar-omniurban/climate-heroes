// Climate Heroes Game - Complete Code for Expert Review
class ClimateHeroesGame {
    constructor() {
        this.gameData = {
            heroName: '',
            selectedCharacter: null,
            totalPoints: 0,
            completedModules: [],
            moduleProgress: {
                'climate-basics': 0,
                'carbon-footprint': 0,
                'scope-squad': 0,
                'eco-actions': 0
            },
            achievements: [],
            certificates: [],
            currentModule: null,
            quizState: {
                currentQuestionIndex: 0,
                userAnswers: [],
                totalQuestions: 0,
                correctAnswers: 0
            },
            dragDropState: {
                completedItems: [],
                totalPoints: 0,
                isComplete: false
            }
        };

        // Character data
        this.characters = {
            'eco-emma': {
                name: 'Eco Emma',
                avatar: '👧🌱',
                specialty: 'Clean Energy'
            },
            'solar-sam': {
                name: 'Solar Sam',
                avatar: '👦☀️',
                specialty: 'Solar Power'
            },
            'nature-nina': {
                name: 'Nature Nina',
                avatar: '👩🌳',
                specialty: 'Biodiversity'
            },
            'recycle-rex': {
                name: 'Recycle Rex',
                avatar: '👨♻️',
                specialty: 'Circular Economy'
            }
        };

        // Quiz data - THIS IS WHERE MODULE 1 NAVIGATION ISSUES OCCUR
        this.quizData = {
            'climate-basics': [
                {
                    question: "What is the greenhouse effect?",
                    options: [
                        "When plants grow in greenhouses", 
                        "When gases in the atmosphere trap heat from the sun", 
                        "When it gets hot in summer", 
                        "When we recycle glass"
                    ],
                    correct: 1,
                    explanation: "The greenhouse effect happens when certain gases in our atmosphere trap heat from the sun, just like glass in a greenhouse! This is natural and necessary, but too much creates global warming.",
                    points: 25
                },
                {
                    question: "Which gas is the main cause of climate change?",
                    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Helium"],
                    correct: 2,
                    explanation: "Carbon dioxide (CO2) is the main greenhouse gas causing climate change. It comes from burning fossil fuels like coal, oil, and gas.",
                    points: 25
                },
                {
                    question: "What's the difference between weather and climate?",
                    options: [
                        "There is no difference",
                        "Weather is daily, climate is long-term patterns",
                        "Weather is hot, climate is cold",
                        "Climate only happens in winter"
                    ],
                    correct: 1,
                    explanation: "Weather is what happens each day (sunny, rainy, windy), while climate is the long-term patterns over many years. Climate change means these long-term patterns are shifting.",
                    points: 25
                }
            ]
        };

        // Drag and Drop Activities - THIS IS WHERE MODULE 2 DRAG DROP ISSUES OCCUR
        this.dragDropActivities = {
            'carbon-footprint': {
                title: 'Carbon Footprint Emission Level Sorter',
                description: 'Drag each activity to its correct emission level to learn about carbon footprints!',
                instructions: 'Drag the activities on the left to the correct emission level on the right.',
                items: [
                    {
                        id: 'walking',
                        name: 'Walking to School',
                        icon: '🚶‍♀️',
                        correctLevel: 'none',
                        explanation: 'Walking creates zero emissions - it\'s powered by your own energy! Great choice for short trips.',
                        points: 20
                    },
                    {
                        id: 'car',
                        name: 'Car Trip',
                        icon: '🚗', 
                        correctLevel: 'high',
                        explanation: 'Cars burn gasoline which creates lots of CO2 emissions. Try walking, biking, or public transport when possible!',
                        points: 20
                    },
                    {
                        id: 'local-food',
                        name: 'Local Apple',
                        icon: '🍎',
                        correctLevel: 'low',
                        explanation: 'Local food has low emissions because it doesn\'t travel far. Choose local and seasonal foods when you can!',
                        points: 20
                    },
                    {
                        id: 'airplane',
                        name: 'Airplane Flight',
                        icon: '✈️',
                        correctLevel: 'very-high', 
                        explanation: 'Airplanes create very high emissions per person because they burn lots of fuel. For shorter trips, try trains or buses!',
                        points: 20
                    },
                    {
                        id: 'bike',
                        name: 'Biking',
                        icon: '🚲',
                        correctLevel: 'none',
                        explanation: 'Biking creates zero emissions just like walking - and it\'s faster! Bikes are amazing for reducing your carbon footprint.',
                        points: 20
                    },
                    {
                        id: 'imported-food',
                        name: 'Imported Fruit', 
                        icon: '🥝',
                        correctLevel: 'high',
                        explanation: 'Food shipped from far away creates higher emissions from transportation. Local seasonal foods are better choices!',
                        points: 20
                    }
                ],
                dropZones: [
                    {
                        id: 'none',
                        name: 'No Emissions',
                        color: '#27AE60',
                        emoji: '🌱',
                        description: 'Creates zero greenhouse gas emissions'
                    },
                    {
                        id: 'low',
                        name: 'Low Emissions', 
                        color: '#F39C12',
                        emoji: '🟡',
                        description: 'Creates some emissions but relatively small amounts'
                    },
                    {
                        id: 'high',
                        name: 'High Emissions',
                        color: '#E67E22', 
                        emoji: '🟠',
                        description: 'Creates significant greenhouse gas emissions'
                    },
                    {
                        id: 'very-high',
                        name: 'Very High Emissions',
                        color: '#E74C3C',
                        emoji: '🔴',
                        description: 'Creates very large amounts of greenhouse gas emissions'
                    }
                ]
            }
        };

        // Initialize game
        this.init();
    }

    init() {
        console.log('Initializing Climate Heroes Game...');
        this.loadGameData();
        this.setupEventListeners();
        this.showWelcomeScreen();
    }

    loadGameData() {
        const savedData = localStorage.getItem('climateHeroesGameData');
        if (savedData) {
            try {
                const parsed = JSON.parse(savedData);
                this.gameData = { ...this.gameData, ...parsed };
                if (!this.gameData.quizState) {
                    this.gameData.quizState = {
                        currentQuestionIndex: 0,
                        userAnswers: [],
                        totalQuestions: 0,
                        correctAnswers: 0
                    };
                }
                if (!this.gameData.dragDropState) {
                    this.gameData.dragDropState = {
                        completedItems: [],
                        totalPoints: 0,
                        isComplete: false
                    };
                }
            } catch (e) {
                console.log('Could not load saved game data, starting fresh');
            }
        }
    }

    saveGameData() {
        localStorage.setItem('climateHeroesGameData', JSON.stringify(this.gameData));
    }

    setupEventListeners() {
        // Name submission
        const nameInput = document.getElementById('hero-name-input');
        const continueBtn = document.getElementById('continue-to-characters');

        if (nameInput && continueBtn) {
            nameInput.addEventListener('input', () => {
                const name = nameInput.value.trim();
                continueBtn.disabled = name.length < 2;
            });

            nameInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.submitName();
            });

            continueBtn.addEventListener('click', () => this.submitName());
        }

        // Character selection
        document.querySelectorAll('.character-card').forEach(card => {
            card.addEventListener('click', () => this.selectCharacter(card.dataset.character));
        });

        // Module buttons
        document.querySelectorAll('.module-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const moduleCard = e.target.closest('.module-card');
                if (moduleCard && !moduleCard.classList.contains('locked')) {
                    this.startModule(moduleCard.dataset.module);
                }
            });
        });

        // Navigation buttons
        const quizBackBtn = document.getElementById('quiz-back-btn');
        const dragdropBackBtn = document.getElementById('dragdrop-back-btn');
        const certificateBackBtn = document.getElementById('certificate-back-btn');

        if (quizBackBtn) quizBackBtn.addEventListener('click', () => this.showDashboard());
        if (dragdropBackBtn) dragdropBackBtn.addEventListener('click', () => this.showDashboard());
        if (certificateBackBtn) certificateBackBtn.addEventListener('click', () => this.showDashboard());

        // Quiz navigation - THESE ARE THE PROBLEMATIC EVENT LISTENERS
        const nextBtn = document.getElementById('quiz-next-btn');
        const prevBtn = document.getElementById('quiz-prev-btn');
        const submitBtn = document.getElementById('quiz-submit-btn');

        if (nextBtn) nextBtn.addEventListener('click', () => this.nextQuestion());
        if (prevBtn) prevBtn.addEventListener('click', () => this.previousQuestion());
        if (submitBtn) submitBtn.addEventListener('click', () => this.submitQuiz());

        // Results buttons
        const continueResultBtn = document.getElementById('continue-btn');
        const retryBtn = document.getElementById('retry-btn');
        const getCertBtn = document.getElementById('get-certificate-btn');

        if (continueResultBtn) continueResultBtn.addEventListener('click', () => this.showDashboard());
        if (retryBtn) retryBtn.addEventListener('click', () => this.retryModule());
        if (getCertBtn) getCertBtn.addEventListener('click', () => this.showCertificate());

        // Drag and drop buttons
        const completeDragBtn = document.getElementById('complete-dragdrop-btn');
        const retryDragBtn = document.getElementById('retry-dragdrop-btn');

        if (completeDragBtn) completeDragBtn.addEventListener('click', () => this.completeModule());
        if (retryDragBtn) retryDragBtn.addEventListener('click', () => this.retryDragDrop());

        // Certificate buttons
        const downloadCertBtn = document.getElementById('download-certificate-btn');
        const continueLearningBtn = document.getElementById('continue-learning-btn');

        if (downloadCertBtn) downloadCertBtn.addEventListener('click', () => this.downloadCertificate());
        if (continueLearningBtn) continueLearningBtn.addEventListener('click', () => this.showDashboard());
    }

    submitName() {
        const nameInput = document.getElementById('hero-name-input');
        const name = nameInput.value.trim();

        if (name.length < 2) {
            alert('Please enter a name with at least 2 characters!');
            return;
        }

        this.gameData.heroName = name;
        this.saveGameData();
        this.showCharacterSelection();
    }

    showCharacterSelection() {
        document.getElementById('name-input-section').style.display = 'none';
        document.getElementById('character-selection').style.display = 'block';
    }

    selectCharacter(characterId) {
        this.gameData.selectedCharacter = characterId;
        this.saveGameData();
        this.showDashboard();
    }

    showWelcomeScreen() {
        this.hideAllScreens();
        document.getElementById('welcome-screen').classList.add('active');

        if (this.gameData.heroName && this.gameData.selectedCharacter) {
            this.showDashboard();
        }
    }

    showDashboard() {
        this.hideAllScreens();
        document.getElementById('dashboard-screen').classList.add('active');
        this.updateDashboard();
    }

    updateDashboard() {
        if (!this.gameData.heroName || !this.gameData.selectedCharacter) {
            this.showWelcomeScreen();
            return;
        }

        const character = this.characters[this.gameData.selectedCharacter];

        const playerNameEl = document.getElementById('dashboard-player-name');
        const avatarEl = document.getElementById('character-avatar-display');
        const nameEl = document.getElementById('character-name-display');

        if (playerNameEl) playerNameEl.textContent = this.gameData.heroName;
        if (avatarEl) avatarEl.textContent = character.avatar;
        if (nameEl) nameEl.textContent = character.name;

        const pointsEl = document.getElementById('total-points-display');
        const modulesEl = document.getElementById('modules-completed-display');
        const achievementsEl = document.getElementById('achievements-display');
        const certificatesEl = document.getElementById('certificates-display');

        if (pointsEl) pointsEl.textContent = this.gameData.totalPoints;
        if (modulesEl) modulesEl.textContent = `${this.gameData.completedModules.length}/4`;
        if (achievementsEl) achievementsEl.textContent = this.gameData.achievements.length;
        if (certificatesEl) certificatesEl.textContent = this.gameData.certificates.length;

        this.updateModuleAccess();
        this.updateCertificatesDisplay();
        this.updateAchievementsDisplay();
    }

    updateModuleAccess() {
        const modules = {
            'climate-basics': { requirement: null },
            'carbon-footprint': { requirement: 'climate-basics' },
            'scope-squad': { requirement: 'carbon-footprint' },
            'eco-actions': { requirement: 'scope-squad' }
        };

        Object.keys(modules).forEach(moduleId => {
            const moduleCard = document.querySelector(`[data-module="${moduleId}"]`);
            if (!moduleCard) return;

            const requirement = modules[moduleId].requirement;
            const isUnlocked = !requirement || this.gameData.completedModules.includes(requirement);

            if (isUnlocked) {
                moduleCard.classList.remove('locked');
                const btn = moduleCard.querySelector('.module-btn');
                if (btn) {
                    btn.disabled = false;
                    btn.textContent = this.gameData.completedModules.includes(moduleId) ? 'Review Module' : 'Start Learning';
                    btn.className = 'btn btn-primary module-btn';
                }
            } else {
                moduleCard.classList.add('locked');
                const btn = moduleCard.querySelector('.module-btn');
                if (btn) {
                    btn.disabled = true;
                    btn.innerHTML = '🔒 Locked';
                    btn.className = 'btn btn-secondary module-btn';
                }
            }

            const progress = this.gameData.moduleProgress[moduleId] || 0;
            const progressBar = moduleCard.querySelector('.progress-fill');
            const progressText = moduleCard.querySelector('.progress-text');
            if (progressBar && progressText) {
                progressBar.style.width = `${progress}%`;
                progressText.textContent = `${progress}% Complete`;
            }
        });
    }

    updateCertificatesDisplay() {
        const container = document.getElementById('certificates-container');

        if (this.gameData.certificates.length === 0) {
            container.innerHTML = '<div class="no-certificates"><p>Complete modules to earn your first certificate!</p></div>';
            return;
        }

        container.innerHTML = this.gameData.certificates.map(cert => `
            <div class="certificate-card" data-cert-id="${cert.id}">
                <div class="certificate-preview">
                    <div class="certificate-icon">🏆</div>
                    <h4>${cert.title}</h4>
                    <p>Earned: ${cert.date}</p>
                    <button class="btn btn-sm btn-primary" onclick="game.downloadCertificateById('${cert.id}')">Download</button>
                </div>
            </div>
        `).join('');
    }

    updateAchievementsDisplay() {
        const container = document.getElementById('achievements-container');

        if (this.gameData.achievements.length === 0) {
            container.innerHTML = '<div class="no-achievements"><p>Complete your first module to earn achievements!</p></div>';
            return;
        }

        container.innerHTML = this.gameData.achievements.map(achievement => `
            <div class="achievement-card">
                <div class="achievement-icon">${achievement.icon}</div>
                <h4>${achievement.name}</h4>
                <p>${achievement.description}</p>
                <div class="achievement-points">+${achievement.points} points</div>
            </div>
        `).join('');
    }

    startModule(moduleId) {
        console.log(`Starting module: ${moduleId}`);
        this.gameData.currentModule = moduleId;

        if (this.dragDropActivities[moduleId]) {
            console.log('Starting drag and drop activity...');
            this.startDragDropActivity(moduleId);
        } else {
            console.log('Starting quiz...');
            this.startQuiz(moduleId);
        }
    }

    // QUIZ SYSTEM - THIS IS WHERE THE MODULE 1 BUGS OCCUR
    startQuiz(moduleId) {
        this.hideAllScreens();
        document.getElementById('quiz-screen').classList.add('active');

        // CRITICAL: This reset may not be working properly
        this.resetQuizState(moduleId);

        const questions = this.quizData[moduleId] || [];
        if (questions.length === 0) {
            console.error(`No quiz questions found for module: ${moduleId}`);
            alert('Quiz questions not found for this module!');
            this.showDashboard();
            return;
        }

        this.gameData.quizState.totalQuestions = questions.length;
        this.gameData.quizState.currentQuestionIndex = 0;
        this.gameData.quizState.userAnswers = new Array(questions.length).fill(null);
        this.gameData.quizState.correctAnswers = 0;

        const moduleNames = {
            'climate-basics': 'Climate Basics Explorer'
        };

        const titleEl = document.getElementById('quiz-module-title');
        if (titleEl) titleEl.textContent = moduleNames[moduleId] || 'Climate Quiz';

        const character = this.characters[this.gameData.selectedCharacter];
        const avatarEl = document.getElementById('quiz-character-avatar');
        if (avatarEl) avatarEl.textContent = character.avatar;

        this.displayQuestion();
    }

    // THIS METHOD MAY HAVE ISSUES WITH STATE RESET
    resetQuizState(moduleId) {
        console.log(`Resetting quiz state for: ${moduleId}`);

        this.gameData.quizState = {
            currentQuestionIndex: 0,
            userAnswers: [],
            totalQuestions: 0,
            correctAnswers: 0
        };

        const optionsContainer = document.getElementById('quiz-options');
        if (optionsContainer) {
            const radios = optionsContainer.querySelectorAll('input[type="radio"]');
            radios.forEach(radio => {
                radio.checked = false;
            });
        }

        const explanation = document.getElementById('quiz-explanation');
        if (explanation) {
            explanation.style.display = 'none';
        }
    }

    // THIS IS WHERE THE QUESTION COUNTER AND NAVIGATION BUGS OCCUR
    displayQuestion() {
        const moduleId = this.gameData.currentModule;
        const questions = this.quizData[moduleId] || [];
        const currentIndex = this.gameData.quizState.currentQuestionIndex;
        const currentQuestion = questions[currentIndex];

        console.log(`Displaying question ${currentIndex + 1} of ${questions.length}`);

        if (!currentQuestion) {
            this.showResults();
            return;
        }

        // CRITICAL: Question counter logic - this might be the source of "Question 4 of 3" bug
        const questionNumber = currentIndex + 1;
        const totalQuestions = questions.length;

        const progressText = `Question ${questionNumber} of ${totalQuestions}`;
        const progressEl = document.getElementById('quiz-progress-text');
        if (progressEl) progressEl.textContent = progressText;

        const progressPercent = (questionNumber / totalQuestions) * 100;
        const progressBar = document.getElementById('quiz-progress-bar');
        if (progressBar) progressBar.style.width = `${progressPercent}%`;

        console.log(`Progress: ${progressText}`);

        const questionEl = document.getElementById('quiz-question');
        if (questionEl) questionEl.textContent = currentQuestion.question;

        const optionsContainer = document.getElementById('quiz-options');
        if (optionsContainer) {
            optionsContainer.innerHTML = currentQuestion.options.map((option, index) => `
                <label class="option-label">
                    <input type="radio" name="quiz-option" value="${index}">
                    <span class="option-text">${option}</span>
                </label>
            `).join('');

            // Restore previous answer if exists
            const previousAnswer = this.gameData.quizState.userAnswers[currentIndex];
            if (previousAnswer !== null && previousAnswer !== undefined) {
                const radioBtn = optionsContainer.querySelector(`input[value="${previousAnswer}"]`);
                if (radioBtn) {
                    radioBtn.checked = true;
                }
            }
        }

        const explanationEl = document.getElementById('quiz-explanation');
        if (explanationEl) explanationEl.style.display = 'none';

        // CRITICAL: Navigation button logic - this is likely where the missing submit button bug occurs
        this.updateQuizNavigation(currentIndex, totalQuestions);

        const encouragements = [
            `You're doing great, ${this.gameData.heroName}!`,
            'Keep up the excellent work!',
            'You\'re becoming a climate expert!',
            'Fantastic progress!'
        ];
        const randomEncouragement = encouragements[Math.floor(Math.random() * encouragements.length)];
        const encouragementEl = document.getElementById('character-encouragement-text');
        if (encouragementEl) encouragementEl.textContent = randomEncouragement;
    }

    // THIS IS THE CRITICAL METHOD THAT CONTROLS BUTTON VISIBILITY
    updateQuizNavigation(currentIndex, totalQuestions) {
        const prevBtn = document.getElementById('quiz-prev-btn');
        const nextBtn = document.getElementById('quiz-next-btn');
        const submitBtn = document.getElementById('quiz-submit-btn');

        console.log(`Updating navigation: question ${currentIndex + 1} of ${totalQuestions}`);

        // CRITICAL: This logic determines which buttons are shown
        if (currentIndex === 0) {
            // First question: only Next button
            if (prevBtn) prevBtn.style.display = 'none';
            if (nextBtn) nextBtn.style.display = 'inline-block';
            if (submitBtn) submitBtn.style.display = 'none';
        } else if (currentIndex === totalQuestions - 1) {
            // Last question: Previous and Submit buttons
            if (prevBtn) prevBtn.style.display = 'inline-block';
            if (nextBtn) nextBtn.style.display = 'none';
            if (submitBtn) submitBtn.style.display = 'inline-block';
        } else {
            // Middle questions: Previous and Next buttons
            if (prevBtn) prevBtn.style.display = 'inline-block';
            if (nextBtn) nextBtn.style.display = 'inline-block';
            if (submitBtn) submitBtn.style.display = 'none';
        }

        console.log(`Navigation updated: prev=${prevBtn?.style.display}, next=${nextBtn?.style.display}, submit=${submitBtn?.style.display}`);
    }

    nextQuestion() {
        console.log('Next question clicked');
        this.saveCurrentAnswer();

        const totalQuestions = this.gameData.quizState.totalQuestions;
        if (this.gameData.quizState.currentQuestionIndex < totalQuestions - 1) {
            this.gameData.quizState.currentQuestionIndex++;
            console.log(`Moving to question ${this.gameData.quizState.currentQuestionIndex + 1}`);
            this.displayQuestion();
        } else {
            console.log('Already at last question');
        }
    }

    previousQuestion() {
        console.log('Previous question clicked');
        this.saveCurrentAnswer();

        if (this.gameData.quizState.currentQuestionIndex > 0) {
            this.gameData.quizState.currentQuestionIndex--;
            console.log(`Moving to question ${this.gameData.quizState.currentQuestionIndex + 1}`);
            this.displayQuestion();
        } else {
            console.log('Already at first question');
        }
    }

    saveCurrentAnswer() {
        const selectedOption = document.querySelector('input[name="quiz-option"]:checked');
        if (selectedOption) {
            const answerValue = parseInt(selectedOption.value);
            this.gameData.quizState.userAnswers[this.gameData.quizState.currentQuestionIndex] = answerValue;
            console.log(`Saved answer ${answerValue} for question ${this.gameData.quizState.currentQuestionIndex + 1}`);
        }
    }

    submitQuiz() {
        console.log('Submit quiz clicked');
        this.saveCurrentAnswer();

        const moduleId = this.gameData.currentModule;
        const questions = this.quizData[moduleId] || [];
        let correctCount = 0;
        let totalPoints = 0;

        questions.forEach((question, index) => {
            const userAnswer = this.gameData.quizState.userAnswers[index];
            if (userAnswer === question.correct) {
                correctCount++;
                totalPoints += question.points || 25;
            }
        });

        this.gameData.quizState.correctAnswers = correctCount;

        const passingScore = Math.ceil(questions.length * 0.67);
        const passed = correctCount >= passingScore;

        console.log(`Quiz results: ${correctCount}/${questions.length} correct, ${totalPoints} points, passed: ${passed}`);

        if (passed) {
            if (!this.gameData.completedModules.includes(moduleId)) {
                this.gameData.completedModules.push(moduleId);
                this.gameData.totalPoints += totalPoints;
                this.addAchievement(moduleId);
                this.addCertificate(moduleId);
            }
            this.gameData.moduleProgress[moduleId] = 100;
        }

        this.saveGameData();
        this.showResults(passed);
    }

    showResults(passed = false) {
        console.log(`Showing results, passed: ${passed}`);

        this.hideAllScreens();
        document.getElementById('results-screen').classList.add('active');

        const character = this.characters[this.gameData.selectedCharacter];

        const titleEl = document.getElementById('results-title');
        if (titleEl) {
            titleEl.textContent = passed ? 
                `🎉 Congratulations ${this.gameData.heroName}!` : 
                `Keep Learning ${this.gameData.heroName}!`;
        }

        const avatarEl = document.getElementById('results-character-avatar');
        if (avatarEl) avatarEl.textContent = character.avatar;

        const message = passed ? 
            `Amazing work! You've mastered this module and earned your certificate!` :
            `You're making great progress! Review the material and try again to complete this module.`;
        const messageEl = document.getElementById('results-character-message');
        if (messageEl) messageEl.textContent = message;

        const correctEl = document.getElementById('correct-answers');
        const totalEl = document.getElementById('total-questions');
        const pointsEl = document.getElementById('points-earned');

        if (correctEl) correctEl.textContent = this.gameData.quizState.correctAnswers;
        if (totalEl) totalEl.textContent = this.gameData.quizState.totalQuestions;
        if (pointsEl) pointsEl.textContent = passed ? this.calculateModulePoints() : 0;

        const statusContainer = document.getElementById('completion-status');
        const getCertBtn = document.getElementById('get-certificate-btn');
        const retryBtn = document.getElementById('retry-btn');

        if (passed) {
            if (statusContainer) {
                statusContainer.innerHTML = `
                    <div class="completion-success">
                        <h3>✅ Module Completed!</h3>
                        <p>You've successfully completed this module and earned a certificate!</p>
                    </div>
                `;
            }
            if (getCertBtn) getCertBtn.style.display = 'inline-block';
            if (retryBtn) retryBtn.style.display = 'none';
        } else {
            const passingScore = Math.ceil(this.gameData.quizState.totalQuestions * 0.67);
            if (statusContainer) {
                statusContainer.innerHTML = `
                    <div class="completion-retry">
                        <h3>📚 Keep Learning!</h3>
                        <p>You need at least ${passingScore} correct answers to complete this module.</p>
                        <p>Review the questions and try again!</p>
                    </div>
                `;
            }
            if (getCertBtn) getCertBtn.style.display = 'none';
            if (retryBtn) retryBtn.style.display = 'inline-block';
        }
    }

    calculateModulePoints() {
        const modulePoints = {
            'climate-basics': 100,
            'carbon-footprint': 120,
            'scope-squad': 150,
            'eco-actions': 180
        };
        return modulePoints[this.gameData.currentModule] || 100;
    }

    retryModule() {
        console.log('Retrying module');
        this.startModule(this.gameData.currentModule);
    }

    // DRAG AND DROP SYSTEM - THIS IS WHERE MODULE 2 DRAG DROP ISSUES OCCUR
    startDragDropActivity(moduleId) {
        console.log(`Starting drag and drop activity for: ${moduleId}`);

        this.hideAllScreens();
        document.getElementById('dragdrop-screen').classList.add('active');

        const activity = this.dragDropActivities[moduleId];
        if (!activity) {
            console.error(`No drag drop activity found for: ${moduleId}`);
            alert('This module is not yet available!');
            this.showDashboard();
            return;
        }

        // Reset drag drop state
        this.gameData.dragDropState = {
            completedItems: [],
            totalPoints: 0,
            isComplete: false
        };

        const titleEl = document.getElementById('dragdrop-title');
        const descEl = document.getElementById('dragdrop-description');

        if (titleEl) titleEl.textContent = activity.title;
        if (descEl) descEl.textContent = activity.description;

        const character = this.characters[this.gameData.selectedCharacter];
        const avatarEl = document.getElementById('dragdrop-character-avatar');
        const textEl = document.getElementById('dragdrop-character-text');

        if (avatarEl) avatarEl.textContent = character.avatar;
        if (textEl) textEl.textContent = `Hi ${this.gameData.heroName}! ${activity.instructions}`;

        this.setupDragDropInterface(activity);
        this.updateDragDropProgress(activity);

        console.log('Drag and drop activity setup complete');
    }

    // THIS IS WHERE THE DRAG AND DROP INTERFACE IS CREATED
    setupDragDropInterface(activity) {
        console.log('Setting up drag and drop interface...');

        const draggableContainer = document.getElementById('draggable-items');
        const dropZonesContainer = document.getElementById('drop-zones');

        if (!draggableContainer || !dropZonesContainer) {
            console.error('Drag drop containers not found!');
            return;
        }

        draggableContainer.innerHTML = '';

        activity.items.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'draggable-item';
            itemElement.draggable = true;
            itemElement.dataset.itemId = item.id;
            itemElement.innerHTML = `
                <div class="item-icon">${item.icon}</div>
                <div class="item-name">${item.name}</div>
            `;
            draggableContainer.appendChild(itemElement);
            console.log(`Created draggable item: ${item.name}`);
        });

        dropZonesContainer.innerHTML = '';

        activity.dropZones.forEach(zone => {
            const zoneElement = document.createElement('div');
            zoneElement.className = 'drop-zone';
            zoneElement.dataset.zoneId = zone.id;
            zoneElement.style.borderColor = zone.color;
            zoneElement.innerHTML = `
                <div class="zone-header" style="background-color: ${zone.color}">
                    <span class="zone-emoji">${zone.emoji}</span>
                    <span class="zone-name">${zone.name}</span>
                </div>
                <div class="zone-description">${zone.description}</div>
                <div class="dropped-items-container"></div>
            `;
            dropZonesContainer.appendChild(zoneElement);
            console.log(`Created drop zone: ${zone.name}`);
        });

        // CRITICAL: Setup drag and drop event listeners
        this.setupDragDropEvents(activity);
    }

    // THIS IS WHERE THE DRAG AND DROP EVENT LISTENERS ARE ATTACHED
    setupDragDropEvents(activity) {
        console.log('Setting up drag and drop event listeners...');

        const draggableItems = document.querySelectorAll('.draggable-item');
        const dropZones = document.querySelectorAll('.drop-zone');

        console.log(`Found ${draggableItems.length} draggable items and ${dropZones.length} drop zones`);

        // CRITICAL: These event listeners need to work properly for drag and drop to function
        draggableItems.forEach((item, index) => {
            console.log(`Setting up events for draggable item ${index + 1}:`, item.dataset.itemId);

            item.addEventListener('dragstart', (e) => {
                console.log('Drag start:', e.target.dataset.itemId);
                e.dataTransfer.setData('text/plain', e.target.dataset.itemId);
                e.dataTransfer.effectAllowed = 'move';
                e.target.classList.add('dragging');
            });

            item.addEventListener('dragend', (e) => {
                console.log('Drag end:', e.target.dataset.itemId);
                e.target.classList.remove('dragging');
            });

            item.style.cursor = 'grab';
            item.addEventListener('mousedown', () => {
                item.style.cursor = 'grabbing';
            });
            item.addEventListener('mouseup', () => {
                item.style.cursor = 'grab';
            });
        });

        dropZones.forEach((zone, index) => {
            console.log(`Setting up events for drop zone ${index + 1}:`, zone.dataset.zoneId);

            zone.addEventListener('dragover', (e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = 'move';
                zone.classList.add('drag-over');
            });

            zone.addEventListener('dragenter', (e) => {
                e.preventDefault();
                zone.classList.add('drag-over');
            });

            zone.addEventListener('dragleave', (e) => {
                if (!zone.contains(e.relatedTarget)) {
                    zone.classList.remove('drag-over');
                }
            });

            zone.addEventListener('drop', (e) => {
                e.preventDefault();
                zone.classList.remove('drag-over');

                const itemId = e.dataTransfer.getData('text/plain');
                const zoneId = zone.dataset.zoneId;

                console.log(`Drop detected: ${itemId} -> ${zoneId}`);

                if (itemId && zoneId) {
                    this.handleDrop(activity, itemId, zoneId);
                } else {
                    console.error('Missing itemId or zoneId in drop event');
                }
            });
        });

        console.log('All drag and drop event listeners set up successfully');
    }

    handleDrop(activity, itemId, zoneId) {
        console.log(`Handling drop: ${itemId} into ${zoneId}`);

        const item = activity.items.find(i => i.id === itemId);
        const zone = activity.dropZones.find(z => z.id === zoneId);

        if (!item || !zone) {
            console.error('Could not find item or zone data');
            return;
        }

        const isCorrect = item.correctLevel === zoneId;
        console.log('Is correct:', isCorrect);

        const draggedElement = document.querySelector(`[data-item-id="${itemId}"]`);
        if (draggedElement) {
            draggedElement.remove();
            console.log('Removed dragged element from original location');
        }

        const dropZone = document.querySelector(`[data-zone-id="${zoneId}"]`);
        const droppedContainer = dropZone.querySelector('.dropped-items-container');

        const droppedItem = document.createElement('div');
        droppedItem.className = `dropped-item ${isCorrect ? 'correct' : 'incorrect'}`;
        droppedItem.innerHTML = `
            <div class="item-icon">${item.icon}</div>
            <div class="item-name">${item.name}</div>
            <div class="feedback-icon">${isCorrect ? '✅' : '❌'}</div>
        `;
        droppedContainer.appendChild(droppedItem);

        this.showDragFeedback(item, isCorrect);

        if (isCorrect && !this.gameData.dragDropState.completedItems.includes(itemId)) {
            this.gameData.dragDropState.completedItems.push(itemId);
            this.gameData.dragDropState.totalPoints += item.points;
            console.log(`Added ${item.points} points. Total: ${this.gameData.dragDropState.totalPoints}`);
        }

        this.updateDragDropProgress(activity);

        const totalItemsToComplete = activity.items.length;
        const completedCorrectly = this.gameData.dragDropState.completedItems.length;
        console.log(`Progress: ${completedCorrectly}/${totalItemsToComplete}`);

        if (completedCorrectly === totalItemsToComplete) {
            console.log('Activity complete!');
            this.gameData.dragDropState.isComplete = true;
            setTimeout(() => this.showDragDropCompletion(), 1500);
        }
    }

    showDragFeedback(item, isCorrect) {
        console.log(`Showing feedback for ${item.name}: ${isCorrect ? 'correct' : 'incorrect'}`);

        const feedback = document.getElementById('drag-feedback');
        const feedbackContent = feedback.querySelector('.feedback-content');

        if (feedbackContent) {
            feedbackContent.querySelector('.feedback-icon').textContent = isCorrect ? '✅' : '❌';
            feedbackContent.querySelector('.feedback-text').textContent = item.explanation;
            feedbackContent.querySelector('.feedback-points').textContent = `+${isCorrect ? item.points : 0} points`;
        }

        feedback.className = `drag-feedback ${isCorrect ? 'correct' : 'incorrect'}`;
        feedback.style.display = 'block';

        setTimeout(() => {
            feedback.style.display = 'none';
        }, 3000);
    }

    updateDragDropProgress(activity) {
        const completed = this.gameData.dragDropState.completedItems.length;
        const total = activity.items.length;
        const points = this.gameData.dragDropState.totalPoints;

        const progressEl = document.getElementById('dragdrop-progress-text');
        const pointsEl = document.getElementById('dragdrop-points');

        if (progressEl) progressEl.textContent = `${completed} of ${total} completed`;
        if (pointsEl) pointsEl.textContent = points;

        console.log(`Progress updated: ${completed}/${total}, ${points} points`);
    }

    showDragDropCompletion() {
        console.log('Showing drag drop completion screen');

        const resultsSection = document.getElementById('dragdrop-results');
        if (resultsSection) {
            resultsSection.style.display = 'block';

            const nameEl = document.getElementById('results-player-name');
            const scoreEl = document.getElementById('final-score');

            if (nameEl) nameEl.textContent = this.gameData.heroName;
            if (scoreEl) scoreEl.textContent = this.gameData.dragDropState.totalPoints;

            resultsSection.scrollIntoView({ behavior: 'smooth' });
        }
    }

    completeModule() {
        console.log('Completing module...');

        const moduleId = this.gameData.currentModule;

        if (!this.gameData.completedModules.includes(moduleId)) {
            this.gameData.completedModules.push(moduleId);
            this.gameData.totalPoints += this.gameData.dragDropState.totalPoints;
            this.addAchievement(moduleId);
            this.addCertificate(moduleId);
        }

        this.gameData.moduleProgress[moduleId] = 100;
        this.saveGameData();

        this.showCertificate();
    }

    retryDragDrop() {
        console.log('Retrying drag and drop activity...');
        const moduleId = this.gameData.currentModule;
        this.startDragDropActivity(moduleId);
    }

    addAchievement(moduleId) {
        const achievements = {
            'climate-basics': { id: 'climate-scientist', name: 'Climate Scientist', icon: '🔬', points: 50 },
            'carbon-footprint': { id: 'carbon-detective', name: 'Carbon Detective', icon: '🔍', points: 75 },
            'scope-squad': { id: 'scope-expert', name: 'Scope Expert', icon: '🎯', points: 100 },
            'eco-actions': { id: 'eco-warrior', name: 'Eco Warrior', icon: '🌱', points: 125 }
        };

        const achievement = achievements[moduleId];
        if (achievement && !this.gameData.achievements.find(a => a.id === achievement.id)) {
            this.gameData.achievements.push({
                ...achievement,
                description: `Completed ${moduleId.replace('-', ' ')} module`,
                date: new Date().toLocaleDateString()
            });
        }

        if (this.gameData.completedModules.length === 4) {
            const ultimate = {
                id: 'ultimate-climate-hero',
                name: 'Ultimate Climate Hero',
                icon: '🦸',
                points: 500,
                description: 'Completed all climate modules!',
                date: new Date().toLocaleDateString()
            };
            if (!this.gameData.achievements.find(a => a.id === ultimate.id)) {
                this.gameData.achievements.push(ultimate);
            }
        }
    }

    addCertificate(moduleId) {
        const moduleNames = {
            'climate-basics': 'Climate Basics Explorer',
            'carbon-footprint': 'Carbon Footprint Detective',
            'scope-squad': 'Scope Squad Challenge',
            'eco-actions': 'Eco-Action Heroes'
        };

        const certificate = {
            id: `cert-${moduleId}-${Date.now()}`,
            moduleId: moduleId,
            title: `${moduleNames[moduleId]} Certificate`,
            playerName: this.gameData.heroName,
            characterAvatar: this.characters[this.gameData.selectedCharacter].avatar,
            date: new Date().toLocaleDateString(),
            points: this.calculateModulePoints()
        };

        this.gameData.certificates.push(certificate);

        if (this.gameData.completedModules.length === 2) {
            this.addSpecialCertificate('beginner-graduate', 'Climate Basics Graduate');
        }

        if (this.gameData.completedModules.length === 4) {
            this.addSpecialCertificate('ultimate-hero', 'Ultimate Climate Hero');
        }
    }

    addSpecialCertificate(type, title) {
        if (this.gameData.certificates.find(c => c.id.includes(type))) return;

        const certificate = {
            id: `cert-${type}-${Date.now()}`,
            moduleId: 'special',
            title: title,
            playerName: this.gameData.heroName,
            characterAvatar: this.characters[this.gameData.selectedCharacter].avatar,
            date: new Date().toLocaleDateString(),
            points: 0,
            special: true,
            type: type
        };

        this.gameData.certificates.push(certificate);
    }

    showCertificate() {
        this.hideAllScreens();
        document.getElementById('certificate-screen').classList.add('active');

        const latestCert = this.gameData.certificates[this.gameData.certificates.length - 1];
        if (latestCert) {
            this.generateCertificate(latestCert);
        }
    }

    generateCertificate(certData) {
        const container = document.getElementById('certificate-display');

        const certificateHTML = `
            <div class="certificate" id="generated-certificate">
                <div class="certificate-border">
                    <div class="certificate-header">
                        <h1>🏆 Certificate of Achievement 🏆</h1>
                        <div class="certificate-logo">🌍 Climate Heroes 🌱</div>
                    </div>

                    <div class="certificate-body">
                        <h2>This certifies that</h2>
                        <div class="certificate-name">${certData.playerName}</div>
                        <h2>has successfully completed</h2>
                        <div class="certificate-achievement">${certData.title}</div>

                        <div class="certificate-details">
                            <div class="certificate-character">
                                <span class="character-avatar">${certData.characterAvatar}</span>
                                <span>Climate Hero Guide</span>
                            </div>

                            <div class="certificate-stats">
                                ${certData.points > 0 ? `<div>Points Earned: <strong>${certData.points}</strong></div>` : ''}
                                <div>Date: <strong>${certData.date}</strong></div>
                            </div>
                        </div>

                        <div class="certificate-message">
                            "Making a difference for our planet, one step at a time!"
                        </div>

                        <div class="certificate-signature">
                            <div class="signature-line">
                                <div class="signature-text">Climate Heroes Academy</div>
                                <div class="signature-title">Environmental Education Program</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        if (container) container.innerHTML = certificateHTML;
    }

    downloadCertificate() {
        const latestCert = this.gameData.certificates[this.gameData.certificates.length - 1];
        if (!latestCert) return;

        const certificateText = `
=== CLIMATE HEROES CERTIFICATE ===

Certificate of Achievement

This certifies that ${latestCert.playerName}
has successfully completed
${latestCert.title}

Date: ${latestCert.date}
${latestCert.points > 0 ? `Points Earned: ${latestCert.points}` : ''}

Climate Heroes Academy
Environmental Education Program

"Making a difference for our planet, one step at a time!"
        `;

        const blob = new Blob([certificateText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${latestCert.playerName}-${latestCert.title.replace(/\s+/g, '-')}-Certificate.txt`;
        link.click();
        URL.revokeObjectURL(url);
    }

    downloadCertificateById(certId) {
        const cert = this.gameData.certificates.find(c => c.id === certId);
        if (cert) {
            this.generateCertificate(cert);
            setTimeout(() => this.downloadCertificate(), 100);
        }
    }

    hideAllScreens() {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
    }
}

// Initialize game when page loads
let game;
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing game...');
    game = new ClimateHeroesGame();
});