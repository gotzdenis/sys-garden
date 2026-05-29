const beds = document.querySelectorAll(".bed");
const modal = document.getElementById("bedModal");
const closeModal = document.getElementById("closeModal");

const modalTitle = document.getElementById("modalTitle");
const modalPlant = document.getElementById("modalPlant");
const modalVariety = document.getElementById("modalVariety");
const modalCategory = document.getElementById("modalCategory");
const modalStatus = document.getElementById("modalStatus");
const modalNote = document.getElementById("modalNote");
const modalSowing = document.getElementById("modalSowing");
const modalPlantOut = document.getElementById("modalPlantOut");
const modalGoodNeighbors = document.getElementById("modalGoodNeighbors");
const modalBadNeighbors = document.getElementById("modalBadNeighbors");
const recommendationBox = document.getElementById("recommendationBox");
const recommendedCategory = document.getElementById("recommendedCategory");
const recommendedPlants = document.getElementById("recommendedPlants");
const rotationWarning = document.getElementById("rotationWarning");

const editBtn = document.querySelector(".edit-btn");
const editForm = document.getElementById("editForm");
const saveBtn = document.getElementById("saveBtn");
const resetBtn = document.getElementById("resetBtn");

const editPlant = document.getElementById("editPlant");
const plantSearch = document.getElementById("plantSearch");
const editVariety = document.getElementById("editVariety");
const editStatus = document.getElementById("editStatus");
const editCategory = document.getElementById("editCategory");
const editNote = document.getElementById("editNote");

const hoverTooltip = document.getElementById("hoverTooltip");
const tooltipTitle = document.getElementById("tooltipTitle");
const tooltipPlant = document.getElementById("tooltipPlant");
const tooltipVariety = document.getElementById("tooltipVariety");

let currentBed = null;

function fillPlantDropdown(filter = "") {
    editPlant.innerHTML = "";

    const filteredPlants = plantsDatabase.filter((plant) =>
        plant.name.toLowerCase().includes(filter.toLowerCase())
    );

    filteredPlants.forEach((plant) => {
        const option = document.createElement("option");
        option.value = plant.name;
        option.textContent = plant.name;
        editPlant.appendChild(option);
    });

    const freeOption = document.createElement("option");
    freeOption.value = "frei";
    freeOption.textContent = "frei";
    editPlant.appendChild(freeOption);
}

const defaultGardenData = {
    HB1: {
        plant: "Salat",
        variety: "Kopfsalat",
        category: "schwach",
        status: "wächst",
        note: "morgen gießen",
        lastYear: "mittel"
    },
    HB2: {
        plant: "Cannabis",
        variety: "Purple",
        category: "stark",
        status: "vegetativ",
        note: "beobachten",
        lastYear: "frei"
    },
    HB3: {
        plant: "frei",
        variety: "-",
        category: "frei",
        status: "verfügbar",
        note: "noch planen",
        lastYear: "stark"
    },
    HB4: {
        plant: "frei",
        variety: "-",
        category: "frei",
        status: "verfügbar",
        note: "noch planen",
        lastYear: "schwach"
    },
    HB5: {
        plant: "frei",
        variety: "-",
        category: "frei",
        status: "verfügbar",
        note: "noch planen",
        lastYear: "frei"
    },
    HB6: {
        plant: "frei",
        variety: "-",
        category: "frei",
        status: "verfügbar",
        note: "noch planen",
        lastYear: "frei"
    },
    GB1: {
        plant: "Brokkoli",
        variety: "-",
        category: "stark",
        status: "Anzucht geplant",
        note: "bald umsetzen",
        lastYear: "frei"
    },
    GB2: {
        plant: "Kohlrabi",
        variety: "-",
        category: "mittel",
        status: "Anzucht geplant",
        note: "bald umsetzen",
        lastYear: "frei"
    },
    GB3: {
        plant: "Kartoffeln",
        variety: "Annabelle",
        category: "stark",
        status: "wächst",
        note: "anhäufeln",
        lastYear: "mittel"
    },
    GB4: {
        plant: "Blumenkohl",
        variety: "-",
        category: "stark",
        status: "Anzucht geplant",
        note: "bald umsetzen",
        lastYear: "frei"
    },
    GB5: {
        plant: "Rosenkohl",
        variety: "-",
        category: "stark",
        status: "Anzucht",
        note: "langsame Entwicklung beobachten",
        lastYear: "frei"
    },
    GB6: {
        plant: "Mangold",
        variety: "-",
        category: "mittel",
        status: "Anzucht",
        note: "später auspflanzen",
        lastYear: "schwach"
    }
};

