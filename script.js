
// =========================================
// 01. ПАРАМЕТРЫ АВТОРИЗАЦИИ
// =========================================

const CORRECT_CODE_WORD = "ТУРБУЛЕНТНОСТЬ";
const CORRECT_PASSWORD = "40729";


// =========================================
// 02. ЭЛЕМЕНТЫ ИНТЕРФЕЙСА
// =========================================

const authForm = document.getElementById("auth-form");
const codeWordInput = document.getElementById("code-word");
const passwordInput = document.getElementById("password");

const authError = document.getElementById("auth-error");
const authScreen = document.getElementById("auth-screen");
const audioScreen = document.getElementById("audio-screen");


// =========================================
// 03. ОГРАНИЧЕНИЕ ВВОДА ПАРОЛЯ
// =========================================

passwordInput.addEventListener("input", () => {

    passwordInput.value = passwordInput.value
        .replace(/[^0-9]/g, "")
        .slice(0, 5);

});


// =========================================
// 04. СКРЫТИЕ ОШИБКИ ПРИ ПОВТОРНОМ ВВОДЕ
// =========================================

codeWordInput.addEventListener("input", () => {
    authError.hidden = true;
});

passwordInput.addEventListener("input", () => {
    authError.hidden = true;
});


// =========================================
// 05. ПРОВЕРКА АВТОРИЗАЦИИ
// =========================================

authForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const codeWord = codeWordInput.value
        .trim()
        .toUpperCase();

    const password = passwordInput.value.trim();

    const isAuthorized =
        codeWord === CORRECT_CODE_WORD &&
        password === CORRECT_PASSWORD;

    if (isAuthorized) {

        authError.hidden = true;

        openAudioScreen();

    } else {

        authError.hidden = false;

    }

});


// =========================================
// 06. ПЕРЕХОД К ВОССТАНОВЛЕНИЮ СИГНАЛА
// =========================================

function openAudioScreen() {

    authScreen.hidden = true;
    audioScreen.hidden = false;

    document.title = "PROTOCOL 25.0 | Signal Recovery";

    window.scrollTo(0, 0);

    requestAnimationFrame(() => {

        drawPlaceholderWaveform();

    });

}

// =========================================
// 07. НАСТРОЙКИ АУДИОМОДУЛЯ
// =========================================

const DEFAULT_AUDIO_SETTINGS = {
    speed: 1,
    pitch: 0,
    direction: "forward",
    channel: "both",
    filter: "none",
    noise: 0,
    gain: 0
};

const audioSettings = {
    ...DEFAULT_AUDIO_SETTINGS
};


// =========================================
// 08. ЭЛЕМЕНТЫ АУДИОМОДУЛЯ
// =========================================

const speedInput = document.getElementById("speed");
const pitchInput = document.getElementById("pitch");
const noiseInput = document.getElementById("noise");
const gainInput = document.getElementById("gain");

const speedValue = document.getElementById("speed-value");
const pitchValue = document.getElementById("pitch-value");
const noiseValue = document.getElementById("noise-value");
const gainValue = document.getElementById("gain-value");

const directionControl =
    document.getElementById("direction-control");

const channelControl =
    document.getElementById("channel-control");

const frequencyFilter =
    document.getElementById("frequency-filter");

const resetButton =
    document.getElementById("reset-button");

const waveformCanvas =
    document.getElementById("waveform");


// =========================================
// 09. ФОРМАТИРОВАНИЕ ЧИСЛОВЫХ ЗНАЧЕНИЙ
// =========================================

function formatSignedNumber(value) {

    return value > 0
        ? `+${value}`
        : `${value}`;

}


// =========================================
// 10. ОБНОВЛЕНИЕ ИНТЕРФЕЙСА
// =========================================

function updateAudioInterface() {

    speedInput.value = audioSettings.speed;
    pitchInput.value = audioSettings.pitch;
    noiseInput.value = audioSettings.noise;
    gainInput.value = audioSettings.gain;

    speedValue.textContent =
        `${audioSettings.speed.toFixed(2)}×`;

    pitchValue.textContent =
        `${formatSignedNumber(audioSettings.pitch)} st`;

    noiseValue.textContent =
        `${audioSettings.noise}%`;

    gainValue.textContent =
        `${formatSignedNumber(audioSettings.gain)} dB`;

    frequencyFilter.value = audioSettings.filter;

    updateSegmentedControl(
        directionControl,
        audioSettings.direction
    );

    updateSegmentedControl(
        channelControl,
        audioSettings.channel
    );

}


