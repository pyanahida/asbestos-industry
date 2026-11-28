import { DOM } from "./doms.js";
import { save, load } from "./storage.js";

export function main() {

let data = {
    asbestos: 0,
    processed_asbestos: 0,
    asbestos_plate_embryo: 0,
    fuel: 0,
    asbestos_plate: 0,
    rock: 0,
    pure_rock: 0,
    rock_brick: 0,
    asbestos_brick: 0,
    sclerotic_asbestos_brick: 0,
    bar: 0,
    money: 0
};

// Defines
function get(name, n) {
    data[name] += n;
    render();
    save(data, "data");
}

function render() {
    let temp = "";
    
    // Traverse
    for (const i in data) {
        // Convert underscores to spaces
        const parsedName = i.replace(/_/g, " ");
        
        // Capitalize the First Letter
        const showName = (
            parsedName.slice(0, 1).toUpperCase() +
            parsedName.slice(1)
        )
        
        temp += `${showName}: ${data[i]}\n`;
    }
    
    DOM.Bag.textContent = temp;
}

function switchPage(to) {
    const divs = document.querySelectorAll('div.page');
    divs.forEach(div => {
        // Switch
        if (div.id === to) {
            div.hidden = false;
        } else {
            div.hidden = true;
        }
    });
}

// Check whether the specified quantity of the specified item is available
function haveItems(items) {
    for (const i in items) {
        if (items[i] > data[i]) return false;
    }
    return true;
}

// Buy
function buy(consume, obtain) {
    if (!(haveItems(consume))) {
        alert("Insufficient resources");
        return;
    }
    
    for (const i in consume) {
        data[i] -= consume[i];
    }
    for (const i in obtain) {
        data[i] += obtain[i];
    }
    
    save(data, "data");
    render();
}

// Onclick main
DOM.MineAsb.addEventListener('click', () => { get('asbestos', 1); });
DOM.MineRock.addEventListener('click', () => { get('rock', 1); });
DOM.GotoShop.addEventListener('click', () => { switchPage('shop'); });
DOM.GotoHome.addEventListener('click', () => { switchPage('home'); });
// Sellings
DOM.SellAsb.addEventListener('click', () => { buy({asbestos: 1}, {money: 100}); });
// Buyings
DOM.ProcessAsb.addEventListener('click', () => { buy({asbestos: 1, money: 80}, {processed_asbestos: 8}); });
DOM.MakeEmbryo.addEventListener('click', () => { buy({processed_asbestos: 4}, {asbestos_plate_embryo: 1}); });
DOM.BuyFuel.addEventListener('click', () => { buy({money: 60}, {fuel: 8000}); });
DOM.BuyBar.addEventListener('click', () => { buy({money: 8}, {bar: 1}); });
DOM.SmeltAsb.addEventListener('click', () => { buy({fuel: 1000, asbestos_plate_embryo: 1}, {asbestos_plate: 1}); });
DOM.SmeltRock.addEventListener('click', () => { buy({fuel: 1000, rock: 1}, {pure_rock: 1}); });
DOM.ProcessRock.addEventListener('click', () => { buy({pure_rock: 4}, {rock_brick: 4}); });
DOM.MakeAsbBrick.addEventListener('click', () => { buy({pure_rock: 1, asbestos_plate_embryo: 1}, {asbestos_brick: 1}); });
DOM.ProcessAsbBrick.addEventListener('click', () => { buy({asbestos_brick: 1, asbestos_plate: 1}, {sclerotic_asbestos_brick: 1}); });

// Loaded
window.addEventListener('load', () => {
    load(data, "data");
    render();
});

}