let gardenData =
    JSON.parse(localStorage.getItem("sysGardenData")) || defaultGardenData;

    localStorage.setItem(
    "sysGardenData",
    JSON.stringify(gardenData)
);

if (editPlant) {
    fillPlantDropdown();
}

function getCategoryLabel(category) {
    const labels = {
        stark: "Starkzehrer 🟥",
        mittel: "Mittelzehrer 🟨",
        schwach: "Schwachzehrer 🟩",
        frei: "Frei ⚪"
    };

    return labels[category] || "-";
}

function getPlantData(plantName) {
    return plantsDatabase.find((plant) => plant.name === plantName);
}

function getRecommendedCategories(lastYear) {
    switch (lastYear) {
        case "stark":
            return ["schwach"];
        case "mittel":
            return ["stark", "schwach"];
        case "schwach":
            return ["mittel", "stark"];
        default:
            return ["stark", "mittel", "schwach"];
    }
}

function getRecommendedPlants(categories) {
    return plantsDatabase
        .filter((plant) => categories.includes(plant.category))
        .slice(0, 5)
        .map((plant) => plant.name);
}

function updateBedColor(bedElement, category) {
    bedElement.classList.remove("stark", "mittel", "schwach", "frei");
    bedElement.classList.add(category);
}

function updatePlantPreview(plantName) {
    const plantData = getPlantData(plantName);

    if (!plantData) {
        modalSowing.textContent = "-";
        modalPlantOut.textContent = "-";
        modalGoodNeighbors.textContent = "-";
        modalBadNeighbors.textContent = "-";
        modalCategory.textContent = getCategoryLabel("frei");
        editCategory.value = "frei";
        return;
    }

    modalSowing.textContent = plantData.sowing;
    modalPlantOut.textContent = plantData.plantOut;
    modalGoodNeighbors.textContent =
        plantData.goodNeighbors.length > 0
            ? plantData.goodNeighbors.join(", ")
            : "-";
    modalBadNeighbors.textContent =
        plantData.badNeighbors.length > 0
            ? plantData.badNeighbors.join(", ")
            : "-";

    modalCategory.textContent = getCategoryLabel(plantData.category);
    editCategory.value = plantData.category;
}

function updateModal(bedName) {
    const data = gardenData[bedName];

    modalTitle.textContent = `${bedName} 🌱`;
    modalPlant.textContent = data.plant;
    modalVariety.textContent = data.variety;
    modalCategory.textContent = getCategoryLabel(data.category);
    modalStatus.textContent = data.status;
    modalNote.textContent = data.note;

    updatePlantPreview(data.plant);

    modalCategory.className = "";
    modalCategory.classList.add(`category-${data.category}`);

    if (data.lastYear === "stark") {
        rotationWarning.classList.remove("hidden");
    } else {
        rotationWarning.classList.add("hidden");
    }

    if (data.plant === "frei") {
        const categories = getRecommendedCategories(data.lastYear);
        const plants = getRecommendedPlants(categories);

        recommendationBox.classList.remove("hidden");

        recommendedCategory.textContent =
            data.lastYear === "frei"
                ? "Alle Kategorien möglich 🌱"
                : categories.map(getCategoryLabel).join(" / ");

        recommendedPlants.textContent =
            plants.length > 0 ? plants.join(", ") : "-";
    } else {
        recommendationBox.classList.add("hidden");
    }
}