// =========================================
// 11. ОБРАБОТКА ПОЛЗУНКОВ
// =========================================

speedInput.addEventListener("input", () => {

    audioSettings.speed = Number(speedInput.value);

    updateAudioInterface();

});


pitchInput.addEventListener("input", () => {

    audioSettings.pitch = Number(pitchInput.value);

    updateAudioInterface();

});


noiseInput.addEventListener("input", () => {

    audioSettings.noise = Number(noiseInput.value);

    updateAudioInterface();

});


gainInput.addEventListener("input", () => {

    audioSettings.gain = Number(gainInput.value);

    updateAudioInterface();

});


// =========================================
// 12. ПЕРЕКЛЮЧАТЕЛИ
// =========================================

function updateSegmentedControl(container, value) {

    const buttons = container.querySelectorAll(".segment");

    buttons.forEach(button => {

        const isActive = button.dataset.value === value;

        button.classList.toggle("active", isActive);

        button.setAttribute(
            "aria-pressed",
            String(isActive)
        );

    });

}


function initializeSegmentedControl(container, setting) {

    const buttons = container.querySelectorAll(".segment");

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            audioSettings[setting] = button.dataset.value;

            updateAudioInterface();

        });

    });

}


initializeSegmentedControl(
    directionControl,
    "direction"
);

initializeSegmentedControl(
    channelControl,
    "channel"
);


// =========================================
// 13. ЧАСТОТНЫЙ ФИЛЬТР
// =========================================

frequencyFilter.addEventListener("change", () => {

    audioSettings.filter = frequencyFilter.value;

    updateAudioInterface();

});


// =========================================
// 14. СБРОС ПАРАМЕТРОВ
// =========================================

resetButton.addEventListener("click", () => {

    Object.assign(
        audioSettings,
        DEFAULT_AUDIO_SETTINGS
    );

    updateAudioInterface();

});


// =========================================
// 15. ВИЗУАЛИЗАЦИЯ АУДИОСИГНАЛА
// =========================================

function drawPlaceholderWaveform() {

    if (audioScreen.hidden) {
        return;
    }

    const canvas = waveformCanvas;
    const ctx = canvas.getContext("2d");

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    if (!width || !height) {
        return;
    }

    const ratio = window.devicePixelRatio || 1;

    const w = Math.round(width * ratio);
    const h = Math.round(height * ratio);

    if (canvas.width !== w || canvas.height !== h) {

        canvas.width = w;
        canvas.height = h;

    }

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    ctx.clearRect(0, 0, width, height);

    // Координатная сетка

    ctx.strokeStyle = "#34373D";
    ctx.lineWidth = 0.5;

    ctx.beginPath();

    for (let x = 0; x <= width; x += 20) {

        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);

    }

    for (let y = 0; y <= height; y += 20) {

        ctx.moveTo(0, y);
        ctx.lineTo(width, y);

    }

    ctx.stroke();

    // Получение реального аудиосигнала

    if (isPlaying && analyserNode) {

        analyserNode.getFloatTimeDomainData(
            waveformSamples
        );

    }

    // Отрисовка звуковой волны

    ctx.strokeStyle = "#9297A1";
    ctx.lineWidth = 1.2;

    ctx.beginPath();

    if (
        waveformSamples &&
        (isPlaying || waveformFrozen)
    ) {

        for (
            let i = 0;
            i < waveformSamples.length;
            i++
        ) {

            const x =
                i / (waveformSamples.length - 1) *
                width;

            const amplitude = Math.max(
                -1,
                Math.min(1, waveformSamples[i])
            );

            const y =
                height / 2 -
                amplitude * height * 0.45;

            if (i === 0) {

                ctx.moveTo(x, y);

            } else {

                ctx.lineTo(x, y);

            }

        }

    } else {

        ctx.moveTo(0, height / 2);
        ctx.lineTo(width, height / 2);

    }

    ctx.stroke();

}


