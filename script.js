/* =========================================================
   THE LAST BROADCAST — FINAL HORROR INTERACTION
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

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

  const horrorMessage =
    document.getElementById("horrorMessage");


  /* =======================================================
     SETTINGS
  ======================================================= */

  let frequency = 39.8;

  const MIN_FREQ = 39.0;
  const MAX_FREQ = 41.0;

  const SECRET_FREQ = 40.4;

  let signalLocked = false;

  let audioContext = null;


  /* =======================================================
     FREQUENCY DISPLAY
  ======================================================= */

  function updateFrequency() {

    frequencyEl.innerHTML =
      frequency.toFixed(1) +
      ' <span>MHz</span>';
  }


  /* =======================================================
     SIGNAL CHECK
  ======================================================= */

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


  /* =======================================================
     CHANGE FREQUENCY
  ======================================================= */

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


  /* =======================================================
     DIAL
  ======================================================= */

  function rotateDial() {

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


  /* =======================================================
     BUTTONS
  ======================================================= */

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


  /* =======================================================
     TOUCH DIAL
  ======================================================= */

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

      if (startX === null)
        return;


      const endX =
        event.changedTouches[0]
          .clientX;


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
    {
      passive: true
    }
  );


  /* =======================================================
     KEYBOARD
  ======================================================= */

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


  /* =======================================================
     SIGNAL LOCK
  ======================================================= */

  function lockSignal() {

    if (signalLocked)
      return;


    signalLocked = true;


    signalState.textContent =
      "● SIGNAL LOCKED — 40.4 MHz";


    signalState.classList.add(
      "locked"
    );


    document.body.classList.add(
      "signal-found"
    );


    transmission.classList.add(
      "revealed"
    );


    timecode.textContent =
      "40:40:04";


    dial.classList.add(
      "signal-dial"
    );


    waveform.textContent =
      "∿ ∿∿∿ █ ∿∿ █ ∿∿∿";


    document.body.classList.add(
      "glitch"
    );


    setTimeout(() => {

      document.body.classList.remove(
        "glitch"
      );

    }, 350);


    playTransmissionSound();


    console.log(
      "%c SIGNAL FOUND ",
      "background:#7d1717;color:white;padding:8px;font-size:16px;"
    );

    console.log(
      "Frequency: 40.4 MHz"
    );

    console.log(
      "WARNING: UNKNOWN TRANSMITTER"
    );
  }


  /* =======================================================
     WAVEFORM
  ======================================================= */

  const frames = [

    "~ ∿ ~~ ∿ ~ ~",

    "∿ ~ ∿ ~~~ ∿ ~",

    "~~ ∿ █ ∿ ~~ ∿",

    "~ ~~~ ∿ ~ ∿ ~",

    "∿ ~~ ∿ ███ ~~~"

  ];


  let waveformIndex = 0;


  setInterval(() => {

    if (signalLocked) {

      waveform.textContent =
        frames[
          waveformIndex
        ];

      waveformIndex =
        (
          waveformIndex + 1
        ) %
        frames.length;
    }

  }, 180);


  /* =======================================================
     AUDIO
  ======================================================= */

  function playTransmissionSound() {

    try {

      const AudioContext =
        window.AudioContext ||
        window.webkitAudioContext;


      if (!AudioContext)
        return;


      if (!audioContext) {

        audioContext =
          new AudioContext();
      }


      if (
        audioContext.state ===
        "suspended"
      ) {

        audioContext.resume();
      }


      createTone(
        880,
        220,
        1.8
      );


      setTimeout(() => {

        createTone(
          330,
          90,
          2.4
        );

      }, 250);

    }

    catch (error) {

      console.log(
        "Audio unavailable."
      );
    }
  }


  function createTone(
    startFrequency,
    endFrequency,
    duration
  ) {

    if (!audioContext)
      return;


    const oscillator =
      audioContext.createOscillator();


    const gain =
      audioContext.createGain();


    oscillator.type =
      "sine";


    const now =
      audioContext.currentTime;


    oscillator.frequency.setValueAtTime(
      startFrequency,
      now
    );


    oscillator.frequency.exponentialRampToValueAtTime(
      endFrequency,
      now + duration
    );


    gain.gain.setValueAtTime(
      0.0001,
      now
    );


    gain.gain.exponentialRampToValueAtTime(
      0.045,
      now + 0.12
    );


    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      now + duration
    );


    oscillator.connect(gain);

    gain.connect(
      audioContext.destination
    );


    oscillator.start(now);

    oscillator.stop(
      now + duration
    );
  }


  /* =======================================================
     LISTEN BUTTON
  ======================================================= */

  listenBtn.addEventListener(
    "click",
    () => {

      if (!signalLocked)
        return;


      playTransmissionSound();


      listenBtn.textContent =
        "TRANSMISSION PLAYING...";


      listenBtn.classList.add(
        "playing"
      );


      horrorMessage.textContent =
        "DON'T TURN AROUND.";


      setTimeout(() => {

        listenBtn.textContent =
          "TRANSMISSION COMPLETE";


        listenBtn.classList.remove(
          "playing"
        );


        horrorMessage.textContent =
          "WE KNOW YOU FOUND US.";

      }, 3500);

    }
  );


  /* =======================================================
     HOME LINK
  ======================================================= */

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

      }

    }
  );


  /* =======================================================
     TIME CODE
  ======================================================= */

  let seconds = 4;


  setInterval(() => {

    if (signalLocked)
      return;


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

  }, 1000);


  /* =======================================================
     RANDOM HORROR GLITCH
  ======================================================= */

  setInterval(() => {

    if (signalLocked)
      return;


    if (Math.random() < 0.08) {

      document.body.classList.add(
        "glitch"
      );


      setTimeout(() => {

        document.body.classList.remove(
          "glitch"
        );

      }, 120);
    }

  }, 4000);


  /* =======================================================
     INITIAL STATE
  ======================================================= */

  updateFrequency();

  rotateDial();


  signalState.textContent =
    "SCANNING FOR SIGNAL";


  console.log(
    "%c THE LAST BROADCAST ",
    "color:#d94b4b;font-size:20px;font-weight:bold;"
  );

  console.log(
    "Try finding the hidden frequency."
  );

});
