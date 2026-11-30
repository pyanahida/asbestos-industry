import { DOM, CONST } from "./doms.js";
import { randint, switchPage, forward } from "./rand.js";
import { save, load } from "./storage.js";

export function main() {

let data = {
    asbestos: 0,
    asbestos_brick: 0,
    asbestos_plate: 0,
    asbestos_plate_embryo: 0,
    bar: 0,
    disposable_glove: 0,
    disposable_scraper: 0,
    fiberglass: 0,
    fuel: 0,
    glass: 0,
    medicine: 0,
    molten_glass: 0,
    processed_asbestos: 0,
    pure_rock: 0,
    rock: 0,
    rock_brick: 0,
    sand: 0,
    sclerotic_asbestos_brick: 0,
    string: 0,
    money: 0,
    hp: CONST.MaxHp,
    monster_hp: CONST.MonsterMaxHp,
    monsters: 0 // count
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
        if (CONST.Whitelist.includes(i)) {
            continue;
        }
        
        // Convert underscores to spaces
        const parsedName = i.replace(/_/g, " ");
        
        // Capitalize the First Letter
        const showName = (
            parsedName.slice(0, 1).toUpperCase() +
            parsedName.slice(1)
        );
        
        temp += `${showName}: ${data[i]}\n`;
    }
    
    DOM.Bag.textContent = temp;
    
    // 2
    DOM.Hp.textContent = "❤️".repeat(Math.floor(data.hp / 20));
    DOM.MonsterHp.textContent = `${data.monster_hp} / ${CONST.MonsterMaxHp}`;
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

// Recover hp
function recover(consume, add) {
    if (data.hp >= CONST.MaxHp) {
        alert("Health is full.");
        return;
    }
    
    if (data[consume] > 0) {
        data[consume]--;
        data.hp += add;
        if (data.hp > CONST.MaxHp) data.hp = CONST.MaxHp;
    } else {
        alert(`Insufficient drug: ${data[consume]}`);
    }
    
    render();
    save(data, "data");
}

// Fight monsters
function kill(type) {
    const damage = CONST.DamageTable[type];
    
    // Hurt
    data.monster_hp -= damage;
    
    // Died
    if (data.monster_hp <= 0) {
        data.monster_hp = CONST.MonsterMaxHp;
        data.monsters++;
        data.string += randint(2, 4);
    }
    // Live
    else {
        // pass
    }
    
    render();
    save(data, "data");
}


// Onclick main
DOM.MineAsb.addEventListener('click', () => { get('asbestos', 1); });
DOM.MineRock.addEventListener('click', () => { get('rock', 1); });
DOM.MineSand.addEventListener('click', () => { get('sand', 1); });
DOM.GotoShop.addEventListener('click', () => { switchPage('shop'); });
DOM.GotoFight.addEventListener('click', () => { switchPage('fight'); });
DOM.GotoHome.addEventListener('click', () => { switchPage('home'); });
DOM.GotoHome2.addEventListener('click', () => { switchPage('home'); });
DOM.Repo.addEventListener('click', () => { window.location.href = 'https://github.com/pyanahida/asbestos-industry'; });
// Sellings
DOM.SellAsb.addEventListener('click', () => { buy({asbestos: 1}, {money: 100}); });
// Buyings
DOM.BuyFuel.addEventListener('click', () => { buy({money: 60}, {fuel: 8000}); });
DOM.BuyBar.addEventListener('click', () => { buy({money: 8}, {bar: 1}); });
DOM.BuyGlove.addEventListener('click', () => { buy({money: 10}, {disposable_glove: 50}); });
DOM.BuyMedicine.addEventListener('click', () => { buy({money: 50}, {medicine: 1}); });
// Processings
DOM.ProcessAsb.addEventListener('click', () => { buy({asbestos: 1, disposable_scraper: 8}, {processed_asbestos: randint(6, 10)}); });
DOM.ProcessRock.addEventListener('click', () => { buy({pure_rock: 4}, {rock_brick: 4}); });
DOM.ProcessAsbBrick.addEventListener('click', () => { buy({asbestos_brick: 1, asbestos_plate: 1}, {sclerotic_asbestos_brick: 1}); });
DOM.ProcessGlass.addEventListener('click', () => { buy({molten_glass: 1, disposable_glove: 10}, {fiberglass: randint(12, 16)}); });
// Makings
DOM.MakeEmbryo.addEventListener('click', () => { buy({processed_asbestos: 4}, {asbestos_plate_embryo: 1}); });
DOM.MakeDs.addEventListener('click', () => { buy({bar: 2, rock: 3}, {disposable_scraper: 137}); });
DOM.MakeAsbBrick.addEventListener('click', () => { buy({rock_brick: 1, asbestos_plate: 1}, {asbestos_brick: 1}); });
// Smeltings
DOM.SmeltRock.addEventListener('click', () => { buy({fuel: 1000, rock: 1}, {pure_rock: 1}); });
DOM.SmeltAsb.addEventListener('click', () => { buy({fuel: 1000, asbestos_plate_embryo: 1}, {asbestos_plate: 1}); });
DOM.SmeltSand.addEventListener('click', () => { buy({fuel: 1000, sand: 1}, {glass: 1}); });
DOM.SmeltGlass.addEventListener('click', () => { buy({fuel: 1000, glass: 1}, {molten_glass: 1}); });
// Fightings
DOM.Cure.addEventListener('click', () => { recover("medicine", 20); });
DOM.Attack.addEventListener('click', () => { kill("hand"); });

// Loaded
window.addEventListener('load', () => {
    load(data, "data");
    render();
});

}