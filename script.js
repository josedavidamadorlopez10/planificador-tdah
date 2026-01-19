
let time = 0;
let interval = null;
let isPaused = false;

function setTime(minutes) {
    time = minutes * 60;
    updateTimer();
    document.getElementById("message").textContent =
        `Has elegido ${minutes} minutos. Eso está bien.`;
}

function startTimer() {
    const task = document.getElementById("taskInput").value.trim();

    if (task === "") {
        document.getElementById("message").textContent =
            "🤔 ¿Qué tenemos que practicar hoy?";
        return;
    }

    if (time === 0) {
        document.getElementById("message").textContent =
            "⏱️ Elige primero cuánto tiempo. Poco es suficiente.";
        return;
    }

    if (interval !== null) return;

    document.getElementById("message").textContent =
        `📚 Estudiando: ${task}. Tú puedes 💙`;

    document.getElementById("pauseBtn").textContent = "Pausar";
    isPaused = false;
    lockInputs();

    interval = setInterval(() => {
        if (!isPaused) {
            time--;
            updateTimer();

            if (time <= 0) {
                clearInterval(interval);
                interval = null;
            
                unlockInputs();
                document.getElementById("pauseBtn").textContent = "Pausar";
            
                const task = document.getElementById("taskInput").value.trim();
                const minutes = parseInt(document.getElementById("timer").textContent.split(":")[0]);
            
                saveSession(task, minutes);
            
                showHistory();
            
                document.getElementById("message").textContent =
                    "🎉 ¡Bien hecho! Has cumplido contigo mismo.";
            }
            
        }
    }, 1000);
}

function resetSession() {
    const confirmReset = confirm("¿Seguro que quieres reiniciar la sesión?");

    if (!confirmReset) return;

    if (interval !== null) {
        clearInterval(interval);
        interval = null;
    }

    time = 0;
    isPaused = false;

    updateTimer();
    document.getElementById("message").textContent =
        "📌 Sesión reiniciada. Puedes empezar de nuevo.";

    unlockInputs();
    document.getElementById("pauseBtn").textContent = "Pausar";
}


function updateTimer() {
    let minutes = Math.floor(time / 60);
    let seconds = time % 60;

    document.getElementById("timer").textContent =
        `${minutes.toString().padStart(2, "0")}:${seconds
            .toString()
            .padStart(2, "0")}`;
}
function pauseTimer() {
    if (interval === null) return;

    isPaused = !isPaused;

    const pauseBtn = document.getElementById("pauseBtn");

    if (isPaused) {
        pauseBtn.textContent = "Continuar";
        document.getElementById("message").textContent =
            "⏸️ Está bien parar un momento. Cuando quieras, sigues.";
    } else {
        pauseBtn.textContent = "Pausar";
        document.getElementById("message").textContent =
            "▶️ Seguimos. Poco a poco.";
    }
}

function lockInputs() {
    document.getElementById("taskInput").disabled = true;
    document.getElementById("btn10").disabled = true;
    document.getElementById("btn15").disabled = true;
    document.getElementById("btn25").disabled = true;
}

function unlockInputs() {
    document.getElementById("taskInput").disabled = false;
    document.getElementById("btn10").disabled = false;
    document.getElementById("btn15").disabled = false;
    document.getElementById("btn25").disabled = false;
}
function saveSession(task, minutes) {
    const history = JSON.parse(localStorage.getItem("studyHistory")) || [];

    const session = {
        task: task,
        minutes: minutes,
        date: new Date().toLocaleString()
    };

    history.push(session);
    localStorage.setItem("studyHistory", JSON.stringify(history));
}
function showHistory() {
    const history = JSON.parse(localStorage.getItem("studyHistory")) || [];
    const historyDiv = document.getElementById("history");

    historyDiv.innerHTML = "";

    if (history.length === 0) {
        historyDiv.textContent = "No hay sesiones todavía.";
        return;
    }

    history.forEach((session, index) => {
        historyDiv.innerHTML += `
            <div>
                <strong>${index + 1}.</strong>
                ${session.date} - <strong>${session.task}</strong> (${session.minutes} min)
            </div>
        `;
    });
}

showHistory();

function clearHistory() {
    const confirmClear = confirm("¿Seguro que quieres borrar el historial?");
    if (!confirmClear) return;

    localStorage.removeItem("studyHistory");
    showHistory();
}
function startApp() {
    document.getElementById("welcome").style.display = "none";
  
    const app = document.getElementById("app");
    app.style.display = "block";
    app.classList.add("fade-in");
  }
  
  