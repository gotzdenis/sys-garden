function loadPlants(key, selector) {
    const saved = localStorage.getItem(key);

    if (!saved) return;

    const list = document.querySelector(selector);

    if (!list) return;

    const items = JSON.parse(saved);

    list.innerHTML = "";

    items.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
    });
}

loadPlants("gh1_plants", "#gh1-plants");
loadPlants("gh2_plants", "#gh2-plants");