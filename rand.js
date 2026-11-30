export function randint(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function switchPage(to) {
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

export function forward() {
    alert("Please look forward to it.");
}
