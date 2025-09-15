const wordList = [
    { word: "cat", meaning: "A small domesticated carnivorous mammal with soft fur." },
    { word: "sun", meaning: "The star round which the earth orbits." },
    { word: "book", meaning: "A written or printed work consisting of pages glued or sewn together." },
    { word: "tree", meaning: "A woody perennial plant, typically having a single stem or trunk." },
    { word: "happy", meaning: "Feeling or showing pleasure or contentment." },
    { word: "water", meaning: "A colorless, transparent, odorless liquid." },
    { word: "apple", meaning: "A round fruit with firm, white flesh and a green or red skin." },
    { word: "friend", meaning: "A person with whom one has a bond of mutual affection." },
    { word: "planet", meaning: "A celestial body moving in an elliptical orbit round a star." },
    { word: "music", meaning: "Vocal or instrumental sounds combined in such a way as to produce beauty of form, harmony, and expression of emotion." },
    { word: "science", meaning: "The intellectual and practical activity encompassing the systematic study of the structure and behaviour of the physical and natural world." },
    { word: "beautiful", meaning: "Pleasing the senses or mind aesthetically." },
    { word: "knowledge", meaning: "Facts, information, and skills acquired through experience or education." },
    { word: "journey", meaning: "An act of travelling from one place to another." },
    { word: "sincerely", meaning: "In a sincere or genuine way." },
    { word: "language", meaning: "The method of human communication, either spoken or written." },
    { word: "temperature", meaning: "The degree or intensity of heat present in a substance or object." },
    { word: "environment", meaning: "The surroundings or conditions in which a person, animal, or plant lives or operates." },
    { word: "extraordinary", meaning: "Very unusual or remarkable." },
    { word: "technology", meaning: "The application of scientific knowledge for practical purposes." },
    { word: "communication", meaning: "The imparting or exchanging of information or news." },
    { word: "imagination", meaning: "The faculty or action of forming new ideas, or images or concepts of external objects not present to the senses." },
    { word: "opportunity", meaning: "A set of circumstances that makes it possible to do something." },
    { word: "congratulations", meaning: "An expression of praise for an achievement or good wishes on a special occasion." },
    { word: "encyclopedia", meaning: "A book or set of books giving information on many subjects or on many aspects of one subject." },
    { word: "perpendicular", meaning: "At an angle of 90° to a given line, plane, or surface." },
    { word: "photosynthesis", meaning: "The process by which green plants use sunlight to synthesize foods from carbon dioxide and water." },
    { word: "choreography", meaning: "The sequence of steps and movements in dance or figure skating." },
    { word: "entrepreneur", meaning: "A person who sets up a business or businesses, taking on financial risks in the hope of profit." },
    { word: "onomatopoeia", meaning: "The formation of a word from a sound associated with what is named." },
    { word: "conscientious", meaning: "Wishing to do one's work or duty well and thoroughly." },
    { word: "bureaucracy", meaning: "A system of government in which most of the important decisions are taken by state officials rather than by elected representatives." },
    { word: "idiosyncrasy", meaning: "A mode of behaviour or way of thought peculiar to an individual." },
    { word: "maneuver", meaning: "A movement or series of moves requiring skill and care." },
    { word: "ubiquitous", meaning: "Present, appearing, or found everywhere." },
    { word: "anachronism", meaning: "A thing belonging or appropriate to a period other than that in which it exists." },
    { word: "garrulous", meaning: "Excessively talkative, especially on trivial matters." },
    { word: "magnanimous", meaning: "Very generous or forgiving, especially towards a rival or someone less powerful than oneself." },
    { word: "prestidigitation", meaning: "Magic tricks performed as entertainment." },
    { word: "sesquipedalian", meaning: "Characterized by long words; long-winded." },
    { word: "quintessential", meaning: "Representing the most perfect or typical example of a quality or class." },
    { word: "vicissitude", meaning: "A change of circumstances or fortune, typically one that is unwelcome or unpleasant." },
    { word: "effervescent", meaning: "Giving off bubbles; fizzy." },
    { word: "juxtaposition", meaning: "The fact of two things being seen or placed close together with contrasting effect." },
    { word: "logorrhea", meaning: "A tendency to extreme talkativeness." },
    { word: "pharaoh", meaning: "A ruler in ancient Egypt." },
    { word: "rhythm", meaning: "A strong, regular repeated pattern of movement or sound." },
    { word: "mischievous", meaning: "Causing or showing a fondness for causing trouble in a playful way." },
    { word: "idiosyncratic", meaning: "Relating to idiosyncrasy; peculiar or individual." },
    { word: "antidisestablishmentarianism", meaning: "Opposition to the disestablishment of the Church of England." },
];

