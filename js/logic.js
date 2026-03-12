const tiles = document.querySelectorAll('.tile');
        const startBtn = document.getElementById('startBtn');
        const resetBtn = document.getElementById('resetBtn');
        const scoreDisplay = document.getElementById('score');
        const messageDisplay = document.getElementById('message');

        let sequence = [];
        let playerSequence = [];
        let level = 0;
        let isPlaying = false;
        let isShowingSequence = false;

        const sounds = {
            verde: 329.63,
            rojo: 261.63,
            azul: 392.00,
            amarillo: 440.00,
            error: 200
        };

        const audioContext = new (window.AudioContext || window.webkitAudioContext)();

        function playSound(frequency, duration = 300) {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.frequency.value = frequency;
            oscillator.type = 'sine';

            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration / 1000);

            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + duration / 1000);
        }

        function activateTile(color) {
            const tile = document.querySelector(`[data-color="${color}"]`);
            tile.classList.add('active');
            playSound(sounds[color]);

            setTimeout(() => {
                tile.classList.remove('active');
            }, 300);
        }

        function nextLevel() {
            level++;
            scoreDisplay.textContent = level;
            const colors = ['verde', 'rojo', 'azul', 'amarillo'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            sequence.push(randomColor);
            playerSequence = [];
            showSequence();
        }

        async function showSequence() {
            isShowingSequence = true;
            messageDisplay.textContent = '¡Observa el patrón!';
            messageDisplay.className = '';

            for (let i = 0; i < sequence.length; i++) {
                await new Promise(resolve => setTimeout(resolve, 500));
                activateTile(sequence[i]);
            }

            await new Promise(resolve => setTimeout(resolve, 500));
            isShowingSequence = false;
            messageDisplay.textContent = '¡Tu turno!';
        }

        function checkSequence() {
            const currentIndex = playerSequence.length - 1;

            if (playerSequence[currentIndex] !== sequence[currentIndex]) {
                playSound(sounds.error, 500);
                alert('¡Fallaste! El patrón era incorrecto. Intenta de nuevo.');
                messageDisplay.textContent = '¡Juego terminado! Presiona Iniciar para jugar de nuevo.';
                messageDisplay.className = 'error';
                resetGame();
                return;
            }

            if (playerSequence.length === sequence.length) {
                messageDisplay.textContent = '¡Correcto! Siguiente nivel...';
                messageDisplay.className = 'success';
                setTimeout(() => {
                    nextLevel();
                }, 1000);
            }
        }

        function resetGame() {
            sequence = [];
            playerSequence = [];
            level = 0;
            isPlaying = false;
            scoreDisplay.textContent = 0;
            startBtn.disabled = false;
        }

        tiles.forEach(tile => {
            tile.addEventListener('click', () => {
                if (!isPlaying || isShowingSequence) return;

                const color = tile.dataset.color;
                playerSequence.push(color);
                activateTile(color);
                checkSequence();
            });
        });

        startBtn.addEventListener('click', () => {
            if (isPlaying) return;
            isPlaying = true;
            startBtn.disabled = true;
            messageDisplay.textContent = '¡Comencemos!';
            messageDisplay.className = '';
            setTimeout(() => {
                nextLevel();
            }, 500);
        });

        resetBtn.addEventListener('click', () => {
            if (isPlaying) {
                const confirmReset = confirm('¿Estás seguro de que quieres reiniciar el juego?');
                if (!confirmReset) return;
            }
            resetGame();
            messageDisplay.textContent = 'Juego reiniciado. ¡Presiona Iniciar!';
            messageDisplay.className = '';
        });