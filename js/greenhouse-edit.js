if (typeof pageKey === "undefined") {
    console.error("pageKey fehlt");
}

const plantEmojis = {
    Tomate: "🍅",
    Gurke: "🥒",
    Paprika: "🫑",
    Chili: "🌶️",
    Basilikum: "🌿",
    Salat: "🥬",
    Erdbeere: "🍓",
    Karotte: "🥕",
    Kartoffeln: "🥔",
    Brokkoli: "🥦",
    Blumenkohl: "🥬",
    Rosenkohl: "🥬",
    Kohlrabi: "🥬",
    Spinat: "🥬",
    Rucola: "🌿",
    Feldsalat: "🥬",
    Zwiebel: "🧅",
    Knoblauch: "🧄",
    Porree: "🧅",
    Sellerie: "🌿",
    Fenchel: "🌿",
    Erbse: "🫛",
    Buschbohne: "🫛",
    Stangenbohne: "🫛",
    Mais: "🌽",
    Petersilie: "🌿",
    Schnittlauch: "🌿",
    Dill: "🌿",
    Thymian: "🌿",
    Rosmarin: "🌿",
    Oregano: "🌿",
    Majoran: "🌿",
    Minze: "🌿",
    Salbei: "🌿",
    Lavendel: "🪻",
    Koriander: "🌿",
    Blaubeere: "🫐",
    Himbeere: "🍓",
    Brombeere: "🫐",
    Johannisbeere: "🍒",
    Stachelbeere: "🟢",
    Weintraube: "🍇",
    Kiwi: "🥝",
    Physalis: "🟠",
    Melone: "🍈",
    Wassermelone: "🍉",
    Cannabis: "🌿"
};

function savePageData() {
    const data = {};

    document.querySelectorAll(".detail-card").forEach((card) => {

        if (card.classList.contains("analysis-card")) return;

        const title = card.querySelector("h2").textContent.trim();
        const list = card.querySelector("ul");
        const paragraphs = card.querySelectorAll("p");

        if (list) {
            const items = Array.from(list.querySelectorAll("li")).map(li =>
                li.textContent.trim()
            );

            data[title] = items;

            if (title.includes("Pflanzenbestand")) {
                let overviewKey = null;

                if (pageKey === "sysGardenGH1") overviewKey = "gh1_plants";
                if (pageKey === "sysGardenGH2") overviewKey = "gh2_plants";

                if (pageKey === "sysGardenBeet1") overviewKey = "beet1_plants";
                if (pageKey === "sysGardenBeet2") overviewKey = "beet2_plants";
                if (pageKey === "sysGardenBeet3") overviewKey = "beet3_plants";
                if (pageKey === "sysGardenBeet4") overviewKey = "beet4_plants";
                if (pageKey === "sysGardenBeet5") overviewKey = "beet5_plants";
                if (pageKey === "sysGardenBeet6") overviewKey = "beet6_plants";

                if (pageKey === "sysGardenHochbeet1") overviewKey = "hochbeet1_plants";
                if (pageKey === "sysGardenHochbeet2") overviewKey = "hochbeet2_plants";
                if (pageKey === "sysGardenHochbeet3") overviewKey = "hochbeet3_plants";
                if (pageKey === "sysGardenHochbeet4") overviewKey = "hochbeet4_plants";
                if (pageKey === "sysGardenHochbeet5") overviewKey = "hochbeet5_plants";
                if (pageKey === "sysGardenHochbeet6") overviewKey = "hochbeet6_plants";

                if (pageKey === "sysGardenContainer") overviewKey = "container_plants";

                if (overviewKey) {
                    localStorage.setItem(overviewKey, JSON.stringify(items));
                }
            }

        } else {
            data[title] = Array.from(paragraphs).map(p =>
                p.textContent.trim()
            );
        }
    });

    localStorage.setItem(pageKey, JSON.stringify(data));
}

function loadPageData() {
    const saved = JSON.parse(localStorage.getItem(pageKey));

    if (!saved) return;

    document.querySelectorAll(".detail-card").forEach((card) => {

        if (card.classList.contains("analysis-card")) return;

        const title = card.querySelector("h2").textContent.trim();

        if (!saved[title]) return;

        const list = card.querySelector("ul");
        const paragraphs = card.querySelectorAll("p");

        if (list) {
            list.innerHTML = "";

            saved[title].forEach((item) => {
                const li = document.createElement("li");
                li.textContent = item;
                list.appendChild(li);
            });
        } else {
            paragraphs.forEach((p) => p.remove());

            saved[title].forEach((line) => {
                const p = document.createElement("p");
                p.textContent = line;
                card.appendChild(p);
            });
        }
    });
}

