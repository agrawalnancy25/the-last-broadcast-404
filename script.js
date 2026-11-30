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
  let transmissionPlaying = false;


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
          }
          else {
            changeFrequency(0.1);
          }

        }

        startX = null;

      },
      { passive: true }
    );

  }


  /* =========================================================
     KEYBOARD CONTROL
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


    signalState.textContent =
      "● SIGNAL LOCKED — 40.4 MHz";

    signalState.classList.remove("weak");
    signalState.classList.add("locked");


    document.body.classList.add(
      "signal-found"
    );


    /*
      IMPORTANT:
      CSS uses .visible
    */

    if (transmission) {

      transmission.classList.add(
        "visible"
      );

    }


    timecode.textContent =
      "40:40:04";


    if (dial) {

      dial.classList.add(
        "signal-dial"
      );

    }


    startWaveform();

    playTransmissionSound();


    console.log(
      "%c SIGNAL FOUND ",
      "background:#7d1717;color:white;padding:8px;font-size:16px;"
    );

    console.log(
      "Frequency: 40.4 MHz"
    );

    console.log(
      "Transmission source: UNKNOWN"
    );

  }


  /* =========================================================
     WAVEFORM ANIMATION
  ========================================================= */

  function startWaveform() {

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

  if (listenBtn) {

    listenBtn.addEventListener(
      "click",
      () => {

        if (!signalLocked) return;

        if (transmissionPlaying) return;

        transmissionPlaying = true;


        listenBtn.textContent =
          "TRANSMISSION PLAYING...";


        listenBtn.classList.add(
          "playing"
        );


        playTransmissionSound();

        revealFinalTransmission();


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
     FINAL TRANSMISSION MESSAGE
  ========================================================= */

  function revealFinalTransmission() {

    const message =
      document.querySelector(
        ".transmission p"
      );


    if (!message) return;


    setTimeout(() => {

      message.classList.add(
        "message-fade"
      );


      setTimeout(() => {

        message.innerHTML =
          "If you can hear this, " +
          "the station was never completely gone." +
          "<br><br>" +
          "<span class=\"secret-message\">" +
          "WE KNOW YOU FOUND US." +
          "</span>";


        message.classList.remove(
          "message-fade"
        );

      }, 400);

    }, 700);

  }


  /* =========================================================
     RADIO AUDIO
  ========================================================= */

  function playTransmissionSound() {

    if (audioStarted) {

      createRadioEffect();

      return;

    }


    audioStarted = true;

    createRadioEffect();

  }


  /* =========================================================
     CREATE RADIO EFFECT
  ========================================================= */

  function createRadioEffect() {

    try {

      const AudioContext =
        window.AudioContext ||
        window.webkitAudioContext;


      if (!AudioContext) return;


      const ctx =
        new AudioContext();


      const oscillator =
        ctx.createOscillator();

      const gain =
        ctx.createGain();


      oscillator.type =
        "sine";


      oscillator.frequency.setValueAtTime(
        880,
        ctx.currentTime
      );


      oscillator.frequency.exponentialRampToValueAtTime(
        220,
        ctx.currentTime + 1.5
      );


      gain.gain.setValueAtTime(
        0.0001,
        ctx.currentTime
      );


      gain.gain.exponentialRampToValueAtTime(
        0.045,
        ctx.currentTime + 0.15
      );


      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        ctx.currentTime + 1.8
      );


      oscillator.connect(gain);
      gain.connect(ctx.destination);


      oscillator.start();


      oscillator.stop(
        ctx.currentTime + 1.8
      );


      /* -----------------------------------------
         LOW RADIO SIGNAL
      ----------------------------------------- */

      const low =
        ctx.createOscillator();

      const lowGain =
        ctx.createGain();


      low.type =
        "triangle";


      low.frequency.setValueAtTime(
        110,
        ctx.currentTime
      );


      lowGain.gain.setValueAtTime(
        0.0001,
        ctx.currentTime
      );


      lowGain.gain.exponentialRampToValueAtTime(
        0.018,
        ctx.currentTime + 0.2
      );


      lowGain.gain.exponentialRampToValueAtTime(
        0.0001,
        ctx.currentTime + 1.5
      );


      low.connect(lowGain);
      lowGain.connect(ctx.destination);


      low.start();


      low.stop(
        ctx.currentTime + 1.5
      );

    }

    catch (error) {

      console.log(
        "Audio unavailable."
      );

    }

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

          signalState.textContent =
            "THE WAY HOME IS STILL HIDDEN";

          signalState.classList.add(
            "weak"
          );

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
