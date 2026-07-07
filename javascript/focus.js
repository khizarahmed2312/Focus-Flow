/* ==========================================
   VARIABLES
========================================== */

let timer;
let isRunning = false;

let focusDuration =
    parseInt(localStorage.getItem("focusDuration")) || 25;

let breakDuration =
    parseInt(localStorage.getItem("breakDuration")) || 5;

let totalSeconds =
    focusDuration * 60;

let remainingSeconds =
    totalSeconds;

/* ==========================================
   ELEMENTS
========================================== */

const timerDisplay =
    document.getElementById("timerDisplay");

const progressFill =
    document.getElementById("progressFill");

const motivationMessage =
    document.getElementById("motivationMessage");

const remainingMessage =
    document.getElementById("remainingMessage");

const coachMessage =
    document.getElementById("coachMessage");

const ambientPlayer =
    document.getElementById("ambientPlayer");

const historyContainer =
    document.getElementById("sessionHistory");

/* ==========================================
   MOTIVATION QUOTES
========================================== */

const quotes = [

    "Focus beats talent when talent doesn't focus.",

    "Small progress is still progress.",

    "Stay consistent. Great things take time.",

    "Discipline creates freedom.",

    "Your future self will thank you.",

    "Keep going. You're building momentum.",

    "One session at a time."

];

/* ==========================================
   AI COACH
========================================== */

const coachTips = [

    "Complete your hardest task first.",

    "Remove distractions before starting.",

    "Consistency beats intensity.",

    "Take short breaks, not long ones.",

    "Your best productivity comes from focus.",

    "Done is better than perfect."

];

/* ==========================================
   DISPLAY
========================================== */

function updateDisplay() {

    const minutes =
        Math.floor(remainingSeconds / 60);

    const seconds =
        remainingSeconds % 60;

    timerDisplay.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    updateProgress();
    updateRemainingMessage();
}

/* ==========================================
   PROGRESS
========================================== */

function updateProgress() {

    const progress =
        ((totalSeconds - remainingSeconds) / totalSeconds) * 100;

    progressFill.style.width =
        progress + "%";
}

/* ==========================================
   MOTIVATION
========================================== */

function randomQuote() {

    motivationMessage.textContent =
        quotes[Math.floor(Math.random() * quotes.length)];
}

/* ==========================================
   AI COACH
========================================== */

function rotateCoach() {

    coachMessage.textContent =
        coachTips[Math.floor(Math.random() * coachTips.length)];
}

setInterval(rotateCoach, 10000);

/* ==========================================
   REMAINING TIME MESSAGES
========================================== */

function updateRemainingMessage() {

    const mins =
        Math.floor(remainingSeconds / 60);

    if (mins > 20) {

        remainingMessage.textContent =
            "Great start. Stay locked in.";

    }

    else if (mins > 15) {

        remainingMessage.textContent =
            "You're making progress.";

    }

    else if (mins > 10) {

        remainingMessage.textContent =
            "Keep the momentum going.";

    }

    else if (mins > 5) {

        remainingMessage.textContent =
            "Halfway there. Stay focused.";

    }

    else if (mins > 1) {

        remainingMessage.textContent =
            "Only a few minutes left. Finish strong.";

    }

    else {

        remainingMessage.textContent =
            "Final push. You've got this.";

    }
}

/* ==========================================
   START TIMER
========================================== */

function startTimer() {

    if (isRunning) return;

    isRunning = true;

    randomQuote();

    timer = setInterval(() => {

        remainingSeconds--;

        updateDisplay();

        if (remainingSeconds <= 0) {

            clearInterval(timer);

            isRunning = false;

            completeSession();

        }

    }, 1000);
}

/* ==========================================
   PAUSE
========================================== */

function pauseTimer() {

    clearInterval(timer);

    isRunning = false;
}

/* ==========================================
   RESET
========================================== */

function resetTimer() {

    clearInterval(timer);

    isRunning = false;

    remainingSeconds =
        totalSeconds;

    updateDisplay();
}

/* ==========================================
   COMPLETE SESSION
========================================== */

function completeSession() {

    alert("🎉 Focus Session Completed!");

    let sessions =
        JSON.parse(localStorage.getItem("focusSessions")) || [];

    sessions.push({

        date: new Date().toLocaleString(),

        duration: focusDuration

    });

    localStorage.setItem(
        "focusSessions",
        JSON.stringify(sessions)
    );

    updateStats();
    renderHistory();

    resetTimer();
}

/* ==========================================
   SETTINGS
========================================== */

function saveSettings() {

    focusDuration =
        parseInt(
            document.getElementById("focusDuration").value
        );

    breakDuration =
        parseInt(
            document.getElementById("breakDuration").value
        );

    localStorage.setItem(
        "focusDuration",
        focusDuration
    );

    localStorage.setItem(
        "breakDuration",
        breakDuration
    );

    totalSeconds =
        focusDuration * 60;

    remainingSeconds =
        totalSeconds;

    updateDisplay();

    alert("Settings Saved");
}

