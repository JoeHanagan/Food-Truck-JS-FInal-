// Get DOM Elements
const specImg = document.getElementById('specImg');
const specTitle = document.getElementById('specTitle');
const specInfo = document.getElementById('specInfo');

// Get menu.json from local API
const getMenu = async () => {
    const url = '/api/v1/menu';
    const result = await fetch(url);
    const data = await result.json();
    return data;
};

// Use an async IIFE to await the menu array before picking an item
(async () => {
    const menu = await getMenu();
    
    const special = menu[Math.floor(Math.random() * menu.length)];

    console.log(special);

    // Populate your DOM elements
    specImg.src = special.image;
    specTitle.textContent = special.name;
    specInfo.textContent = special.description;
})();