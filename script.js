document.addEventListener("DOMContentLoaded", () => {

  /* =========================================================
     THE LAST BROADCAST — 404
     FINAL CINEMATIC HORROR EDITION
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


  /* =========================================================
     SETTINGS
     ========================================================= */

  let frequency = 39.8;

  const MIN_FREQ = 39.0;

  const MAX_FREQ = 41.0;

  const SECRET_FREQ = 40.4;

  let signalLocked = false;

  let audioStarted = false;

  let waveformTimer = null;

  let seconds = 4;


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
      (
        frequency - MIN_FREQ
      ) /
      (
        MAX_FREQ - MIN_FREQ
      );


    const rotation =
      -140 +
      (
        percentage * 280
      );


    dial.style.transform =
      `rotate(${rotation}deg)`;
  }


  /* =========================================================
     BUTTON CONTROLS
     ========================================================= */

  if (upBtn) {

    upBtn.addEventListener(
      "click",
      () => {

        changeFrequency(0.1);

      }
    );
  }


  if (downBtn) {

    downBtn.addEventListener(
      "click",
      () => {

        changeFrequency(-0.1);

      }
    );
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

          if (movement > 0) {

            changeFrequency(-0.1);

          } else {

            changeFrequency(0.1);
          }
        }


        startX = null;
      },
      {
        passive: true
      }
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


    /* -----------------------------------------
       BASIC SIGNAL
       ----------------------------------------- */

    signalState.textContent =
      "● SIGNAL LOCKED — 40.4 MHz";


    signalState.classList.remove(
      "weak"
    );


    signalState.classList.add(
      "locked"
    );


    /* -----------------------------------------
       GLOBAL HORROR STATE
       ----------------------------------------- */

    document.body.classList.add(
      "signal-found"
    );


    /* -----------------------------------------
       DIAL
       ----------------------------------------- */

    if (dial) {

      dial.classList.add(
        "signal-dial"
      );
    }


    /* -----------------------------------------
       TIME CODE
       ----------------------------------------- */

    if (timecode) {

      timecode.textContent =
        "40:40:04";
    }


    /* -----------------------------------------
       REVEAL TRANSMISSION
       ----------------------------------------- */

    if (transmission) {

      /*
       IMPORTANT:
       CSS uses .visible
       */

      transmission.classList.add(
        "visible"
      );
    }


    /* -----------------------------------------
       HORROR MESSAGE
       ----------------------------------------- */

    revealHorrorMessage();


    /* -----------------------------------------
       WAVEFORM
       ----------------------------------------- */

    startHorrorWaveform();


    /* -----------------------------------------
       AUDIO
       ----------------------------------------- */

    playTransmissionSound();


    /* -----------------------------------------
       CONSOLE EASTER EGG
       ----------------------------------------- */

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
     HORROR MESSAGE
     ========================================================= */

  function revealHorrorMessage() {

    if (!transmission) return;


    let message =
      transmission.querySelector(
        ".secret-message"
      );


    /*
     If the HTML does not already
     contain the element, create it.
     */

    if (!message) {

      message =
        document.createElement(
          "div"
        );

      message.className =
        "secret-message";

      message.textContent =
        "WE KNOW YOU FOUND US.";

      const paragraph =
        transmission.querySelector(
          "p"
        );

      if (paragraph) {

        paragraph.after(
          message
        );

      } else {

        transmission.appendChild(
          message
        );
      }
    }


    setTimeout(
      () => {

        message.classList.add(
          "show"
        );

      },
      1200
    );
  }


  /* =========================================================
     HORROR WAVEFORM
     ========================================================= */

  function startHorrorWaveform() {

    if (!waveform) return;


    const normalFrames = [

      "~ ∿ ~~ ∿ ~ ~",

      "∿ ~ ∿ ~~~ ∿ ~",

      "~~ ∿ ~ ∿ ~~ ∿",

      "~ ~~~ ∿ ~ ∿ ~",

      "∿ ~~ ∿ ~~~ ~"
    ];


    const horrorFrames = [

      "~~~ ∿ ∿ ~~ █ ~",

      "∿ █ ~~ ∿ █ ∿ ~",

      "~~ ███ ∿ ~ █ ~",

      "∿ ~ █ █ ~~ ∿ ∿",

      "██ ∿ ~~~ █ ∿ ~",

      "~ ∿ ███ ~ ∿ █"
    ];


    let index = 0;


    if (waveformTimer) {

      clearInterval(
        waveformTimer
      );
    }


    waveformTimer =
      setInterval(
        () => {

          if (!signalLocked) {
            return;
          }


          const frames =
            index % 3 === 0
              ? horrorFrames
              : normalFrames;


          waveform.textContent =
            frames[
              index %
              frames.length
            ];


          index++;

        },
        180
      );
  }


  /* =========================================================
     LISTEN BUTTON
     ========================================================= */

  if (listenBtn) {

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


        /*
         After 3.5 seconds,
         change the state.
         */

        setTimeout(
          () => {

            listenBtn.textContent =
              "TRANSMISSION COMPLETE";

          },
          3500
        );

      }
    );
  }


  /* =========================================================
     AUDIO SYSTEM
     ========================================================= */

  function playTransmissionSound() {

    /*
     Every interaction gets a fresh
     audio effect.
     */

    createTransmissionTone();
  }


  function createTransmissionTone() {

    try {

      const AudioContext =
        window.AudioContext ||
        window.webkitAudioContext;


      if (!AudioContext) {

        return;
      }


      const ctx =
        new AudioContext();


      /*
       MAIN LOW FREQUENCY HUM
       */

      const osc =
        ctx.createOscillator();


      const gain =
        ctx.createGain();


      osc.type =
        "sine";


      osc.frequency.setValueAtTime(
        180,
        ctx.currentTime
      );


      osc.frequency.exponentialRampToValueAtTime(
        62,
        ctx.currentTime + 1.8
      );


      gain.gain.setValueAtTime(
        0.0001,
        ctx.currentTime
      );


      gain.gain.exponentialRampToValueAtTime(
        0.06,
        ctx.currentTime + 0.12
      );


      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        ctx.currentTime + 2
      );


      osc.connect(
        gain
      );

      gain.connect(
        ctx.destination
      );


      osc.start();


      osc.stop(
        ctx.currentTime + 2
      );


      /*
       HIGH SHORT SIGNAL
       */

      setTimeout(
        () => {

          try {

            const ping =
              ctx.createOscillator();

            const pingGain =
              ctx.createGain();


            ping.type =
              "sine";


            ping.frequency.setValueAtTime(
              740,
              ctx.currentTime
            );


            ping.frequency.exponentialRampToValueAtTime(
              330,
              ctx.currentTime + 0.45
            );


            pingGain.gain.setValueAtTime(
              0.0001,
              ctx.currentTime
            );


            pingGain.gain.exponentialRampToValueAtTime(
              0.035,
              ctx.currentTime + 0.05
            );


            pingGain.gain.exponentialRampToValueAtTime(
              0.0001,
              ctx.currentTime + 0.55
            );


            ping.connect(
              pingGain
            );

            pingGain.connect(
              ctx.destination
            );


            ping.start();


            ping.stop(
              ctx.currentTime + 0.6
            );

          } catch (e) {}

        },
        850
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

        /*
         Once the signal is found,
         the home link works normally.
        */
      }
    );
  }


  /* =========================================================
     RANDOM TIME CODE
     ========================================================= */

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


      if (timecode) {

        timecode.textContent =
          `00:04:${formatted}`;
      }

    },
    1000
  );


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
