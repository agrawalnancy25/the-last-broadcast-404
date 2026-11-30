document.addEventListener("DOMContentLoaded", () => {

  /* =========================================================
     THE LAST BROADCAST — HORROR EDITION
     ========================================================= */


  /* =========================================================
     ELEMENTS
     ========================================================= */

  const frequencyEl =
    document.getElementById("frequency");

  const downBtn =
    document.getElementById("downBtn");

  const upBtn =
    document.getElementById("upBtn");

  const dial =
    document.getElementById("dial");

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

  const topStatus =
    document.getElementById("topStatus");

  const screenWarning =
    document.getElementById("screenWarning");



  /* =========================================================
     SETTINGS
     ========================================================= */

  let frequency = 39.8;

  const MIN_FREQ = 39.0;
  const MAX_FREQ = 41.0;

  const SECRET_FREQ = 40.4;

  let signalLocked = false;

  let audioContext = null;



  /* =========================================================
     FREQUENCY DISPLAY
     ========================================================= */

  function updateFrequency() {

    frequencyEl.innerHTML =
      frequency.toFixed(1) +
      ' <span>MHz</span>';

  }



  /* =========================================================
     SIGNAL CHECK
     ========================================================= */

  function checkSignal() {

    const difference =
      Math.abs(
        frequency - SECRET_FREQ
      );


    if (difference <= 0.01) {

      lockSignal();

      return;
    }


    if (difference <= 0.15) {

      signalState.textContent =
        "WEAK SIGNAL DETECTED";

      signalState.classList.add(
        "weak"
      );

      return;
    }


    signalState.textContent =
      "SCANNING FOR SIGNAL";

    signalState.classList.remove(
      "weak"
    );

  }



  /* =========================================================
     CHANGE FREQUENCY
     ========================================================= */

  function changeFrequency(amount) {

    if (signalLocked) return;


    frequency += amount;


    frequency =
      Math.round(
        frequency * 10
      ) / 10;


    if (
      frequency > MAX_FREQ
    ) {

      frequency =
        MIN_FREQ;

    }


    if (
      frequency < MIN_FREQ
    ) {

      frequency =
        MAX_FREQ;

    }


    updateFrequency();

    rotateDial();

    checkSignal();

  }



  /* =========================================================
     DIAL
     ========================================================= */

  function rotateDial() {

    const percentage =
      (frequency - MIN_FREQ) /
      (MAX_FREQ - MIN_FREQ);


    const rotation =
      -140 +
      percentage * 280;


    if (dial) {

      dial.style.transform =
        `rotate(${rotation}deg)`;

    }

  }



  /* =========================================================
     BUTTONS
     ========================================================= */

  upBtn.addEventListener(
    "click",
    () => {

      changeFrequency(0.1);

    }
  );


  downBtn.addEventListener(
    "click",
    () => {

      changeFrequency(-0.1);

    }
  );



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
    {
      passive: true
    }
  );


  dial.addEventListener(
    "touchend",
    (event) => {

      if (
        startX === null
      ) {
        return;
      }


      const endX =
        event.changedTouches[0]
          .clientX;


      const movement =
        endX - startX;


      if (
        Math.abs(movement) > 20
      ) {

        if (
          movement > 0
        ) {

          changeFrequency(-0.1);

        }

        else {

          changeFrequency(0.1);

        }

      }


      startX = null;

    },
    {
      passive: true
    }
  );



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

    if (signalLocked) {
      return;
    }


    signalLocked = true;


    /* STATUS */

    signalState.textContent =
      "● SIGNAL LOCKED — 40.4 MHz";


    signalState.classList.remove(
      "weak"
    );


    signalState.classList.add(
      "locked"
    );


    /* GLOBAL HORROR STATE */

    document.body.classList.add(
      "signal-found"
    );


    /* TOP STATUS */

    if (topStatus) {

      topStatus.textContent =
        "SIGNAL FOUND";

    }


    /* SCREEN WARNING */

    if (screenWarning) {

      screenWarning.textContent =
        "DO NOT ANSWER";

    }


    /* TRANSMISSION */

    transmission.classList.add(
      "revealed"
    );


    /* TIMECODE */

    timecode.textContent =
      "40:40:04";


    /* DIAL */

    dial.classList.add(
      "signal-dial"
    );


    /* START HORROR AUDIO */

    playTransmissionSound();


    /* WAVEFORM */

    startWaveform();


    /* CONSOLE EASTER EGG */

    console.log(
      "%c SIGNAL FOUND ",
      "background:#6f1111;color:white;padding:8px;font-size:16px;"
    );

    console.log(
      "Frequency: 40.4 MHz"
    );

    console.log(
      "Unknown transmitter detected."
    );

  }



  /* =========================================================
     WAVEFORM
     ========================================================= */

  function startWaveform() {

    const frames = [

      "~ ∿ ~~ ∿ ~ ~",

      "∿ ~ ∿ ~~~ ∿ ~",

      "~~ ∿ ~ ∿ ~~ ∿",

      "~ ~~~ ∿ ~ ∿",

      "∿ ~~ ∿ ~~~ ~",

      "~ ∿ ~ ∿ ∿ ~~"

    ];


    let index = 0;


    setInterval(
      () => {

        if (!signalLocked) {
          return;
        }


        waveform.textContent =
          frames[index];


        index =
          (index + 1) %
          frames.length;

      },
      180
    );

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


    return audioContext;

  }



  /* =========================================================
     SHORT HORROR TONE
     ========================================================= */

  function playTransmissionSound() {

    const ctx =
      getAudioContext();


    if (!ctx) {
      return;
    }


    if (
      ctx.state === "suspended"
    ) {

      ctx.resume();

    }


    createTone(
      880,
      0.7,
      0.035
    );


    setTimeout(
      () => {

        createTone(
          330,
          1.3,
          0.025
        );

      },
      260
    );


    setTimeout(
      () => {

        createNoiseBurst();

      },
      700
    );

  }



  /* =========================================================
     TONE
     ========================================================= */

  function createTone(
    startFrequency,
    duration,
    volume
  ) {

    const ctx =
      getAudioContext();


    if (!ctx) {
      return;
    }


    const oscillator =
      ctx.createOscillator();


    const gain =
      ctx.createGain();


    oscillator.type =
      "sine";


    oscillator.frequency.setValueAtTime(
      startFrequency,
      ctx.currentTime
    );


    oscillator.frequency.exponentialRampToValueAtTime(
      90,
      ctx.currentTime +
      duration
    );


    gain.gain.setValueAtTime(
      0.0001,
      ctx.currentTime
    );


    gain.gain.exponentialRampToValueAtTime(
      volume,
      ctx.currentTime + 0.08
    );


    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      ctx.currentTime +
      duration
    );


    oscillator.connect(gain);

    gain.connect(
      ctx.destination
    );


    oscillator.start();


    oscillator.stop(
      ctx.currentTime +
      duration +
      0.05
    );

  }



  /* =========================================================
     RADIO STATIC
     ========================================================= */

  function createNoiseBurst() {

    const ctx =
      getAudioContext();


    if (!ctx) {
      return;
    }


    const bufferSize =
      ctx.sampleRate * 0.7;


    const buffer =
      ctx.createBuffer(
        1,
        bufferSize,
        ctx.sampleRate
      );


    const data =
      buffer.getChannelData(0);


    for (
      let i = 0;
      i < bufferSize;
      i++
    ) {

      data[i] =
        (Math.random() * 2) - 1;

    }


    const noise =
      ctx.createBufferSource();


    const filter =
      ctx.createBiquadFilter();


    const gain =
      ctx.createGain();


    noise.buffer =
      buffer;


    filter.type =
      "bandpass";


    filter.frequency.value =
      1200;


    filter.Q.value =
      0.7;


    gain.gain.setValueAtTime(
      0.0001,
      ctx.currentTime
    );


    gain.gain.exponentialRampToValueAtTime(
      0.025,
      ctx.currentTime + 0.05
    );


    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      ctx.currentTime + 0.65
    );


    noise.connect(filter);

    filter.connect(gain);

    gain.connect(
      ctx.destination
    );


    noise.start();

    noise.stop(
      ctx.currentTime + 0.7
    );

  }



  /* =========================================================
     LISTEN BUTTON
     ========================================================= */

  listenBtn.addEventListener(
    "click",
    () => {

      if (!signalLocked) {
        return;
      }


      playTransmissionSound();


      listenBtn.textContent =
        "TRANSMISSION PLAYING...";


      listenBtn.classList.add(
        "playing"
      );


      const originalTitle =
        document.title;


      document.title =
        "LISTENING — 40.4 MHz";


      setTimeout(
        () => {

          listenBtn.textContent =
            "TRANSMISSION COMPLETE";


          document.title =
            originalTitle;

        },
        3500
      );

    }
  );



  /* =========================================================
     HOME LINK
     ========================================================= */

  homeLink.addEventListener(
    "click",
    (event) => {

      if (!signalLocked) {

        event.preventDefault();


        signalState.textContent =
          "THE WAY HOME IS STILL HIDDEN";


        signalState.classList.add(
          "weak"
        );


        return;

      }

    }
  );



  /* =========================================================
     TIME CODE
     ========================================================= */

  let seconds = 4;


  setInterval(
    () => {

      if (signalLocked) {
        return;
      }


      seconds++;


      const formatted =
        String(
          seconds % 60
        ).padStart(
          2,
          "0"
        );


      timecode.textContent =
        `00:04:${formatted}`;

    },
    1000
  );



  /* =========================================================
     RANDOM HORROR INTERFERENCE
     ========================================================= */

  setInterval(
    () => {

      if (!signalLocked) {
        return;
      }


      const random =
        Math.random();


      if (
        random > 0.72
      ) {

        waveform.style.opacity =
          "0.15";


        setTimeout(
          () => {

            waveform.style.opacity =
              "0.85";

          },
          100
        );

      }

    },
    900
  );



  /* =========================================================
     INITIAL STATE
     ========================================================= */

  updateFrequency();

  rotateDial();


  signalState.textContent =
    "SCANNING FOR SIGNAL";


  console.log(
    "%c THE LAST BROADCAST ",
    "color:#d84b4b;font-size:20px;font-weight:bold;"
  );


  console.log(
    "The station is not empty."
  );


  console.log(
    "Try finding 40.4 MHz."
  );

});
