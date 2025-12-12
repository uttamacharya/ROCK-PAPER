 document.addEventListener('DOMContentLoaded', () => {
            // Game elements
            const modeButtons = document.querySelectorAll('.mode-btn');
            const gameAreas = document.querySelectorAll('.game-area');
            
            // Computer mode elements
            const playerScoreEl = document.getElementById('player-score');
            const computerScoreEl = document.getElementById('computer-score');
            const playerChoiceEl = document.getElementById('player-choice');
            const computerChoiceEl = document.getElementById('computer-choice');
            const resultEl = document.getElementById('result');
            const resetBtn = document.getElementById('reset');
            const backToModeBtn = document.getElementById('back-to-mode');
            
            // Two player same device elements
            const player1ScoreEl = document.getElementById('player1-score');
            const player2ScoreEl = document.getElementById('player2-score');
            const player1ChoiceSameEl = document.getElementById('player1-choice-same');
            const player2ChoiceSameEl = document.getElementById('player2-choice-same');
            const twoPlayerSameResultEl = document.getElementById('two-player-same-result');
            const resetSameBtn = document.getElementById('reset-same');
            const backToModeSameBtn = document.getElementById('back-to-mode-same');
            const playerTurnSameEl = document.getElementById('player-turn-same');
            const revealSection = document.getElementById('reveal-section');
            const revealBtn = document.getElementById('reveal-btn');
            
            // Two player different devices elements
            const createRoomBtn = document.getElementById('create-room-btn');
            const joinRoomBtn = document.getElementById('join-room-btn');
            const roomCodeInput = document.getElementById('room-code-input');
            const roomInfo = document.getElementById('room-info');
            const roomCodeDisplay = document.getElementById('room-code-display');
            const waitingMessage = document.getElementById('waiting-message');
            const gameScoreBoard = document.getElementById('game-score-board');
            const playerTurnDiffEl = document.getElementById('player-turn-diff');
            const gameChoices = document.getElementById('game-choices');
            const gameVs = document.getElementById('game-vs');
            const twoPlayerDiffResultEl = document.getElementById('two-player-diff-result');
            const resetDiffBtn = document.getElementById('reset-diff');
            const backToModeDiffBtn = document.getElementById('back-to-mode-diff');
            const player1ScoreDiffEl = document.getElementById('player1-score-diff');
            const player2ScoreDiffEl = document.getElementById('player2-score-diff');
            const player1ChoiceDiffEl = document.getElementById('player1-choice-diff');
            const player2ChoiceDiffEl = document.getElementById('player2-choice-diff');
            
            // All choices
            const choices = document.querySelectorAll('.choice');
            
            // Game state
            let gameMode = 'computer';
            let playerScore = 0;
            let computerScore = 0;
            let player1Score = 0;
            let player2Score = 0;
            let player1ScoreDiff = 0;
            let player2ScoreDiff = 0;
            let gameActive = true;
            let currentPlayer = 1;
            let player1Choice = null;
            let player2Choice = null;
            let choicesMade = 0;
            
            // For different devices mode
            let roomCode = null;
            let playerRole = null; // 'player1' or 'player2'
            let opponentConnected = false;
            
            // Choices with emojis
            const choiceMap = {
                rock: '✊',
                paper: '✋',
                scissors: '✌️'
            };
            
            // Mode selection
            modeButtons.forEach(button => {
                button.addEventListener('click', () => {
                    const mode = button.getAttribute('data-mode');
                    switchMode(mode);
                    
                    // Update active button
                    modeButtons.forEach(btn => btn.classList.remove('active'));
                    button.classList.add('active');
                });
            });
            
            function switchMode(mode) {
                gameMode = mode;
                
                // Hide all game areas
                gameAreas.forEach(area => area.classList.remove('active'));
                
                // Show selected game area
                document.getElementById(`${mode}-mode`).classList.add('active');
                
                // Reset game state
                resetGame();
            }
            
            // Computer mode game logic
            function playComputerMode(playerChoice) {
                if (!gameActive) return;
                
                // Computer makes a random choice
                const choices = ['rock', 'paper', 'scissors'];
                const computerChoice = choices[Math.floor(Math.random() * 3)];
                
                // Update UI with choices
                playerChoiceEl.textContent = choiceMap[playerChoice];
                computerChoiceEl.textContent = choiceMap[computerChoice];
                
                // Determine winner
                let result = '';
                
                if (playerChoice === computerChoice) {
                    result = "It's a tie!";
                } else if (
                    (playerChoice === 'rock' && computerChoice === 'scissors') ||
                    (playerChoice === 'paper' && computerChoice === 'rock') ||
                    (playerChoice === 'scissors' && computerChoice === 'paper')
                ) {
                    result = "You win!";
                    playerScore++;
                    playerScoreEl.textContent = playerScore;
                    playerChoiceEl.classList.add('winner');
                    setTimeout(() => playerChoiceEl.classList.remove('winner'), 500);
                } else {
                    result = "Computer wins!";
                    computerScore++;
                    computerScoreEl.textContent = computerScore;
                    computerChoiceEl.classList.add('winner');
                    setTimeout(() => computerChoiceEl.classList.remove('winner'), 500);
                }
                
                // Update result text
                resultEl.textContent = result;
                
                // Check for game end
                if (playerScore === 5 || computerScore === 5) {
                    gameActive = false;
                    if (playerScore === 5) {
                        resultEl.textContent = "Congratulations! You won the game!";
                    } else {
                        resultEl.textContent = "Game over! Computer won the game!";
                    }
                }
            }
            
            // Two player same device game logic
            function playTwoPlayerSameMode(playerChoice) {
                if (!gameActive) return;
                
                // Mark the choice as selected
                document.querySelectorAll('.choice').forEach(choice => {
                    choice.classList.remove('selected');
                });
                event.target.classList.add('selected');
                
                if (currentPlayer === 1) {
                    player1Choice = playerChoice;
                    playerTurnSameEl.textContent = "Pass the device to Player 2";
                    playerTurnSameEl.className = "player-turn player2";
                    currentPlayer = 2;
                    choicesMade++;
                } else {
                    player2Choice = playerChoice;
                    playerTurnSameEl.textContent = "Both players have chosen!";
                    playerTurnSameEl.className = "player-turn";
                    choicesMade++;
                    
                    // Show the reveal button
                    revealSection.classList.remove('hidden');
                }
                
                // If both players have made their choices, wait for reveal
                if (choicesMade < 2) {
                    twoPlayerSameResultEl.textContent = `Player ${currentPlayer}, make your move!`;
                }
            }
            
            // Reveal choices and determine winner for same device mode
            function revealChoicesSame() {
                // Update UI with choices
                player1ChoiceSameEl.textContent = choiceMap[player1Choice];
                player2ChoiceSameEl.textContent = choiceMap[player2Choice];
                
                // Determine winner
                let result = '';
                
                if (player1Choice === player2Choice) {
                    result = "It's a tie!";
                } else if (
                    (player1Choice === 'rock' && player2Choice === 'scissors') ||
                    (player1Choice === 'paper' && player2Choice === 'rock') ||
                    (player1Choice === 'scissors' && player2Choice === 'paper')
                ) {
                    result = "Player 1 wins this round!";
                    player1Score++;
                    player1ScoreEl.textContent = player1Score;
                    player1ChoiceSameEl.classList.add('winner');
                    setTimeout(() => player1ChoiceSameEl.classList.remove('winner'), 500);
                } else {
                    result = "Player 2 wins this round!";
                    player2Score++;
                    player2ScoreEl.textContent = player2Score;
                    player2ChoiceSameEl.classList.add('winner');
                    setTimeout(() => player2ChoiceSameEl.classList.remove('winner'), 500);
                }
                
                // Update result text
                twoPlayerSameResultEl.textContent = result;
                
                // Reset for next round
                currentPlayer = 1;
                choicesMade = 0;
                playerTurnSameEl.textContent = "Player 1's Turn - Choose your move!";
                playerTurnSameEl.className = "player-turn player1";
                revealSection.classList.add('hidden');
                
                // Clear selection
                document.querySelectorAll('.choice').forEach(choice => {
                    choice.classList.remove('selected');
                });
                
                // Check for game end
                if (player1Score === 5 || player2Score === 5) {
                    gameActive = false;
                    if (player1Score === 5) {
                        twoPlayerSameResultEl.textContent = "Game Over! Player 1 wins the game!";
                    } else {
                        twoPlayerSameResultEl.textContent = "Game Over! Player 2 wins the game!";
                    }
                }
            }
            
            // Two player different devices mode logic
            function createRoom() {
                // Generate a random room code
                roomCode = Math.random().toString(36).substring(2, 6).toUpperCase();
                roomCodeDisplay.textContent = roomCode;
                
                // Show room info
                document.getElementById('create-room-section').classList.add('hidden');
                document.getElementById('join-room-section').classList.add('hidden');
                roomInfo.classList.remove('hidden');
                
                // Set player role
                playerRole = 'player1';
                waitingMessage.textContent = "Waiting for Player 2 to join... Share the room code!";
                
                // Simulate opponent joining after 3 seconds (for demo)
                setTimeout(() => {
                    opponentConnected = true;
                    waitingMessage.textContent = "Player 2 has joined! Starting game...";
                    
                    // Show game UI after a short delay
                    setTimeout(() => {
                        roomInfo.classList.add('hidden');
                        gameScoreBoard.classList.remove('hidden');
                        playerTurnDiffEl.classList.remove('hidden');
                        gameChoices.classList.remove('hidden');
                        gameVs.classList.remove('hidden');
                        twoPlayerDiffResultEl.classList.remove('hidden');
                        gameControls.classList.remove('hidden');
                        
                        playerTurnDiffEl.textContent = "Your Turn (Player 1)";
                        twoPlayerDiffResultEl.textContent = "Make your move!";
                    }, 1500);
                }, 3000);
            }
            
            function joinRoom() {
                const code = roomCodeInput.value.trim().toUpperCase();
                if (code.length !== 4) {
                    alert("Please enter a valid 4-character room code");
                    return;
                }
                
                roomCode = code;
                roomCodeDisplay.textContent = roomCode;
                
                // Show room info
                document.getElementById('create-room-section').classList.add('hidden');
                document.getElementById('join-room-section').classList.add('hidden');
                roomInfo.classList.remove('hidden');
                
                // Set player role
                playerRole = 'player2';
                waitingMessage.textContent = "Joining room...";
                
                // Simulate successful connection after 2 seconds (for demo)
                setTimeout(() => {
                    opponentConnected = true;
                    waitingMessage.textContent = "Connected! Waiting for Player 1...";
                    
                    // Show game UI after a short delay
                    setTimeout(() => {
                        roomInfo.classList.add('hidden');
                        gameScoreBoard.classList.remove('hidden');
                        playerTurnDiffEl.classList.remove('hidden');
                        gameChoices.classList.remove('hidden');
                        gameVs.classList.remove('hidden');
                        twoPlayerDiffResultEl.classList.remove('hidden');
                        gameControls.classList.remove('hidden');
                        
                        playerTurnDiffEl.textContent = "Waiting for Player 1...";
                        twoPlayerDiffResultEl.textContent = "Player 1 is making their move...";
                    }, 1500);
                }, 2000);
            }
            
            function playTwoPlayerDiffMode(playerChoice) {
                if (!gameActive || !opponentConnected) return;
                
                // Update UI with player's choice
                if (playerRole === 'player1') {
                    player1ChoiceDiffEl.textContent = choiceMap[playerChoice];
                    playerTurnDiffEl.textContent = "Waiting for Player 2...";
                    twoPlayerDiffResultEl.textContent = "Player 2 is making their move...";
                } else {
                    player2ChoiceDiffEl.textContent = choiceMap[playerChoice];
                    playerTurnDiffEl.textContent = "Waiting for Player 1...";
                    twoPlayerDiffResultEl.textContent = "Player 1 is making their move...";
                }
                
                // Disable choices while waiting
                gameChoices.querySelectorAll('.choice').forEach(choice => {
                    choice.style.pointerEvents = 'none';
                });
                
                // Simulate opponent making a choice after 2 seconds (for demo)
                setTimeout(() => {
                    // Generate random choice for opponent
                    const choices = ['rock', 'paper', 'scissors'];
                    const opponentChoice = choices[Math.floor(Math.random() * 3)];
                    
                    if (playerRole === 'player1') {
                        player2ChoiceDiffEl.textContent = choiceMap[opponentChoice];
                    } else {
                        player1ChoiceDiffEl.textContent = choiceMap[opponentChoice];
                    }
                    
                    // Determine winner
                    let result = '';
                    let p1Choice = playerRole === 'player1' ? playerChoice : opponentChoice;
                    let p2Choice = playerRole === 'player2' ? playerChoice : opponentChoice;
                    
                    if (p1Choice === p2Choice) {
                        result = "It's a tie!";
                    } else if (
                        (p1Choice === 'rock' && p2Choice === 'scissors') ||
                        (p1Choice === 'paper' && p2Choice === 'rock') ||
                        (p1Choice === 'scissors' && p2Choice === 'paper')
                    ) {
                        if (playerRole === 'player1') {
                            result = "You win this round!";
                            player1ScoreDiff++;
                            player1ScoreDiffEl.textContent = player1ScoreDiff;
                            player1ChoiceDiffEl.classList.add('winner');
                            setTimeout(() => player1ChoiceDiffEl.classList.remove('winner'), 500);
                        } else {
                            result = "Player 1 wins this round!";
                            player1ScoreDiff++;
                            player1ScoreDiffEl.textContent = player1ScoreDiff;
                            player1ChoiceDiffEl.classList.add('winner');
                            setTimeout(() => player1ChoiceDiffEl.classList.remove('winner'), 500);
                        }
                    } else {
                        if (playerRole === 'player2') {
                            result = "You win this round!";
                            player2ScoreDiff++;
                            player2ScoreDiffEl.textContent = player2ScoreDiff;
                            player2ChoiceDiffEl.classList.add('winner');
                            setTimeout(() => player2ChoiceDiffEl.classList.remove('winner'), 500);
                        } else {
                            result = "Player 2 wins this round!";
                            player2ScoreDiff++;
                            player2ScoreDiffEl.textContent = player2ScoreDiff;
                            player2ChoiceDiffEl.classList.add('winner');
                            setTimeout(() => player2ChoiceDiffEl.classList.remove('winner'), 500);
                        }
                    }
                    
                    // Update result text
                    twoPlayerDiffResultEl.textContent = result;
                    
                    // Re-enable choices
                    gameChoices.querySelectorAll('.choice').forEach(choice => {
                        choice.style.pointerEvents = 'auto';
                    });
                    
                    // Update turn indicator
                    playerTurnDiffEl.textContent = "Your Turn";
                    
                    // Check for game end
                    if (player1ScoreDiff === 5 || player2ScoreDiff === 5) {
                        gameActive = false;
                        if (player1ScoreDiff === 5) {
                            twoPlayerDiffResultEl.textContent = playerRole === 'player1' 
                                ? "Congratulations! You won the game!" 
                                : "Game Over! Player 1 wins the game!";
                        } else {
                            twoPlayerDiffResultEl.textContent = playerRole === 'player2' 
                                ? "Congratulations! You won the game!" 
                                : "Game Over! Player 2 wins the game!";
                        }
                    }
                }, 2000);
            }
            
            // Event listeners for player choices
            choices.forEach(choice => {
                choice.addEventListener('click', () => {
                    if (gameActive) {
                        const playerChoice = choice.getAttribute('data-choice');
                        
                        if (gameMode === 'computer') {
                            playComputerMode(playerChoice);
                        } else if (gameMode === 'two-player-same') {
                            playTwoPlayerSameMode(playerChoice);
                        } else if (gameMode === 'two-player-different') {
                            playTwoPlayerDiffMode(playerChoice);
                        }
                    }
                });
            });
            
            // Reveal button for two-player same device mode
            revealBtn.addEventListener('click', revealChoicesSame);
            
            // Room creation and joining
            createRoomBtn.addEventListener('click', createRoom);
            joinRoomBtn.addEventListener('click', joinRoom);
            
            // Reset game function
            function resetGame() {
                if (gameMode === 'computer') {
                    playerScore = 0;
                    computerScore = 0;
                    playerScoreEl.textContent = '0';
                    computerScoreEl.textContent = '0';
                    playerChoiceEl.textContent = '?';
                    computerChoiceEl.textContent = '?';
                    resultEl.textContent = 'Make your move!';
                } else if (gameMode === 'two-player-same') {
                    player1Score = 0;
                    player2Score = 0;
                    player1ScoreEl.textContent = '0';
                    player2ScoreEl.textContent = '0';
                    player1ChoiceSameEl.textContent = '?';
                    player2ChoiceSameEl.textContent = '?';
                    twoPlayerSameResultEl.textContent = 'Player 1, make your move!';
                    playerTurnSameEl.textContent = "Player 1's Turn - Choose your move!";
                    playerTurnSameEl.className = "player-turn player1";
                    currentPlayer = 1;
                    player1Choice = null;
                    player2Choice = null;
                    choicesMade = 0;
                    revealSection.classList.add('hidden');
                    
                    // Clear selection
                    document.querySelectorAll('.choice').forEach(choice => {
                        choice.classList.remove('selected');
                    });
                } else if (gameMode === 'two-player-different') {
                    player1ScoreDiff = 0;
                    player2ScoreDiff = 0;
                    player1ScoreDiffEl.textContent = '0';
                    player2ScoreDiffEl.textContent = '0';
                    player1ChoiceDiffEl.textContent = '?';
                    player2ChoiceDiffEl.textContent = '?';
                    twoPlayerDiffResultEl.textContent = 'Make your move!';
                    playerTurnDiffEl.textContent = "Your Turn";
                    
                    // Re-enable choices
                    gameChoices.querySelectorAll('.choice').forEach(choice => {
                        choice.style.pointerEvents = 'auto';
                    });
                }
                gameActive = true;
            }
            
            // Reset buttons
            resetBtn.addEventListener('click', resetGame);
            resetSameBtn.addEventListener('click', resetGame);
            resetDiffBtn.addEventListener('click', resetGame);
            
            // Back to mode selection buttons
            backToModeBtn.addEventListener('click', () => {
                gameAreas.forEach(area => area.classList.remove('active'));
            });
            
            backToModeSameBtn.addEventListener('click', () => {
                gameAreas.forEach(area => area.classList.remove('active'));
            });
            
            backToModeDiffBtn.addEventListener('click', () => {
                // Reset room state
                roomCode = null;
                playerRole = null;
                opponentConnected = false;
                
                // Show room setup again
                document.getElementById('create-room-section').classList.remove('hidden');
                document.getElementById('join-room-section').classList.remove('hidden');
                roomInfo.classList.add('hidden');
                gameScoreBoard.classList.add('hidden');
                playerTurnDiffEl.classList.add('hidden');
                gameChoices.classList.add('hidden');
                gameVs.classList.add('hidden');
                twoPlayerDiffResultEl.classList.add('hidden');
                gameControls.classList.add('hidden');
                
                gameAreas.forEach(area => area.classList.remove('active'));
            });
        });