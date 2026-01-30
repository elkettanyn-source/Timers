let totalTime = 25 * 60;
  let timeLeft = totalTime;
  let timer = null;
  let sessions = 0;

  const timeEl = document.getElementById("time");
  const progress = document.getElementById("progress");
  const sessionsEl = document.getElementById("sessions");

  function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timeEl.textContent =
      String(minutes).padStart(2, "0") + ":" +
      String(seconds).padStart(2, "0");

    progress.style.width =
      ((totalTime - timeLeft) / totalTime) * 100 + "%";
  }

  function startTimer() {
    if (timer) return;
    timer = setInterval(() => {
      if (timeLeft > 0) {
        timeLeft--;
        updateDisplay();
      } else {
        clearInterval(timer);
        timer = null;
        sessions++;
        sessionsEl.textContent = sessions;
      }
    }, 1000);
  }

  function pauseTimer() {
    clearInterval(timer);
    timer = null;
  }

  function resetTimer() {
    pauseTimer();
    timeLeft = totalTime;
    updateDisplay();
  }

  function setMode(minutes) {
    document.querySelectorAll(".modes button")
      .forEach(btn => btn.classList.remove("active"));
    event.target.classList.add("active");

    totalTime = minutes * 60;
    timeLeft = totalTime;
    resetTimer();
  }

  updateDisplay();