const characters = {
    "Absa": "src/RoA2_Absa.webp",
    "Clairen": "src/RoA2_Clairen.webp",
    "Etalus": "src/RoA2_Etalus.webp",
    "Fleet": "src/RoA2_Fleet.webp",
    "Forsburn": "src/RoA2_Forsburn.webp",
    "Kragg": "src/RoA2_Kragg.webp",
    "Loxodont": "src/RoA2_Loxodont.webp",
    "Maypul": "src/RoA2_Maypul.webp",
    "Olympia": "src/RoA2_Olympia.webp",
    "Orcane": "src/RoA2_Orcane.webp",
    "Ranno": "src/RoA2_Ranno.webp",
    "Wrastor": "src/RoA2_Wrastor.webp",
    "Zetterburn": "src/RoA2_Zetterburn.webp"
}

// Function to shuffle array
function shuffleArray(arr) {
    const shuffled = [...arr];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Function to create table rows
function createTableRows(entries, tbody) {
    tbody.innerHTML = '';
    
    // Create rows of 4
    for (let i = 0; i < entries.length; i += 4) {
        const row = document.createElement('tr');
        const rowEntries = entries.slice(i, i + 4);
        
        rowEntries.forEach(([name, imgUrl]) => {
            const cell = document.createElement('td');
            cell.innerHTML = `
                <div class="character-cell" onclick="toggleGrayOut(this)">
                    <img src="${imgUrl}" alt="${name}">
                    <div class="character-name">${name}</div>
                </div>
            `;
            row.appendChild(cell);
        });
        
        // Fill empty cells if last row has fewer than 4
        while (row.children.length < 4) {
            const emptyCell = document.createElement('td');
            row.appendChild(emptyCell);
        }
        
        tbody.appendChild(row);
    }
}

// Function to populate both tables
function populateTable(randomize = false) {
    const tbody = document.getElementById('tableBody');
    const tbody2 = document.getElementById('tableBody2');
    
    let entries1 = Object.entries(characters);
    let entries2 = Object.entries(characters);
    
    if (randomize) {
        entries1 = shuffleArray(entries1);
        entries2 = shuffleArray(entries2);
    }
    
    // Populate both tables with different randomized orders
    createTableRows(entries1, tbody);
    createTableRows(entries2, tbody2);
}

// Function to toggle gray out effect
function toggleGrayOut(element) {
    element.classList.toggle('grayed-out');
}

// Function to randomize table
function randomizeTable() {
    populateTable(true);
}

// Initial population
populateTable();