
const bands = [
    'The Plot in You',
    'The Devil Wears Prada',
    'Pierce the Veil',
    'Norma Jean',
    'The Bled',
    'Say Anything',
    'The Midway State',
    'We Came as Romans',
    'Counterparts',
    'Oh, Sleeper',
    'A Skylit Drive',
    'Anywhere But Here',
    'An Old Dog'
];

let sortedBands = bands.sort((a, b) => {
    let nameA = a.replace(/^(a |an |the )/i, "");
    let nameB = b.replace(/^(a |an |the )/i, "");

    return nameA.localeCompare(nameB);
});

let ul = document.createElement("ul");
ul.id = "band";

for (let i = 0; i < sortedBands.length; i++) {
    let li = document.createElement("li");
    li.textContent = sortedBands[i];
    ul.appendChild(li);
}

document.body.appendChild(ul);