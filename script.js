document.addEventListener("DOMContentLoaded", () => {

  /* =========================================================
     THE LAST BROADCAST — 404
     CINEMATIC INTERACTIVE RADIO
     ========================================================= */

  const frequencyEl = document.getElementById("frequency");
  const downBtn = document.getElementById("downBtn");
  const upBtn = document.getElementById("upBtn");
  const dial = document.getElementById("dial");

  const signalState =
    document.getElementById("signalState");

  const timecode =
    document.getElementById("timecode");

  const transmission =
    document.getElementById("transmission");

  const listenBtn =
    document.getElementById("listenBtn");

  const homeLink =
    document.getElementById("homeLink");

  const waveform =
    document.getElementById("waveform");


  /* =========================================================
     SETTINGS
     ========================================================= */

  let frequency = 39.8;

  const MIN_FREQ = 39.0;
  const MAX_FREQ = 41.0;
  const SECRET_FREQ = 40.4;

  let signalLocked = false;
  let audioStarted = false;
  let audioContext = null;

  let waveformTimer = null;


  /* =========================================================
     FREQUENCY DISPLAY
     ========================================================= */

  function updateFrequency() {

    if (!frequencyEl) return;

    frequencyEl.innerHTML =
      frequency.toFixed(1) +
      ' <span>MHz</span>';
  }


  /* =========================================================
     SIGNAL CHECK
     ========================================================= */

  function checkSignal() {

    if (signalLocked) return;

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

    if (!dial) return;

    const percentage =
      (frequency - MIN_FREQ) /
      (MAX_FREQ - MIN_FREQ);

    const rotation =
      -140 + (percentage * 280);

    dial.style.transform =
      `rotate(${rotation}deg)`;
  }


  /* =========================================================
     UP / DOWN BUTTONS
     ========================================================= */

  if (upBtn) {

    upBtn.addEventListener("click", () => {
      changeFrequency(0.1);
    });

  }


  if (downBtn) {

    downBtn.addEventListener("click", () => {
      changeFrequency(-0.1);
    });

  }


  /* =========================================================
     TOUCH DIAL
     ========================================================= */

  let startX = null;


  if (dial) {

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

          } else {

            changeFrequency(0.1);

          }
        }

        startX = null;

      },
      { passive: true }
    );

  }


  /* =========================================================
     KEYBOARD
     ========================================================= */

  document.addEventListener(
    "keydown",
    (event) => {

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

    }
  );


  /* =========================================================
     SIGNAL LOCK
     ========================================================= */

  function lockSignal() {

    if (signalLocked) return;

    signalLocked = true;


    /* Status */

    if (signalState) {

      signalState.textContent =
        "● SIGNAL LOCKED — 40.4 MHz";

      signalState.classList.remove("weak");
      signalState.classList.add("locked");

    }


    /* Global cinematic state */

    document.body.classList.add(
      "signal-found"
    );


    /* Reveal transmission */

    if (transmission) {

      transmission.classList.add("revealed");
      transmission.classList.add("visible");

    }


    /* Timecode */

    if (timecode) {

      timecode.textContent =
        "40:40:04";

    }


    /* Dial glow */

    if (dial) {

      dial.classList.add(
        "signal-dial"
      );

    }


    /* Play discovery sound */

    playDiscoverySound();


    /* Start waveform */

    startWaveform();


    /* Console Easter egg */

    console.log(
      "%c SIGNAL FOUND ",
      "background:#7d1717;color:white;padding:8px;font-size:16px;"
    );

    console.log(
      "Frequency: 40.4 MHz"
    );
  }


  /* =========================================================
     CINEMATIC WAVEFORM
     ========================================================= */

  function startWaveform() {

    if (!waveform) return;

    const frames = [

      "~ ∿ ~~ ∿ ~ ~",

      "∿ ~ ∿ ~~~ ∿ ~",

      "~~ ∿ ~ ∿ ~~ ∿",

      "~ ~~~ ∿ ~ ∿ ~",

      "∿ ~~ ∿ ~~~ ~",

      "~~~ ∿ ~~ ∿ ~"

    ];


    let index = 0;


    if (waveformTimer) {
      clearInterval(waveformTimer);
    }


    waveformTimer =
      setInterval(() => {

        if (!signalLocked) return;

        waveform.textContent =
          frames[index];

        index =
          (index + 1) %
          frames.length;

      }, 160);
  }


  /* =========================================================
     AUDIO ENGINE
     ========================================================= */

  function getAudioContext() {

    if (!audioContext) {

      const AudioContext =
        window.AudioContext ||
        window.webkitAudioContext;

      if (!AudioContext) {
        return null;
      }

      audioContext =
        new AudioContext();

    }


    if (audioContext.state === "suspended") {
      audioContext.resume();
    }

    return audioContext;
  }


  /* =========================================================
     SIMPLE TONE
     ========================================================= */

  function tone(
    frequencyValue,
    duration,
    volume = 0.035,
    type = "sine"
  ) {

    const ctx =
      getAudioContext();

    if (!ctx) return;


    const oscillator =
      ctx.createOscillator();

    const gain =
      ctx.createGain();


    oscillator.type =
      type;

    oscillator.frequency.setValueAtTime(
      frequencyValue,
      ctx.currentTime
    );


    gain.gain.setValueAtTime(
      0.0001,
      ctx.currentTime
    );


    gain.gain.exponentialRampToValueAtTime(
      volume,
      ctx.currentTime + 0.03
    );


    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      ctx.currentTime + duration
    );


    oscillator.connect(gain);
    gain.connect(ctx.destination);


    oscillator.start();

    oscillator.stop(
      ctx.currentTime + duration + 0.05
    );
  }


  /* =========================================================
     DISCOVERY SOUND
     ========================================================= */

  function playDiscoverySound() {

    if (audioStarted) return;

    audioStarted = true;


    const ctx =
      getAudioContext();

    if (!ctx) return;


    const now =
      ctx.currentTime;


    /* Low radio hum */

    const hum =
      ctx.createOscillator();

    const humGain =
      ctx.createGain();


    hum.type = "sine";

    hum.frequency.setValueAtTime(
      55,
      now
    );


    humGain.gain.setValueAtTime(
      0.0001,
      now
    );


    humGain.gain.exponentialRampToValueAtTime(
      0.025,
      now + 0.2
    );


    humGain.gain.exponentialRampToValueAtTime(
      0.0001,
      now + 2.2
    );


    hum.connect(humGain);
    humGain.connect(ctx.destination);


    hum.start(now);
    hum.stop(now + 2.3);


    /* Signal lock tone */

    tone(880, 0.7, 0.035, "sine");


    setTimeout(() => {

      tone(
        440,
        0.9,
        0.025,
        "triangle"
      );

    }, 180);


    /* Final low tone */

    setTimeout(() => {

      tone(
        220,
        1.2,
        0.018,
        "sine"
      );

    }, 420);

  }


  /* =========================================================
     TRANSMISSION AUDIO
     ========================================================= */

  function playTransmissionSound() {

    const ctx =
      getAudioContext();

    if (!ctx) return;


    const now =
      ctx.currentTime;


    /* Static-like oscillator */

    const osc =
      ctx.createOscillator();

    const gain =
      ctx.createGain();


    osc.type =
      "sawtooth";


    osc.frequency.setValueAtTime(
      90,
      now
    );


    osc.frequency.exponentialRampToValueAtTime(
      35,
      now + 1.7
    );


    gain.gain.setValueAtTime(
      0.0001,
      now
    );


    gain.gain.exponentialRampToValueAtTime(
      0.018,
      now + 0.08
    );


    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      now + 1.8
    );


    osc.connect(gain);
    gain.connect(ctx.destination);


    osc.start(now);
    osc.stop(now + 1.9);


    /* Distorted signal beeps */

    setTimeout(() => {

      tone(
        660,
        0.35,
        0.025,
        "square"
      );

    }, 100);


    setTimeout(() => {

      tone(
        330,
        0.55,
        0.018,
        "triangle"
      );

    }, 450);


    setTimeout(() => {

      tone(
        165,
        0.8,
        0.014,
        "sine"
      );

    }, 850);

  }


  /* =========================================================
     LISTEN BUTTON
     ========================================================= */

  if (listenBtn) {

    listenBtn.addEventListener(
      "click",
      () => {

        if (!signalLocked) return;


        playTransmissionSound();


        listenBtn.textContent =
          "TRANSMISSION PLAYING...";


        listenBtn.classList.add(
          "playing"
        );


        document.body.classList.add(
          "transmission-active"
        );


        setTimeout(() => {

          listenBtn.textContent =
            "TRANSMISSION COMPLETE";


          listenBtn.classList.remove(
            "playing"
          );

        }, 3500);

      }
    );

  }


  /* =========================================================
     HOME / ESCAPE ROUTE
     ========================================================= */

  if (homeLink) {

    homeLink.addEventListener(
      "click",
      (event) => {

        if (!signalLocked) {

          event.preventDefault();


          if (signalState) {

            signalState.textContent =
              "THE WAY HOME IS STILL HIDDEN";

            signalState.classList.add(
              "weak"
            );

          }

          return;

        }

      }
    );

  }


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


    if (timecode) {

      timecode.textContent =
        `00:04:${formatted}`;

    }

  }, 1000);


  /* =========================================================
     INITIAL STATE
     ========================================================= */

  updateFrequency();
  rotateDial();


  if (signalState) {

    signalState.textContent =
      "SCANNING FOR SIGNAL";

  }


  console.log(
    "%c THE LAST BROADCAST ",
    "color:#ff5c61;font-size:20px;font-weight:bold;"
  );


  console.log(
    "Try finding the hidden frequency."
  );

});