// =========================================
// 16. АДАПТАЦИЯ ВИЗУАЛИЗАЦИИ
// =========================================

window.addEventListener("resize", () => {

    drawPlaceholderWaveform();

});


// =========================================
// 17. ИНИЦИАЛИЗАЦИЯ АУДИОМОДУЛЯ
// =========================================

updateAudioInterface();
// =========================================
// 18. ИНИЦИАЛИЗАЦИЯ WEB AUDIO API
// =========================================

const AUDIO_FILE = "assets/transmission_025.wav";

let audioContext = null;
let analyserNode = null;
let waveformSamples = null;
let waveformFrozen = false;
let audioBuffer = null;
let audioSource = null;
let reversedAudioBuffer = null;
let gainNode = null;
let filterNode = null;
let pitchShiftNode = null;
const PITCH_OFFSET = -5;
const OPTIMAL_NOISE_REDUCTION = 75;
const BASE_NOISE_LEVEL = 0.12;

let noiseSource = null;
let noiseGainNode = null;
let signalGainNode = null;
let generatedNoiseBuffer = null;

let playbackRate = 1;
let playbackStartOffset = 0;

let isPlaying = false;
let startTime = 0;
let pauseOffset = 0;

const playButton = document.getElementById("play-button");
const stopButton = document.getElementById("stop-button");
const restartButton = document.getElementById("restart-button");

const audioProgress = document.getElementById("audio-progress");
const currentTimeLabel = document.getElementById("current-time");
const totalTimeLabel = document.getElementById("total-time");


// =========================================
// 19. ЗАГРУЗКА АУДИОФАЙЛА
// =========================================

async function loadAudio() {

    if (audioBuffer) {
        return;
    }

   if (!audioContext) {

    await Tone.start();

    audioContext = Tone.getContext().rawContext;
    analyserNode = audioContext.createAnalyser();

analyserNode.fftSize = 2048;

waveformSamples = new Float32Array(
    analyserNode.fftSize
);

analyserNode.connect(
    audioContext.destination
);

}

    const response = await fetch(AUDIO_FILE);

    if (!response.ok) {
        throw new Error("Не удалось загрузить аудиофайл");
    }

    const arrayBuffer = await response.arrayBuffer();

    audioBuffer = await audioContext.decodeAudioData(
        arrayBuffer
    );

    totalTimeLabel.textContent = formatTime(
        audioBuffer.duration
    );

    drawPlaceholderWaveform();

}


// =========================================
// 20. ФОРМАТИРОВАНИЕ ВРЕМЕНИ
// =========================================

function formatTime(seconds) {

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return (
        String(minutes).padStart(2, "0") +
        ":" +
        String(remainingSeconds).padStart(2, "0")
    );

}
// =========================================
// 21. ВОСПРОИЗВЕДЕНИЕ АУДИО
// =========================================

async function playAudio() {

    if (isPlaying) {
        return;
    }

    await loadAudio();
    await audioContext.resume();

    if (isPlaying) {
        return;
    }

    if (pauseOffset >= audioBuffer.duration) {
        pauseOffset = 0;
    }

    audioSource = audioContext.createBufferSource();

    audioSource.buffer =
        audioSettings.direction === "reverse"
            ? getReversedAudioBuffer()
            : audioBuffer;

    playbackRate = audioSettings.speed;

    audioSource.playbackRate.value = playbackRate;

    connectAudioSource(audioSource);

    playbackStartOffset = pauseOffset;

    startTime = audioContext.currentTime;

    audioSource.onended = () => {

        if (isPlaying) {

            isPlaying = false;

            audioSource.disconnect();
            audioSource = null;

            if (gainNode) {
                gainNode.disconnect();
                gainNode = null;
            }
            if (filterNode) {
    filterNode.disconnect();
    filterNode = null;
}
disconnectNoiseProcessing();
if (pitchShiftNode) {

    pitchShiftNode.dispose();

    pitchShiftNode = null;

}

            pauseOffset = 0;

waveformFrozen = false;

drawPlaceholderWaveform();

updatePlaybackInterface();

        }

    };

    audioSource.start(0, pauseOffset);

    isPlaying = true;

    updatePlaybackInterface();

}


