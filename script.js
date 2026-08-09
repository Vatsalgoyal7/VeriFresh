// Stopwatch variables
let startTime;
let elapsedTime = 0;
let timerInterval;
let isRunning = false;
let lapCount = 0;
let laps = [];

// DOM elements
const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const lapsList = document.getElementById('lapsList');

// Format time to HH:MM:SS.ms
function formatTime(time) {
    const hours = Math.floor(time / 3600000);
    const minutes = Math.floor((time % 3600000) / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const milliseconds = Math.floor((time % 1000) / 10);

    const padHours = hours.toString().padStart(2, '0');
    const padMinutes = minutes.toString().padStart(2, '0');
    const padSeconds = seconds.toString().padStart(2, '0');
    const padMilliseconds = milliseconds.toString().padStart(2, '0');

    return `${padHours}:${padMinutes}:${padSeconds}.${padMilliseconds}`;
}

// Update the display
function updateDisplay() {
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime;
    display.textContent = formatTime(elapsedTime);
}

// Start the stopwatch
function startStopwatch() {
    if (!isRunning) {
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(updateDisplay, 10);
        isRunning = true;
        
        startBtn.disabled = true;
        pauseBtn.disabled = false;
        lapBtn.disabled = false;
    }
}

// Pause the stopwatch
function pauseStopwatch() {
    if (isRunning) {
        clearInterval(timerInterval);
        isRunning = false;
        
        startBtn.disabled = false;
        pauseBtn.disabled = true;
        lapBtn.disabled = true;
    }
}

// Reset the stopwatch
function resetStopwatch() {
    clearInterval(timerInterval);
    isRunning = false;
    elapsedTime = 0;
    lapCount = 0;
    laps = [];
    
    display.textContent = '00:00:00.00';
    lapsList.innerHTML = '<p class="no-laps">No lap times recorded</p>';
    
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    lapBtn.disabled = true;
}

// Record a lap time
function recordLap() {
    if (isRunning) {
        lapCount++;
        const currentLapTime = elapsedTime;
        const previousLapTime = laps.length > 0 ? laps[laps.length - 1].totalTime : 0;
        const lapDifference = currentLapTime - previousLapTime;
        
        const lapData = {
            lapNumber: lapCount,
            totalTime: currentLapTime,
            lapTime: lapDifference
        };
        
        laps.push(lapData);
        displayLap(lapData);
    }
}

// Display a lap time
function displayLap(lapData) {
    // Remove "no laps" message if it exists
    const noLapsMessage = lapsList.querySelector('.no-laps');
    if (noLapsMessage) {
        noLapsMessage.remove();
    }
    
    const lapItem = document.createElement('div');
    lapItem.className = 'lap-item';
    
    const lapNumber = document.createElement('span');
    lapNumber.className = 'lap-number';
    lapNumber.textContent = `Lap ${lapData.lapNumber}`;
    
    const lapTime = document.createElement('span');
    lapTime.className = 'lap-time';
    lapTime.textContent = formatTime(lapData.lapTime);
    
    const lapDifference = document.createElement('span');
    lapDifference.className = 'lap-difference';
    lapDifference.textContent = `(+${formatTime(lapData.totalTime)})`;
    
    lapItem.appendChild(lapNumber);
    lapItem.appendChild(lapTime);
    lapItem.appendChild(lapDifference);
    
    // Add new lap at the top of the list
    lapsList.insertBefore(lapItem, lapsList.firstChild);
}

// Event listeners
startBtn.addEventListener('click', startStopwatch);
pauseBtn.addEventListener('click', pauseStopwatch);
resetBtn.addEventListener('click', resetStopwatch);
lapBtn.addEventListener('click', recordLap);

// Initialize button states
pauseBtn.disabled = true;
lapBtn.disabled = true;

// Add initial "no laps" message
lapsList.innerHTML = '<p class="no-laps">No lap times recorded</p>';
