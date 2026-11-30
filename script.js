document.addEventListener("DOMContentLoaded", () => {

  /* =========================================================
     THE LAST BROADCAST — 404
     FINAL INTERACTIVE RADIO SYSTEM
  ========================================================= */

  const frequencyEl = document.getElementById("frequency");
  const downBtn = document.getElementById("downBtn");
  const upBtn = document.getElementById("upBtn");
  const dial = document.getElementById("dial");
  const signalState = document.getElementById("signalState");
  const timecode = document.getElementById("timecode");
  const transmission = document.getElementById("transmission");
  const listenBtn = document.getElementById("listenBtn");
  const homeLink = document.getElementById("homeLink");

  /* =========================================================
     SETTINGS
  ========================================================= */

  let frequency = 39.8;

  const MIN_FREQ = 39.0;
  const MAX_FREQ = 41.0;
  const SECRET_FREQ = 40.4;

  let signalLocked = false;
  let audioContext = null;
  let activeNodes = [];

  /* =========================================================
     FREQUENCY DISPLAY
  ========================================================= */

  function updateFrequency() {

    frequencyEl.innerHTML =
      `${frequency.toFixed(1)} <span>MHz</span>`;

  }

  /* =========================================================
     SIGNAL CHECK
  ========================================================= */

  function checkSignal() {

    const difference =
      Math.abs(frequency - SECRET_FREQ);

    if (difference <= 0.01) {

      lockSignal();

    }

    else if (difference <= 0.15) {

      signalState.textContent =
        "WEAK SIGNAL DETECTED";

      signalState.classList.add("weak");

    }

    else {

      signalState.textContent =
        "SCANNING FOR SIGNAL";

      signalState.classList.remove("weak");

    }

  }

  /* =========================================================
     CHANGE FREQUENCY
  ========================================================= */

  function changeFrequency(amount) {

    if (signalLocked) return;

    frequency += amount;

    frequency =
      Math.round(frequency * 10) / 10;

    if (frequency > MAX_FREQ) {
      frequency = MIN_FREQ;
    }

    if (frequency < MIN_FREQ) {
      frequency = MAX_FREQ;
    }

    updateFrequency();
    rotateDial();
    checkSignal();

  }

  /* =========================================================
     DIAL ROTATION
  ========================================================= */

  function rotateDial() {

    const percentage =
      (frequency - MIN_FREQ) /
      (MAX_FREQ - MIN_FREQ);

    const rotation =
      -140 + (percentage * 280);

    if (dial) {

      dial.style.transform =
        `rotate(${rotation}deg)`;

    }

  }

  /* =========================================================
     UP / DOWN BUTTONS
  ========================================================= */

  upBtn.addEventListener("click", () => {
    changeFrequency(0.1);
  });

  downBtn.addEventListener("click", () => {
    changeFrequency(-0.1);
  });

  /* =========================================================
     TOUCH DIAL
  ========================================================= */

  let startX = null;

  dial.addEventListener(
    "touchstart",
    (event) => {

      startX =
        event.touches[0].clientX;

    },
    { passive: true }
  );

  dial.addEventListener(
    "touchend",
    (event) => {

      if (startX === null) return;

      const endX =
        event.changedTouches[0].clientX;

      const movement =
        endX - startX;

      if (Math.abs(movement) > 20) {

        if (movement > 0) {
          changeFrequency(-0.1);
        }
        else {
          changeFrequency(0.1);
        }

      }

      startX = null;

    },
    { passive: true }
  );

  /* =========================================================
     KEYBOARD
  ========================================================= */

  document.addEventListener("keydown", (event) => {

    if (
      event.key === "ArrowRight" ||
      event.key === "ArrowUp"
    ) {
      changeFrequency(0.1);
    }

    if (
      event.key === "ArrowLeft" ||
      event.key === "ArrowDown"
    ) {
      changeFrequency(-0.1);
    }

  });

  /* =========================================================
     SIGNAL LOCK
  ========================================================= */

  function lockSignal() {

    if (signalLocked) return;

    signalLocked = true;

    signalState.textContent =
      "● SIGNAL LOCKED — 40.4 MHz";

    signalState.classList.remove("weak");
    signalState.classList.add("locked");

    document.body.classList.add("signal-found");

    /* FIX:
       CSS uses .visible, so JS also adds .visible.
    */
    transmission.classList.add("visible");
    transmission.classList.add("revealed");

    timecode.textContent =
      "40:40:04";

    dial.classList.add("signal-dial");

    /* Start cinematic transmission audio */
    playTransmissionSound();

    /* Start waveform */
    startWaveform();

    console.log(
      "%c SIGNAL FOUND ",
      "background:#7d1717;color:white;padding:8px;font-size:16px;"
    );

    console.log(
      "Frequency: 40.4 MHz"
    );

  }

  /* =========================================================
     WAVEFORM
  ========================================================= */

  function startWaveform() {

    const waveform =
      document.getElementById("waveform");

    if (!waveform) return;

    const frames = [
      "~ ∿ ~~ ∿ ~ ~",
      "∿ ~ ∿ ~~~ ∿ ~",
      "~~ ∿ ~ ∿ ~~ ∿",
      "~ ~~~ ∿ ~ ∿ ~",
      "∿ ~~ ∿ ~~~ ~"
    ];

    let index = 0;

    setInterval(() => {

      if (!signalLocked) return;

      waveform.textContent =
        frames[index];

      index =
        (index + 1) %
        frames.length;

    }, 180);

  }

  /* =========================================================
     LISTEN BUTTON
  ========================================================= */

  listenBtn.addEventListener("click", () => {

    if (!signalLocked) return;

    playTransmissionSound();

    listenBtn.textContent =
      "TRANSMISSION PLAYING...";

    listenBtn.classList.add("playing");

    setTimeout(() => {

      listenBtn.textContent =
        "TRANSMISSION COMPLETE";

      listenBtn.classList.remove("playing");

    }, 4500);

  });

  /* =========================================================
     CINEMATIC RADIO AUDIO
  ========================================================= */

  function getAudioContext() {

    if (!audioContext) {

      const AudioContext =
        window.AudioContext ||
        window.webkitAudioContext;

      if (!AudioContext) return null;

      audioContext =
        new AudioContext();

    }

    if (audioContext.state === "suspended") {
      audioContext.resume();
    }

    return audioContext;

  }

  /* =========================================================
     MAIN TRANSMISSION SOUND
  ========================================================= */

  function playTransmissionSound() {

    const ctx =
      getAudioContext();

    if (!ctx) return;

    stopPreviousAudio();

    const now =
      ctx.currentTime;

    const master =
      ctx.createGain();

    master.gain.setValueAtTime(
      0.0001,
      now
    );

    master.gain.exponentialRampToValueAtTime(
      0.11,
      now + 0.35
    );

    master.gain.setValueAtTime(
      0.11,
      now + 3.5
    );

    master.gain.exponentialRampToValueAtTime(
      0.0001,
      now + 4.5
    );

    master.connect(
      ctx.destination
    );

    activeNodes.push(master);

    /* -----------------------------------------
       LOW RADIO HUM
    ----------------------------------------- */

    const hum =
      ctx.createOscillator();

    const humGain =
      ctx.createGain();

    hum.type =
      "sine";

    hum.frequency.setValueAtTime(
      58,
      now
    );

    humGain.gain.setValueAtTime(
      0.018,
      now
    );

    hum.connect(humGain);
    humGain.connect(master);

    hum.start(now);
    hum.stop(now + 4.5);

    activeNodes.push(hum);

    /* -----------------------------------------
       HIGH SIGNAL TONE
    ----------------------------------------- */

    const tone =
      ctx.createOscillator();

    const toneGain =
      ctx.createGain();

    tone.type =
      "triangle";

    tone.frequency.setValueAtTime(
      880,
      now + 0.15
    );

    tone.frequency.exponentialRampToValueAtTime(
      330,
      now + 1.2
    );

    tone.frequency.setValueAtTime(
      660,
      now + 2.0
    );

    tone.frequency.exponentialRampToValueAtTime(
      240,
      now + 3.8
    );

    toneGain.gain.setValueAtTime(
      0.0001,
      now
    );

    toneGain.gain.linearRampToValueAtTime(
      0.045,
      now + 0.3
    );

    toneGain.gain.setValueAtTime(
      0.025,
      now + 3.6
    );

    toneGain.gain.exponentialRampToValueAtTime(
      0.0001,
      now + 4.2
    );

    tone.connect(toneGain);
    toneGain.connect(master);

    tone.start(now);
    tone.stop(now + 4.3);

    activeNodes.push(tone);

    /* -----------------------------------------
       RADIO STATIC
    ----------------------------------------- */

    const bufferSize =
      ctx.sampleRate * 4.2;

    const buffer =
      ctx.createBuffer(
        1,
        bufferSize,
        ctx.sampleRate
      );

    const data =
      buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {

      data[i] =
        (Math.random() * 2 - 1);

    }

    const noise =
      ctx.createBufferSource();

    noise.buffer =
      buffer;

    const noiseFilter =
      ctx.createBiquadFilter();

    const noiseGain =
      ctx.createGain();

    noiseFilter.type =
      "bandpass";

    noiseFilter.frequency.setValueAtTime(
      1800,
      now
    );

    noiseFilter.Q.value =
      0.7;

    noiseGain.gain.setValueAtTime(
      0.0001,
      now
    );

    noiseGain.gain.linearRampToValueAtTime(
      0.045,
      now + 0.25
    );

    noiseGain.gain.setValueAtTime(
      0.025,
      now + 3.7
    );

    noiseGain.gain.exponentialRampToValueAtTime(
      0.0001,
      now + 4.3
    );

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(master);

    noise.start(now);
    noise.stop(now + 4.3);

    activeNodes.push(noise);

    /* -----------------------------------------
       DIGITAL TRANSMISSION PULSES
    ----------------------------------------- */

    const pulseTimes = [
      0.7,
      1.05,
      1.42,
      1.78,
      2.35,
      2.72,
      3.08
    ];

    pulseTimes.forEach((time, index) => {

      const osc =
        ctx.createOscillator();

      const gain =
        ctx.createGain();

      osc.type =
        "square";

      osc.frequency.value =
        index % 2 === 0
          ? 740
          : 420;

      gain.gain.setValueAtTime(
        0.0001,
        now + time
      );

      gain.gain.exponentialRampToValueAtTime(
        0.035,
        now + time + 0.015
      );

      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        now + time + 0.09
      );

      osc.connect(gain);
      gain.connect(master);

      osc.start(
        now + time
      );

      osc.stop(
        now + time + 0.1
      );

      activeNodes.push(osc);

    });

    /* -----------------------------------------
       DISTANT VOICE-LIKE STATIC EFFECT
    ----------------------------------------- */

    createRadioVoiceEffect(
      ctx,
      master,
      now
    );

    /* -----------------------------------------
       CLEANUP
    ----------------------------------------- */

    setTimeout(() => {

      activeNodes = [];

    }, 4800);

  }

  /* =========================================================
     RADIO VOICE EFFECT
  ========================================================= */

  function createRadioVoiceEffect(
    ctx,
    master,
    now
  ) {

    const voiceTimes = [
      [1.55, 0.10],
      [1.72, 0.07],
      [1.91, 0.12],
      [2.14, 0.08],
      [2.32, 0.13],
      [2.57, 0.09],
      [2.76, 0.14]
    ];

    voiceTimes.forEach(
      ([time, duration], index) => {

        const osc =
          ctx.createOscillator();

        const gain =
          ctx.createGain();

        osc.type =
          "sawtooth";

        osc.frequency.value =
          120 +
          (index % 3) * 35;

        gain.gain.setValueAtTime(
          0.0001,
          now + time
        );

        gain.gain.linearRampToValueAtTime(
          0.012,
          now + time + 0.015
        );

        gain.gain.exponentialRampToValueAtTime(
          0.0001,
          now + time + duration
        );

        osc.connect(gain);
        gain.connect(master);

        osc.start(
          now + time
        );

        osc.stop(
          now + time + duration
        );

        activeNodes.push(osc);

      }
    );

  }

  /* =========================================================
     STOP PREVIOUS AUDIO
  ========================================================= */

  function stopPreviousAudio() {

    activeNodes.forEach(node => {

      try {
        node.stop();
      }
      catch (e) {}

      try {
        node.disconnect();
      }
      catch (e) {}

    });

    activeNodes = [];

  }

  /* =========================================================
     HOME / ESCAPE ROUTE
  ========================================================= */

  homeLink.addEventListener("click", (event) => {

    if (!signalLocked) {

      event.preventDefault();

      signalState.textContent =
        "THE WAY HOME IS STILL HIDDEN";

      signalState.classList.add("weak");

      return;

    }

  });

  /* =========================================================
     RANDOM TIME CODE
  ========================================================= */

  let seconds = 4;

  setInterval(() => {

    if (signalLocked) return;

    seconds++;

    const formatted =
      String(seconds % 60)
        .padStart(2, "0");

    timecode.textContent =
      `00:04:${formatted}`;

  }, 1000);

  /* =========================================================
     INITIAL STATE
  ========================================================= */

  updateFrequency();
  rotateDial();

  signalState.textContent =
    "SCANNING FOR SIGNAL";

  console.log(
    "%c THE LAST BROADCAST ",
    "color:#ff5c61;font-size:20px;font-weight:bold;"
  );

  console.log(
    "Try finding the hidden frequency."
  );

});