// =========================================
// 22. ПАУЗА И ОСТАНОВКА
// =========================================

function getCurrentPlaybackPosition() {

    if (!isPlaying || !audioContext) {
        return pauseOffset;
    }

    return Math.min(

        playbackStartOffset +
        (audioContext.currentTime - startTime) *
        playbackRate,

        audioBuffer.duration

    );

}


function pauseAudio() {

    if (!isPlaying) {
        return;
    }

    pauseOffset = getCurrentPlaybackPosition();
    waveformFrozen = true;

    isPlaying = false;

    if (audioSource) {

        audioSource.onended = null;
        audioSource.stop();
        audioSource.disconnect();

        audioSource = null;

    }

    if (gainNode) {

        gainNode.disconnect();
        gainNode = null;

    }
    if (filterNode) {
    filterNode.disconnect();
    filterNode = null;
}
disconnectNoiseProcessing();
if (pitchShiftNode) {

    pitchShiftNode.dispose();

    pitchShiftNode = null;

}

    updatePlaybackInterface();

}


function stopAudio() {

    pauseAudio();

    pauseOffset = 0;

    waveformFrozen = false;

    drawPlaceholderWaveform();

    updatePlaybackInterface();

}

// =========================================
// 23. ОБРАБОТЧИКИ КНОПОК
// =========================================

let playbackBusy = false;

playButton.addEventListener("click", async () => {

    if (playbackBusy) {
        return;
    }

    playbackBusy = true;

    try {

        if (isPlaying) {
            pauseAudio();
        } else {
            await playAudio();
        }

    } catch (error) {

    console.error(error);

    alert(
        "Ошибка аудиосигнала:\n\n" +
        error.name + "\n" +
        error.message
    );

}finally {

        playbackBusy = false;

    }

});


stopButton.addEventListener("click", () => {

    if (!playbackBusy) {
        stopAudio();
    }

});


restartButton.addEventListener("click", async () => {

    if (playbackBusy) {
        return;
    }

    playbackBusy = true;

    try {

        stopAudio();

        await playAudio();

    } catch (error) {

        console.error(error);

    } finally {

        playbackBusy = false;

    }

});
// =========================================
// 24. ОБНОВЛЕНИЕ ИНТЕРФЕЙСА ПЛЕЕРА
// =========================================

function updatePlaybackInterface() {

    const currentTime = getCurrentPlaybackPosition();

    if (audioBuffer) {

        audioProgress.value =
            currentTime / audioBuffer.duration * 100;

        totalTimeLabel.textContent = formatTime(
            audioBuffer.duration / audioSettings.speed
        );

    }

    currentTimeLabel.textContent = formatTime(
        currentTime / audioSettings.speed
    );

    playButton.textContent =
        isPlaying ? "Ⅱ" : "▶";

}


function playbackLoop() {

    if (isPlaying) {

        drawPlaceholderWaveform();

        updatePlaybackInterface();

    }

    requestAnimationFrame(playbackLoop);

}

playbackLoop();


// =========================================
// 25. ПЕРЕМОТКА АУДИО
// =========================================

audioProgress.addEventListener("input", async () => {

    if (!audioBuffer || playbackBusy) {
        return;
    }

    const targetTime =
        Number(audioProgress.value) /
        100 *
        audioBuffer.duration;

    const wasPlaying = isPlaying;

    pauseAudio();

    pauseOffset = targetTime;

    if (wasPlaying) {

        await playAudio();

    }

    updatePlaybackInterface();

});
// =========================================
// 26. ОБРАТНОЕ ВОСПРОИЗВЕДЕНИЕ
// =========================================

function getReversedAudioBuffer() {

    if (reversedAudioBuffer) {
        return reversedAudioBuffer;
    }

    reversedAudioBuffer = audioContext.createBuffer(
        audioBuffer.numberOfChannels,
        audioBuffer.length,
        audioBuffer.sampleRate
    );

    for (
        let channel = 0;
        channel < audioBuffer.numberOfChannels;
        channel++
    ) {

        const originalData =
            audioBuffer.getChannelData(channel);

        const reversedData =
            reversedAudioBuffer.getChannelData(channel);

        for (let i = 0; i < originalData.length; i++) {

            reversedData[i] =
                originalData[originalData.length - 1 - i];

        }

    }

    return reversedAudioBuffer;

}
// =========================================
// 27. ОБРАБОТКА АУДИОКАНАЛОВ И УСИЛЕНИЯ
// =========================================