/* ==========================================
   HISTORY
========================================== */

function renderHistory() {

    let sessions =
        JSON.parse(localStorage.getItem("focusSessions")) || [];

    if (sessions.length === 0) {

        historyContainer.innerHTML = `

        <div class="empty-state">

            <div class="empty-icon">
                ⏱
            </div>

            <h3>No Sessions Yet</h3>

            <p>
                Complete your first focus session.
            </p>

        </div>

        `;

        return;
    }

    historyContainer.innerHTML = "";

    sessions.reverse().forEach(session => {

        historyContainer.innerHTML += `

        <div class="achievement">

            <strong>${session.duration} min Session</strong>

            <br>

            <small>${session.date}</small>

        </div>

        `;

    });
}

/* ==========================================
   STATS
========================================== */

function updateStats() {

    let sessions =
        JSON.parse(localStorage.getItem("focusSessions")) || [];

    const total =
        sessions.length;

    document.getElementById("goalProgress")
        .textContent =
        `${total}/4`;

    const score =
        Math.min(100, total * 10);

    document.getElementById("focusScore")
        .textContent =
        score;

    document.getElementById("streakValue")
        .textContent =
        total;
}

/* ==========================================
   SOUNDS
========================================== */

/* ==========================================
   SOUNDS + MUSIC PLAYER
========================================== */

const sounds = [
    "rain",
    "ocean",
    "forest",
    "cafe",
    "lofi"
];

let currentSoundIndex = 0;
let isSoundPlaying = false;

const soundButtons =
    document.querySelectorAll(".sound-btn");

const playPauseBtn =
    document.getElementById("playPauseSound");

const prevBtn =
    document.getElementById("prevSound");

const nextBtn =
    document.getElementById("nextSound");

const volumeSlider =
    document.getElementById("volumeSlider");

function loadSound(index){

    currentSoundIndex = index;

    const sound = 
        sounds[index];

        
        document
.querySelectorAll(".sound-btn")
.forEach(btn =>
    btn.classList.remove("active")
);

document
.querySelector(`[data-sound="${sound}"]`)
?.classList.add("active");

    ambientPlayer.src =
        `assets/sounds/${sound}.mp3`;

    ambientPlayer.play();

    isSoundPlaying = true;

    if(playPauseBtn)
        playPauseBtn.textContent = "⏸";

    const title =
        document.querySelector(".music-title");

    if(title){

        title.textContent =
            sound.charAt(0).toUpperCase() +
            sound.slice(1);
    }

    document.getElementById("nowPlaying")
        .textContent =
        `Now Playing: ${sound}`;
}

soundButtons.forEach(button => {

    button.addEventListener("click", () => {

        const sound =
            button.dataset.sound;

        if(!sound){

            ambientPlayer.pause();

            isSoundPlaying = false;

            if(playPauseBtn)
                playPauseBtn.textContent = "▶";

            document.getElementById("nowPlaying")
                .textContent =
                "No sound playing";

            return;
        }

        loadSound(
            sounds.indexOf(sound)
        );

    });

});

if(playPauseBtn){

    playPauseBtn.addEventListener("click",()=>{

        if(!ambientPlayer.src)
            return;

        if(isSoundPlaying){

            ambientPlayer.pause();

            playPauseBtn.textContent = "▶";

            isSoundPlaying = false;
        }

        else{

            ambientPlayer.play();

            playPauseBtn.textContent = "⏸";

            isSoundPlaying = true;
        }

    });

}

if(nextBtn){

    nextBtn.addEventListener("click",()=>{

        currentSoundIndex++;

        if(currentSoundIndex >= sounds.length)
            currentSoundIndex = 0;

        loadSound(currentSoundIndex);

    });

}

if(prevBtn){

    prevBtn.addEventListener("click",()=>{

        currentSoundIndex--;

        if(currentSoundIndex < 0)
            currentSoundIndex = sounds.length - 1;

        loadSound(currentSoundIndex);

    });

}

if(volumeSlider){

    volumeSlider.addEventListener("input",(e)=>{

        ambientPlayer.volume =
            e.target.value / 100;

    });

}


/* ==========================================
   EVENTS
========================================== */

document
    .getElementById("startBtn")
    .addEventListener("click", startTimer);

document
    .getElementById("pauseBtn")
    .addEventListener("click", pauseTimer);

document
    .getElementById("resetBtn")
    .addEventListener("click", resetTimer);

document
    .getElementById("saveSettingsBtn")
    .addEventListener("click", saveSettings);

/* ==========================================
   INIT
========================================== */

document.getElementById("focusDuration").value =
    focusDuration;

document.getElementById("breakDuration").value =
    breakDuration;

updateDisplay();
updateStats();
renderHistory();
rotateCoach();