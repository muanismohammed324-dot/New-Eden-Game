// ======================================
// NEW EDEN - ZOMBIE SURVIVAL GAME
// ======================================

// GAME DATA

let game = {
    population: 800,
    personnel: 100,
    zombies: 500,
    rescued: 0,
    missionProgress: 0,
    day: 1,

    alphaHealth: 100,
    bravoHealth: 100,

    alphaName: "Team Alpha",
    bravoName: "Team Bravo",

    alphaCaptain: "Marcus Hale",
    alphaLeader: "Daniel Ross",

    bravoCaptain: "Elena Torres",
    bravoLeader: "Maria Chen"
};


// ======================================
// COMMAND CENTRE LOG
// ======================================

function log(message) {
    const box = document.getElementById("log");

    box.innerHTML +=
        `<br>Day ${game.day}: ${message}`;

    box.scrollTop = box.scrollHeight;
}


// ======================================
// UPDATE GAME DISPLAY
// ======================================

function update() {

    document.getElementById("personnel").textContent =
        game.personnel;

    document.getElementById("zombies").textContent =
        game.zombies;

    document.getElementById("rescued").textContent =
        game.rescued;

    document.getElementById("progressText").textContent =
        game.missionProgress + "%";

    document.getElementById("alphaBar").style.width =
        game.alphaHealth + "%";

    document.getElementById("bravoBar").style.width =
        game.bravoHealth + "%";

    document.getElementById("missionBar").style.width =
        game.missionProgress + "%";

    document.getElementById("alphaStatus").textContent =
        game.alphaHealth > 40 ? "Ready" : "Recovering";

    document.getElementById("bravoStatus").textContent =
        game.bravoHealth > 40 ? "Ready" : "Recovering";

    document.getElementById("missionStatus").textContent =
        game.missionProgress >= 100
        ? "Mission completed!"
        : "Mission in progress.";

}


// ======================================
// TEAM ALPHA - DEFEND THE BASE
// ======================================

function alphaDefend() {

    if (game.alphaHealth < 15) {
        log("Team Alpha needs to recover.");
        return;
    }

    game.alphaHealth -= 8;

    game.missionProgress =
        Math.min(100, game.missionProgress + 5);

    log("Captain Marcus Hale reports that Team Alpha is maintaining the perimeter.");

    log("Squad Leader Daniel Ross confirms the checkpoint is secure.");

    update();

}


// ======================================
// TEAM BRAVO - CIVILIAN RESCUE
// ======================================

function bravoRescue() {

    if (game.bravoHealth < 15) {
        log("Team Bravo needs to recover.");
        return;
    }

    game.bravoHealth -= 10;

    let rescuedNow =
        Math.floor(Math.random() * 11) + 5;

    game.rescued += rescuedNow;

    game.zombies =
        Math.max(0, game.zombies - 10);

    game.missionProgress =
        Math.min(100, game.missionProgress + 10);

    log("Captain Elena Torres reports a successful rescue operation.");

    log("Squad Leader Maria Chen reports " +
        rescuedNow + " civilians safely rescued.");

    update();

}


// ======================================
// COORDINATE BOTH TEAMS
// ======================================

function coordinateTeams() {

    if (game.alphaHealth < 15 ||
        game.bravoHealth < 15) {

        log("One or both teams need recovery.");
        return;
    }

    game.alphaHealth -= 5;
    game.bravoHealth -= 5;

    game.zombies =
        Math.max(0, game.zombies - 20);

    game.missionProgress =
        Math.min(100, game.missionProgress + 15);

    log("Both captains have coordinated their teams.");

    log("Alpha is maintaining the perimeter.");

    log("Bravo is supporting civilian protection and containment.");

    update();

}


// ======================================
// REST AND RECOVERY
// ======================================

function restTeams() {

    game.alphaHealth =
        Math.min(100, game.alphaHealth + 30);

    game.bravoHealth =
        Math.min(100, game.bravoHealth + 30);

    log("Both teams have completed recovery.");

    update();

}


// ======================================
// CCTV MONITORING
// ======================================

function monitorCCTV() {

    log("CCTV network checked.");

    log("All eight watchtowers are operational.");

    log("Camera network is online.");

    log("Communications Centre reports normal operation.");

}


// ======================================
// ADVANCE TO NEXT DAY
// ======================================

function nextDay() {

    game.day++;

    let increase =
        Math.floor(Math.random() * 20) + 5;

    game.zombies += increase;

    log("A new day has started.");

    log(increase +
        " additional zombies detected outside New Eden.");

    log("All departments are awaiting your orders.");

    update();

}