function connectAudioSource(source) {

    gainNode = audioContext.createGain();

    gainNode.gain.value = Math.pow(
        10,
        audioSettings.gain / 20
    );

    if (
        audioSettings.channel === "both" ||
        audioBuffer.numberOfChannels === 1
    ) {

        source.connect(gainNode);

    } else {

        const splitter =
            audioContext.createChannelSplitter(2);

        const merger =
            audioContext.createChannelMerger(2);

        source.connect(splitter);

        const selectedChannel =
            audioSettings.channel === "left" ? 0 : 1;

        splitter.connect(merger, selectedChannel, 0);
        splitter.connect(merger, selectedChannel, 1);

        merger.connect(gainNode);

    }

    filterNode = audioContext.createBiquadFilter();

applyFrequencyFilter();

gainNode.connect(filterNode);

pitchShiftNode = new Tone.PitchShift({

    pitch: audioSettings.pitch + PITCH_OFFSET,

    windowSize: 0.1,

    delayTime: 0,

    feedback: 0,

    wet: audioSettings.pitch + PITCH_OFFSET === 0 ? 0 : 1

});

filterNode.connect(pitchShiftNode.input.input);

connectNoiseProcessing();

}
// =========================================
// 28. ДИНАМИЧЕСКАЯ ОБРАБОТКА СИГНАЛА
// =========================================

let previousAudioSettings = {
    ...audioSettings
};

async function applyAudioSettings() {

    const directionChanged =
        previousAudioSettings.direction !==
        audioSettings.direction;

    const channelChanged =
        previousAudioSettings.channel !==
        audioSettings.channel;

    const speedChanged =
        previousAudioSettings.speed !==
        audioSettings.speed;

    previousAudioSettings = {
        ...audioSettings
    };

    if (!audioBuffer) {
        return;
    }

    if (directionChanged || channelChanged) {

        const wasPlaying = isPlaying;

        pauseAudio();

        if (directionChanged) {

            pauseOffset =
                audioBuffer.duration - pauseOffset;

        }

        if (wasPlaying) {

            await playAudio();

        }

    } else {

        if (speedChanged && isPlaying && audioSource) {

            playbackStartOffset =
                getCurrentPlaybackPosition();

            startTime = audioContext.currentTime;

            playbackRate = audioSettings.speed;

            audioSource.playbackRate.value =
                playbackRate;

        }

        if (gainNode) {

            gainNode.gain.setTargetAtTime(

                Math.pow(
                    10,
                    audioSettings.gain / 20
                ),

                audioContext.currentTime,

                0.03

            );

        }

    }

    updatePlaybackInterface();

    drawPlaceholderWaveform();

}
// =========================================
// 29. ПОДКЛЮЧЕНИЕ ОБРАБОТЧИКОВ ПАРАМЕТРОВ
// =========================================

speedInput.addEventListener(
    "input",
    applyAudioSettings
);

gainInput.addEventListener(
    "input",
    applyAudioSettings
);

directionControl.addEventListener(
    "click",
    applyAudioSettings
);

channelControl.addEventListener(
    "click",
    applyAudioSettings
);

resetButton.addEventListener(
    "click",
    applyAudioSettings
);
// =========================================
// 30. ЧАСТОТНАЯ ФИЛЬТРАЦИЯ
// =========================================

function applyFrequencyFilter() {

    if (!filterNode || !audioContext) {
        return;
    }

    const currentTime = audioContext.currentTime;

    switch (audioSettings.filter) {

        case "low":

            filterNode.type = "lowpass";

            filterNode.frequency.setValueAtTime(
                500,
                currentTime
            );

            filterNode.Q.value = 0.707;

            break;

        case "mid":

            filterNode.type = "bandpass";

            filterNode.frequency.setValueAtTime(
                1500,
                currentTime
            );

            filterNode.Q.value = 1;

            break;

        case "high":

            filterNode.type = "highpass";

            filterNode.frequency.setValueAtTime(
                3000,
                currentTime
            );

            filterNode.Q.value = 0.707;

            break;

        default:

            filterNode.type = "peaking";

            filterNode.gain.value = 0;

            break;

    }

}
// =========================================
// 31. УПРАВЛЕНИЕ ЧАСТОТНЫМ ФИЛЬТРОМ
// =========================================

