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

loadPlants("beet1_plants", "#beet1-plants");
loadPlants("beet2_plants", "#beet2-plants");
loadPlants("beet3_plants", "#beet3-plants");
loadPlants("beet4_plants", "#beet4-plants");
loadPlants("beet5_plants", "#beet5-plants");
loadPlants("beet6_plants", "#beet6-plants");

loadPlants("hochbeet1_plants", "#hochbeet1-plants");
loadPlants("hochbeet2_plants", "#hochbeet2-plants");
loadPlants("hochbeet3_plants", "#hochbeet3-plants");
loadPlants("hochbeet4_plants", "#hochbeet4-plants");
loadPlants("hochbeet5_plants", "#hochbeet5-plants");
loadPlants("hochbeet6_plants", "#hochbeet6-plants");

loadPlants("container_plants", "#container-plants");