// ======================================
// RESTART GAME
// ======================================

function resetGame() {

    game.population = 800;
    game.personnel = 100;
    game.zombies = 500;
    game.rescued = 0;
    game.missionProgress = 0;

    game.day = 1;

    game.alphaHealth = 100;
    game.bravoHealth = 100;

    document.getElementById("log").innerHTML =
        "New Eden has restarted. Commander, awaiting orders.";

    update();

}


// ======================================
// START GAME
// ======================================

update();

log("New Eden command centre online.");

log("Team Alpha: Captain Marcus Hale.");

log("Team Bravo: Captain Elena Torres.");

log("Security Department ready for your orders.");
let game = {
    day: 1,
    population: 800,
    personnel: 100,
    zombies: 500,
    rescued: 0,
    alpha: 100,
    bravo: 100,
    mission: 0
};

// CHARACTER DATABASE

let characters = [
    {
        name: "Marcus Hale",
        age: 42,
        department: "Security",
        rank: "Captain",
        team: "Alpha",
        personality: "Disciplined and courageous",
        skills: "Leadership, planning",
        experience: "15 years"
    },
    {
        name: "Daniel Ross",
        age: 35,
        department: "Security",
        rank: "Squad Leader",
        team: "Alpha",
        personality: "Calm and strategic",
        skills: "Coordination, communication",
        experience: "10 years"
    },
    {
        name: "Elena Torres",
        age: 39,
        department: "Security",
        rank: "Captain",
        team: "Bravo",
        personality: "Protective and intelligent",
        skills: "Rescue coordination",
        experience: "13 years"
    },
    {
        name: "Maria Chen",
        age: 32,
        department: "Security",
        rank: "Squad Leader",
        team: "Bravo",
        personality: "Patient and organized",
        skills: "Civilian support",
        experience: "8 years"
    },
    {
        name: "Dr. Amelia Foster",
        age: 45,
        department: "Medical",
        rank: "Chief Medical Officer",
        personality: "Compassionate and focused",
        skills: "Medicine, hospital management",
        experience: "20 years"
    },
    {
        name: "Dr. Ryan Mitchell",
        age: 41,
        department: "Research",
        rank: "Research Director",
        personality: "Curious and analytical",
        skills: "Scientific research",
        experience: "16 years"
    },
    {
        name: "Olivia Parker",
        age: 37,
        department: "Logistics",
        rank: "Logistics Director",
        personality: "Organized and practical",
        skills: "Resource management",
        experience: "12 years"
    },
    {
        name: "Michael Stone",
        age: 44,
        department: "Construction",
        rank: "Construction Director",
        personality: "Reliable and determined",
        skills: "Engineering",
        experience: "18 years"
    },
    {
        name: "Daniel Kim",
        age: 36,
        department: "Electricity",
        rank: "Electricity Director",
        personality: "Creative and intelligent",
        skills: "Electrical engineering",
        experience: "11 years"
    },
    {
        name: "Sarah Wilson",
        age: 34,
        department: "Communications",
        rank: "Communications Director",
        personality: "Friendly and confident",
        skills: "Communications",
        experience: "9 years"
    },
    {
        name: "Robert Hayes",
        age: 40,
        department: "Agriculture",
        rank: "Agriculture Director",
        personality: "Hardworking and patient",
        skills: "Farming",
        experience: "14 years"
    },
    {
        name: "Grace Thompson",
        age: 38,
        department: "Education",
        rank: "Education Director",
        personality: "Helpful and inspiring",
        skills: "Teaching and management",
        experience: "13 years"
    }
];

// OPERATIONS LOG

function addLog(message) {
    const log = document.getElementById("log");

    if (!log) return;

    const entry = document.createElement("p");

    entry.textContent = `[Day ${game.day}] ${message}`;

    log.prepend(entry);
}

// UPDATE GAME DISPLAY

function updateGame() {
    setText("day", game.day);
    setText("population", game.population);
    setText("personnel", game.personnel);
    setText("zombies", game.zombies);
    setText("rescued", game.rescued);

    setText("alphaValue", game.alpha + "%");
    setText("bravoValue", game.bravo + "%");

    setWidth("alphaBar", game.alpha);
    setWidth("bravoBar", game.bravo);

    setWidth("missionBar", game.mission);

    setText("progressText", game.mission + "%");
    setText("missionStatus",
        game.mission >= 100 ? "Mission Complete" : "Mission In Progress"
    );
}

