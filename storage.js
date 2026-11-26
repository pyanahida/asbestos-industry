export function save(obj, name) {
    localStorage.setItem(name, JSON.stringify(obj));
}

export function load(obj, name) {
    let get = localStorage.getItem(name);
    
    // No save
    if (get === null) {
        alert("Your data may not have been saved or may have been lost.\nThe data has been reset.");
        return;
    }
    
    let parsed = JSON.parse(get);
    // The keys in the old version may not be consistent with those in the new version. To avoid errors, they need to be parsed one by one
    for (let key in parsed) {
        // Now it exists
        if (key in obj) {
            obj[key] = parsed[key];
        }
        // Now it doesn't exist
        else {
            // That is, the new version has been deleted
            continue;
        }
    }
}