function closeGardenModal() {
    modal.classList.add("hidden");
    editForm.classList.add("hidden");
}

beds.forEach((bed) => {
    const bedName = bed.textContent.trim();
    const data = gardenData[bedName];

    if (!data) return;

    updateBedColor(bed, data.category);

    bed.addEventListener("mouseenter", () => {
        tooltipTitle.textContent = bedName;
        tooltipPlant.textContent = data.plant;
        tooltipVariety.textContent = data.plant === "frei" ? "" : data.variety;
        hoverTooltip.style.display = "block";
    });

    bed.addEventListener("mousemove", (event) => {
        hoverTooltip.style.left = `${event.clientX + 20}px`;
        hoverTooltip.style.top = `${event.clientY + 20}px`;
    });

    bed.addEventListener("mouseleave", () => {
        hoverTooltip.style.display = "none";
    });

    bed.addEventListener("click", () => {
        currentBed = bedName;
        updateModal(bedName);
        closeGardenModal();
        modal.classList.remove("hidden");
    });
});

if (editBtn) {

editBtn.addEventListener("click", () => {

    if (!currentBed) return;

    const data = gardenData[currentBed];

    plantSearch.value = "";
    fillPlantDropdown();

    editPlant.value = data.plant;
    editVariety.value = data.variety;
    editStatus.value = data.status;
    editCategory.value = data.category;
    editNote.value = data.note;

    editForm.classList.remove("hidden");
});

}

if (plantSearch && editPlant) {

    plantSearch.addEventListener("input", () => {

        fillPlantDropdown(plantSearch.value);

        if (editPlant.options.length > 0) {

            editPlant.selectedIndex = 0;
            updatePlantPreview(editPlant.value);
        }
    });

    editPlant.addEventListener("change", () => {
        updatePlantPreview(editPlant.value);
    });
}

if (saveBtn) {

    saveBtn.addEventListener("click", () => {

        if (!currentBed) return;

        gardenData[currentBed] = {
            ...gardenData[currentBed],
            plant: editPlant.value,
            variety: editVariety.value,
            status: editStatus.value,
            category: editCategory.value,
            note: editNote.value
        };

        localStorage.setItem(
            "sysGardenData",
            JSON.stringify(gardenData)
        );

        const bedElement = [...beds].find(
            (bed) => bed.textContent.trim() === currentBed
        );

        updateBedColor(
            bedElement,
            gardenData[currentBed].category
        );

        updateModal(currentBed);

        editForm.classList.add("hidden");
    });
}

if (resetBtn) {

    resetBtn.addEventListener("click", () => {

        if (!currentBed) return;

        gardenData[currentBed] = {
            ...gardenData[currentBed],
            plant: "frei",
            variety: "-",
            status: "verfügbar",
            category: "frei",
            note: "noch planen"
        };

        localStorage.setItem(
            "sysGardenData",
            JSON.stringify(gardenData)
        );

        const bedElement = [...beds].find(
            (bed) => bed.textContent.trim() === currentBed
        );

        updateBedColor(bedElement, "frei");

        updateModal(currentBed);

        editPlant.value = "frei";
        editVariety.value = "-";
        editStatus.value = "verfügbar";
        editCategory.value = "frei";
        editNote.value = "noch planen";

        editForm.classList.add("hidden");
    });
}

if (closeModal) {

    closeModal.addEventListener(
        "click",
        closeGardenModal
    );
}

if (modal) {

    modal.addEventListener("click", (event) => {

        if (event.target === modal) {
            closeGardenModal();
        }
    });
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeGardenModal();
    }
});