function setText(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }
}

function setWidth(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.style.width = Math.max(0, Math.min(100, value)) + "%";
    }
}

// TEAM ALPHA

function alphaDefend() {
    game.alpha = Math.min(100, game.alpha + 5);

    game.mission = Math.min(100, game.mission + 10);

    addLog("Team Alpha completed a perimeter inspection.");

    updateGame();
}

// TEAM BRAVO

function bravoRescue() {
    game.rescued += 5;

    game.population += 5;

    game.bravo = Math.max(0, game.bravo - 3);

    game.mission = Math.min(100, game.mission + 10);

    addLog("Team Bravo completed a civilian rescue operation.");

    updateGame();
}

// COORDINATE TEAMS

function coordinateTeams() {
    game.alpha = Math.min(100, game.alpha + 5);
    game.bravo = Math.min(100, game.bravo + 5);

    game.mission = Math.min(100, game.mission + 5);

    addLog("Both security teams completed a coordination exercise.");

    updateGame();
}

// REST TEAMS

function restTeams() {
    game.alpha = Math.min(100, game.alpha + 15);
    game.bravo = Math.min(100, game.bravo + 15);

    addLog("Both teams completed their scheduled rest period.");

    updateGame();
}

// CCTV

function monitorCCTV() {
    addLog("CCTV network inspection completed. No new alerts.");
}

// NEXT DAY

function nextDay() {
    game.day++;

    game.alpha = Math.min(100, game.alpha + 5);
    game.bravo = Math.min(100, game.bravo + 5);

    addLog("A new day begins in New Eden.");

    updateGame();
}

// CHARACTER DIRECTORY

function displayCharacters() {
    const directory = document.getElementById("characterDirectory");

    if (!directory) return;

    directory.innerHTML = "";

    characters.forEach(character => {
        const card = document.createElement("div");

        card.className = "character-card";

        const heading = document.createElement("h3");
        heading.textContent = character.name;

        const details = document.createElement("p");
        details.textContent =
            `Age: ${character.age} | Department: ${character.department}`;

        const rank = document.createElement("p");
        rank.textContent = `Rank: ${character.rank}`;

        const personality = document.createElement("p");
        personality.textContent = `Personality: ${character.personality}`;

        const skills = document.createElement("p");
        skills.textContent = `Skills: ${character.skills}`;

        card.append(heading, details, rank, personality, skills);

        directory.appendChild(card);
    });
}

// RECRUITMENT SYSTEM

function recruitCharacter() {
    if (game.population <= 0) {
        addLog("Recruitment unavailable: no available population.");
        return;
    }

    game.personnel += 1;

    addLog("A new civilian joined the New Eden security department.");

    updateGame();
}

// SAVE GAME

function saveGame() {
    localStorage.setItem("newEdenSave", JSON.stringify(game));

    addLog("Game saved successfully.");
}

// LOAD GAME

function loadGame() {
    const savedGame = localStorage.getItem("newEdenSave");

    if (!savedGame) {
        addLog("No saved game was found.");
        return;
    }

    try {
        game = JSON.parse(savedGame);
        updateGame();
        addLog("Saved game loaded successfully.");
    } catch (error) {
        addLog("Unable to load saved game.");
    }
}

// RESET GAME

function resetGame() {
    const confirmed = confirm("Restart New Eden?");

    if (!confirmed) return;

    game = {
        day: 1,
        population: 800,
        personnel: 100,
        zombies: 500,
        rescued: 0,
        alpha: 100,
        bravo: 100,
        mission: 0
    };

    updateGame();

    addLog("New Eden has restarted.");
}

// CONNECT BUTTONS

function connectButton(id, action) {
    const button = document.getElementById(id);

    if (button) {
        button.addEventListener("click", action);
    }
}

document.addEventListener("DOMContentLoaded", function () {

    connectButton("alphaBtn", alphaDefend);
    connectButton("bravoBtn", bravoRescue);
    connectButton("coordinateBtn", coordinateTeams);
    connectButton("restBtn", restTeams);
    connectButton("cctvBtn", monitorCCTV);
    connectButton("nextDayBtn", nextDay);
    connectButton("saveBtn", saveGame);
    connectButton("loadBtn", loadGame);
    connectButton("resetBtn", resetGame);

    displayCharacters();
    updateGame();

    addLog("Welcome to New Eden Command Centre.");
});