import { DOM } from "./doms.js";

export function main() {

let data = {
    asbestos: 0
};

// Defines
function get(name, n) {
    data[name] += n;
    render();
}

function render() {
    let temp = "";
    
    for (const i in data) {
        const showName = (
            i.slice(0, 1).toUpperCase() +
            i.slice(1)
        )
        temp += `${showName}: ${data[i]}\n`;
    }
    
    DOM.Bag.textContent = temp;
}

// Onclick
DOM.MineAsb.addEventListener('click', () => { get('asbestos', 1); });

// Loaded
window.addEventListener('load', () => {
    render();
});

}