function getGlobalGardenStatus() {

    const activeBeds = Object.values(gardenData).filter(
        bed => bed.plant !== "frei"
    );

    const strongPlants = activeBeds.filter(
        bed => bed.category === "stark"
    );

    const mediumPlants = activeBeds.filter(
        bed => bed.category === "mittel"
    );

    const weakPlants = activeBeds.filter(
        bed => bed.category === "schwach"
    );

    const warnings = [];

    activeBeds.forEach((bed) => {

        const plantData = getPlantData(bed.plant);

        if (!plantData) return;

        if (
            plantData.water === "hoch" ||
            plantData.water === "sehr hoch"
        ) {
            warnings.push(`💧 ${bed.plant} braucht viel Wasser`);
        }

        if (plantData.warnings?.length) {
            plantData.warnings.forEach((warning) => {
                warnings.push(`⚠️ ${bed.plant}: ${warning}`);
            });
        }
    });

    return {
        activeBeds: activeBeds.length,
        strongPlants: strongPlants.length,
        mediumPlants: mediumPlants.length,
        weakPlants: weakPlants.length,
        warnings: [...new Set(warnings)]
    };
}

function renderDashboard() {

    const bedsData =
        JSON.parse(localStorage.getItem("sysGardenData")) || {};

    const gh1Data =
        JSON.parse(localStorage.getItem("sysGardenGH1")) || {};

    const gh2Data =
        JSON.parse(localStorage.getItem("sysGardenGH2")) || {};

    const allPlants = [];

    /* Beete */

    Object.values(bedsData).forEach((bed) => {

        if (bed.plant && bed.plant !== "frei") {

            allPlants.push({
                plant: bed.plant,
                category: bed.category
            });
        }
    });

    /* GH1 */

    if (gh1Data.plants?.length) {

        gh1Data.plants.forEach((plant) => {

            const plantData = plantsDatabase.find(
                p => p.name === plant
            );

            allPlants.push({
                plant,
                category: plantData?.category || "unbekannt"
            });
        });
    }

    /* GH2 */

    if (gh2Data.plants?.length) {

        gh2Data.plants.forEach((plant) => {

            const plantData = plantsDatabase.find(
                p => p.name === plant
            );

            allPlants.push({
                plant,
                category: plantData?.category || "unbekannt"
            });
        });
    }

    const strongPlants =
        allPlants.filter(p => p.category === "stark");

    const mediumPlants =
        allPlants.filter(p => p.category === "mittel");

    const weakPlants =
        allPlants.filter(p => p.category === "schwach");

    document.getElementById("activeBedsCount").textContent =
        allPlants.length;

    document.getElementById("strongPlantsCount").textContent =
        strongPlants.length;

    document.getElementById("mediumPlantsCount").textContent =
        mediumPlants.length;

    document.getElementById("weakPlantsCount").textContent =
        weakPlants.length;
}

function renderTodayTasks() {

    const taskBox =
        document.getElementById("todayTasks");

    if (!taskBox) return;

    taskBox.innerHTML = "";

    const bedsData =
        JSON.parse(localStorage.getItem("sysGardenData")) || {};

    const gh1Data =
        JSON.parse(localStorage.getItem("sysGardenGH1")) || {};

    const gh2Data =
        JSON.parse(localStorage.getItem("sysGardenGH2")) || {};

    const allPlants = [];

    Object.values(bedsData).forEach((bed) => {

        if (bed.plant && bed.plant !== "frei") {
            allPlants.push(bed.plant);
        }
    });

    if (gh1Data.plants?.length) {
        allPlants.push(...gh1Data.plants);
    }

    if (gh2Data.plants?.length) {
        allPlants.push(...gh2Data.plants);
    }

    const tasks = [];

    allPlants.forEach((plantName) => {

        const plantData = plantsDatabase.find(
            p => p.name === plantName
        );

        if (!plantData?.tasks) return;

        plantData.tasks.forEach((task) => {
            tasks.push(task);
        });
    });

    const uniqueTasks = [...new Set(tasks)];

    if (!uniqueTasks.length) {

        taskBox.innerHTML =
            "<li>Keine Aufgaben vorhanden.</li>";

        return;
    }

    uniqueTasks.forEach((task) => {

        const li = document.createElement("li");

        li.textContent = task;

        taskBox.appendChild(li);
    });
}

if (document.getElementById("activeBedsCount")) {
    renderDashboard();
}

if (document.getElementById("todayTasks")) {
    renderTodayTasks();
}