function createModal() {
    const modal = document.createElement("div");
    modal.className = "edit-modal hidden";
    modal.style.pointerEvents = "none";

    modal.innerHTML = `
        <div class="edit-modal-box">
            <h3>Bearbeiten</h3>

            <input type="text" id="plantSearchInput" placeholder="Pflanze suchen...">
            <div id="searchResults"></div>
            <div id="selectedPlants"></div>
            <textarea id="textEditor" rows="8"></textarea>

            <div class="modal-actions">
                <button id="cancelEdit">Abbrechen</button>
                <button id="saveEdit">Speichern</button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    return modal;
}

const modal = createModal();

const plantSearchInput = document.getElementById("plantSearchInput");
const searchResults = document.getElementById("searchResults");
const selectedPlants = document.getElementById("selectedPlants");
const textEditor = document.getElementById("textEditor");
const cancelEdit = document.getElementById("cancelEdit");
const saveEdit = document.getElementById("saveEdit");

let currentCard = null;
let currentMode = null;
let selectedPlantList = [];

function renderSelectedPlants() {
    selectedPlants.innerHTML = "";

    selectedPlantList.forEach((plant, index) => {
        const tag = document.createElement("div");
        tag.className = "plant-tag";
        tag.innerHTML = `
            ${plant}
            <span data-index="${index}">✕</span>
        `;
        selectedPlants.appendChild(tag);
    });

    selectedPlants.querySelectorAll("span").forEach((btn) => {
        btn.addEventListener("click", () => {
            selectedPlantList.splice(btn.dataset.index, 1);
            renderSelectedPlants();
        });
    });
}

function searchPlants(query) {
    searchResults.innerHTML = "";

    if (!query.trim()) {
        searchResults.style.display = "none";
        return;
    }

    const results = plantsDatabase.filter((plant) =>
        plant.name.toLowerCase().includes(query.toLowerCase())
    );

    searchResults.style.display = "flex";

    results.slice(0, 8).forEach((plant) => {
        const emoji = plantEmojis[plant.name] || "🌱";

        const item = document.createElement("div");
        item.className = "search-item";
        item.textContent = `${emoji} ${plant.name}`;

        item.addEventListener("click", () => {
            const plantEntry = `${emoji} ${plant.name}`;

            if (!selectedPlantList.includes(plantEntry)) {
                selectedPlantList.push(plantEntry);
                renderSelectedPlants();
            }

            plantSearchInput.value = "";
            searchResults.innerHTML = "";
            searchResults.style.display = "none";
        });

        searchResults.appendChild(item);
    });
}

document.querySelectorAll(".edit-btn").forEach((button) => {
    button.addEventListener("click", () => {
        currentCard = button.closest(".detail-card");

        const list = currentCard.querySelector("ul");
        const paragraphs = currentCard.querySelectorAll("p");

        modal.classList.remove("hidden");
        modal.style.pointerEvents = "auto";

        const title = currentCard.querySelector("h2").textContent.trim();

        if (list && title.includes("Pflanzenbestand")) {
            currentMode = "plants";

            plantSearchInput.style.display = "block";
            selectedPlants.style.display = "flex";
            textEditor.style.display = "none";

            selectedPlantList = Array.from(list.querySelectorAll("li")).map(li =>
                li.textContent.trim()
            );

            renderSelectedPlants();

            plantSearchInput.value = "";
            searchResults.innerHTML = "";
            searchResults.style.display = "none";

        } else {
            currentMode = "text";

            plantSearchInput.style.display = "none";
            searchResults.style.display = "none";
            selectedPlants.style.display = "none";
            textEditor.style.display = "block";

            textEditor.value = Array.from(paragraphs)
                .map(p => p.textContent.trim())
                .join("\n");
        }
    });
});

plantSearchInput.addEventListener("input", () => {
    searchPlants(plantSearchInput.value);
});

cancelEdit.addEventListener("click", () => {
    modal.classList.add("hidden");
    modal.style.pointerEvents = "none";
    searchResults.style.display = "none";
});

saveEdit.addEventListener("click", () => {
    if (!currentCard) return;

    if (currentMode === "plants") {
        const list = currentCard.querySelector("ul");
        list.innerHTML = "";

        selectedPlantList.forEach((plant) => {
            const li = document.createElement("li");
            li.textContent = plant;
            list.appendChild(li);
        });
    }

    if (currentMode === "text") {
        currentCard.querySelectorAll("p").forEach(p => p.remove());

        textEditor.value
            .split("\n")
            .filter(line => line.trim())
            .forEach((line) => {
                const p = document.createElement("p");
                p.textContent = line;
                currentCard.appendChild(p);
            });
    }

    savePageData();
    renderPlantAnalysis();

    modal.classList.add("hidden");
    modal.style.pointerEvents = "none";
    searchResults.style.display = "none";
});

function renderPlantAnalysis() {
    const analysisBox = document.getElementById("plantAnalysis");

    if (!analysisBox) return;

    const plantCard = Array.from(document.querySelectorAll(".detail-card"))
        .find(card =>
            card.querySelector("h2")?.textContent.includes("Pflanzenbestand")
        );

    if (!plantCard) return;

    const plants = Array.from(
        plantCard.querySelectorAll("ul li")
    ).map(li => li.textContent.trim());

    if (!plants.length) {

    analysisBox.innerHTML =
        "<p>Noch keine Pflanzen ausgewählt.</p>";

    const taskBox = document.getElementById("greenhouseTasks");

    if (taskBox) {
        taskBox.innerHTML =
            "<li>Keine Aufgaben vorhanden.</li>";
    }

    return;
}

    let html = "";
    let conflicts = [];

    analysisBox.innerHTML = "";

    plants.forEach((plantEntry) => {
        const cleanName = plantEntry.replace(/^[^\p{L}]+/u, "").trim();

        const plant = plantsDatabase.find(p =>
            p.name.toLowerCase() === cleanName.toLowerCase()
        );

        if (!plant) return;

        const zehrer = plant.category || "unbekannt";

        const typeIcon =
            zehrer === "stark" ? "🔴" :
            zehrer === "mittel" ? "🟡" :
            "🟢";

        const good = plant.goodNeighbors || [];
        const bad = plant.badNeighbors || [];

        const sunlight = plant.sunlight || "Keine Daten";
        const water = plant.water || "Keine Daten";
        const harvest = plant.harvest || "Keine Daten";
        const warnings = plant.warnings || [];
        const care = plant.care || [];

        plants.forEach((otherEntry) => {
            const otherName = otherEntry.replace(/^[^\p{L}]+/u, "").trim();

            if (otherName === cleanName) return;

            if (bad.includes(otherName)) {
                conflicts.push(`${cleanName} + ${otherName}`);
            }
        });

        html += `
            <div class="analysis-item">
                <h3>${plantEntry}</h3>
                <p>${typeIcon} ${zehrer}zehrer</p>
                <p>☀️ Standort: ${sunlight}</p>
                <p>💧 Wasserbedarf: ${water}</p>
                <p>✅ Gute Nachbarn: ${good.join(", ") || "Keine Daten"}</p>
                <p>❌ Schlechte Nachbarn: ${bad.join(", ") || "Keine Daten"}</p>
                <p>📅 Aussaat: ${plant.sowing || "Keine Daten"}</p>
                <p>🌱 Auspflanzen: ${plant.plantOut || "Keine Daten"}</p>
                <p>🍅 Ernte: ${harvest}</p>
                <p>🛠 Pflege: ${care.join(", ") || "Keine Daten"}</p>
                <p>⚠️ Hinweise: ${warnings.join(", ") || "Keine Daten"}</p>
            </div>
        `;
    });

    const uniqueConflicts = [...new Set(conflicts)];

    let warningHtml = "";

    if (uniqueConflicts.length) {
        warningHtml = `
            <div class="analysis-warning">
                <h3>⚠️ Mischkultur-Konflikt</h3>
                ${uniqueConflicts.map(c => `<p>${c}</p>`).join("")}
            </div>
        `;
    }

analysisBox.innerHTML =
    warningHtml + (html || "<p>Keine Daten gefunden.</p>");

    renderTasks();
}

function renderTasks() {

    const taskBox = document.getElementById("greenhouseTasks");

    if (!taskBox) return;

    const plantCard = Array.from(document.querySelectorAll(".detail-card"))
        .find(card =>
            card.querySelector("h2")?.textContent.includes("Pflanzenbestand")
        );

    if (!plantCard) return;

    const plants = Array.from(
        plantCard.querySelectorAll("ul li")
    ).map(li =>
        li.textContent.replace(/^[^\p{L}]+/u, "").trim()
    );

    const taskList = [];

    plants.forEach((plantName) => {

        const plant = plantsDatabase.find(p =>
            p.name.toLowerCase() === plantName.toLowerCase()
        );

        if (!plant || !plant.tasks) return;

        plant.tasks.forEach(task => {
            taskList.push(task);
        });
    });

    const uniqueTasks = [...new Set(taskList)];

    taskBox.innerHTML = "";

    if (!uniqueTasks.length) {
        taskBox.innerHTML = "<li>Keine Aufgaben vorhanden.</li>";
        return;
    }

    uniqueTasks.forEach((task) => {
        const li = document.createElement("li");
        li.textContent = task;
        taskBox.appendChild(li);
    });
}

loadPageData();
renderPlantAnalysis();
renderTasks();