const dom = {
    score: document.getElementById('score'),
    wordCounter: document.getElementById('word-counter'),
    totalWords: document.getElementById('total-words'),
    playWordBtn: document.getElementById('play-word-btn'),
    playMeaningBtn: document.getElementById('play-meaning-btn'),
    spellInput: document.getElementById('spell-input'),
    checkBtn: document.getElementById('check-btn'),
    feedback: document.getElementById('feedback'),
    nextWordBtn: document.getElementById('next-word-btn'),
    loader: document.getElementById('loader'),
    gameOverScreen: document.getElementById('game-over'),
    finalScore: document.getElementById('final-score'),
    totalWordsFinal: document.getElementById('total-words-final'),
    restartBtn: document.getElementById('restart-btn'),
    startScreen: document.getElementById('start-screen'),
    startBtn: document.getElementById('start-btn'),
    gameContent: document.getElementById('game-content'),
    subtitle: document.querySelector('.subtitle'),
};

let currentWordIndex = 0;
let score = 0;
let currentAudio = null;

function loadWord(index) {
    if (index >= wordList.length) {
        showGameOver();
        return;
    }
    
    dom.wordCounter.textContent = index + 1;
    
    dom.spellInput.value = '';
    dom.spellInput.disabled = false;
    dom.spellInput.focus();
    dom.feedback.textContent = '';
    dom.feedback.className = '';
    
    dom.checkBtn.disabled = false;
    dom.playMeaningBtn.disabled = false;
    dom.nextWordBtn.classList.add('hidden');
    
    // Auto-play the word's sound
    playAudio(wordList[index].word);
}

async function playAudio(text, isMeaning = false) {
    if (currentAudio && !currentAudio.paused) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }

    setLoading(true);
    dom.playWordBtn.disabled = true;
    dom.playMeaningBtn.disabled = true;

    try {
        const result = await websim.textToSpeech({ text, voice: "en-female" });
        currentAudio = new Audio(result.url);
        currentAudio.play();
        currentAudio.onended = () => {
            if (!isMeaning) {
                dom.playWordBtn.disabled = false;
            }
            // re-enable meaning button only if it was a meaning request that just finished
            if (isMeaning) {
                dom.playMeaningBtn.disabled = false;
            }
            // word button is re-enabled for both
            dom.playWordBtn.disabled = false;

             if(currentWordIndex < wordList.length && !dom.checkBtn.disabled) {
                dom.playMeaningBtn.disabled = false;
            }
        };
    } catch (error) {
        console.error("Error generating audio:", error);
        dom.feedback.textContent = "Could not play audio. Please try again.";
        dom.feedback.className = 'incorrect';
    } finally {
        setLoading(false);
    }
}

function checkAnswer() {
    const userAnswer = dom.spellInput.value.trim().toLowerCase();
    const currentWord = wordList[currentWordIndex];
    const correctAnswer = currentWord.word.toLowerCase();

    dom.checkBtn.disabled = true;
    dom.spellInput.disabled = true;
    dom.playMeaningBtn.disabled = true;
    dom.nextWordBtn.classList.remove('hidden');
    dom.nextWordBtn.focus();
    
    // Clear feedback before setting new one to re-trigger animation
    dom.feedback.textContent = '';
    dom.feedback.className = '';
    
    // Use requestAnimationFrame to ensure the class change is applied after clearing
    requestAnimationFrame(() => {
        if (userAnswer === correctAnswer) {
            score++;
            dom.score.textContent = score;
            dom.feedback.textContent = `Correct! The word is "${currentWord.word}".`;
            dom.feedback.className = 'correct';
        } else {
            dom.feedback.textContent = `Incorrect. The correct spelling is "${currentWord.word}".`;
            dom.feedback.className = 'incorrect';
        }
    });
}

function nextWord() {
    currentWordIndex++;
    loadWord(currentWordIndex);
}

function showGameOver() {
    dom.gameOverScreen.classList.remove('hidden');
    dom.finalScore.textContent = score;
    dom.subtitle.classList.add('hidden');
    dom.gameContent.classList.add('hidden');
}

function restartGame() {
    score = 0;
    currentWordIndex = 0;
    dom.score.textContent = score;

    dom.gameOverScreen.classList.add('hidden');
    dom.gameContent.classList.remove('hidden');
    dom.subtitle.classList.remove('hidden');
    
    loadWord(currentWordIndex);
}


function setLoading(isLoading) {
    dom.loader.classList.toggle('hidden', !isLoading);
}

function setupEventListeners() {
    dom.playWordBtn.addEventListener('click', () => playAudio(wordList[currentWordIndex].word));
    dom.playMeaningBtn.addEventListener('click', () => playAudio(wordList[currentWordIndex].meaning, true));
    dom.checkBtn.addEventListener('click', checkAnswer);
    dom.spellInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            checkAnswer();
        }
    });
    dom.nextWordBtn.addEventListener('click', nextWord);
    dom.restartBtn.addEventListener('click', restartGame);
}

function startGame() {
    dom.startScreen.classList.add('hidden');
    dom.gameContent.classList.remove('hidden');
    dom.subtitle.classList.remove('hidden');
    loadWord(currentWordIndex);
}

function init() {
    dom.totalWords.textContent = wordList.length;
    dom.totalWordsFinal.textContent = wordList.length;
    setupEventListeners();
    dom.startBtn.addEventListener('click', startGame);
}

init();