frequencyFilter.addEventListener(
    "change",
    applyFrequencyFilter
);

resetButton.addEventListener(
    "click",
    applyFrequencyFilter
);
// =========================================
// 32. РЕГУЛИРОВКА ВЫСОТЫ ТОНА
// =========================================

function applyPitchShift() {

    if (!pitchShiftNode) {
        return;
    }

    const actualPitch =
        audioSettings.pitch + PITCH_OFFSET;

    pitchShiftNode.pitch = actualPitch;

    pitchShiftNode.wet.value =
        actualPitch === 0 ? 0 : 1;

}
// =========================================
// 33. УПРАВЛЕНИЕ ВЫСОТОЙ ТОНА
// =========================================

pitchInput.addEventListener(
    "input",
    applyPitchShift
);

resetButton.addEventListener(
    "click",
    applyPitchShift
);
// =========================================
// 34. ГЕНЕРАЦИЯ АУДИОПОМЕХ
// =========================================

function createNoiseBuffer() {

    if (generatedNoiseBuffer) {
        return generatedNoiseBuffer;
    }

    const duration = 5;

    const bufferSize =
        audioContext.sampleRate * duration;

    generatedNoiseBuffer =
        audioContext.createBuffer(
            1,
            bufferSize,
            audioContext.sampleRate
        );

    const data =
        generatedNoiseBuffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {

        data[i] = Math.random() * 2 - 1;

    }

    return generatedNoiseBuffer;

}
// =========================================
// 35. РЕГУЛИРОВКА ШУМОПОДАВЛЕНИЯ
// =========================================

function applyNoiseReduction() {

    if (!noiseGainNode || !signalGainNode) {
        return;
    }

    const reduction = audioSettings.noise;

    const noiseLevel = BASE_NOISE_LEVEL *
        Math.max(
            0,
            1 - reduction / OPTIMAL_NOISE_REDUCTION
        );

    let signalLevel = 1;

    if (reduction > OPTIMAL_NOISE_REDUCTION) {

        signalLevel = 1 -
            (
                (reduction - OPTIMAL_NOISE_REDUCTION) /
                (100 - OPTIMAL_NOISE_REDUCTION)
            ) * 0.75;

    }

    noiseGainNode.gain.setTargetAtTime(
        noiseLevel,
        audioContext.currentTime,
        0.05
    );

    signalGainNode.gain.setTargetAtTime(
        signalLevel,
        audioContext.currentTime,
        0.05
    );

}
// =========================================
// 36. ПОДКЛЮЧЕНИЕ АУДИОПОМЕХ
// =========================================

function connectNoiseProcessing() {

    signalGainNode = audioContext.createGain();

    noiseGainNode = audioContext.createGain();

    noiseSource = audioContext.createBufferSource();

    noiseSource.buffer = createNoiseBuffer();

    noiseSource.loop = true;

    Tone.connect(
        pitchShiftNode,
        signalGainNode
    );

    signalGainNode.connect(analyserNode);

    noiseSource.connect(noiseGainNode);

    noiseGainNode.connect(analyserNode);

    applyNoiseReduction();

    noiseSource.start();

}
// =========================================
// 37. ОТКЛЮЧЕНИЕ АУДИОПОМЕХ
// =========================================

function disconnectNoiseProcessing() {

    if (noiseSource) {

        noiseSource.stop();
        noiseSource.disconnect();

        noiseSource = null;

    }

    if (noiseGainNode) {

        noiseGainNode.disconnect();

        noiseGainNode = null;

    }

    if (signalGainNode) {

        signalGainNode.disconnect();

        signalGainNode = null;

    }

}
// =========================================
// 38. УПРАВЛЕНИЕ ШУМОПОДАВЛЕНИЕМ
// =========================================

noiseInput.addEventListener(
    "input",
    applyNoiseReduction
);

resetButton.addEventListener(
    "click",
    applyNoiseReduction
);