// Get DOM Elements
const specImg = document.getElementById('specImg');
const specTitle = document.getElementById('specTitle');
const specInfo = document.getElementById('specInfo');
const menuTable = document.getElementById('menuItems');
const eventDiv = document.getElementById('events');

// Get menu.json from local API
const getMenu = async () => {
    const url = '/api/v1/menu';
    const result = await fetch(url);
    const data = await result.json();
    return data;
};

// Use an async IIFE to get special from menu array 
(async () => {
    const menu = await getMenu();
    
    const special = menu[Math.floor(Math.random() * menu.length)];

    console.log(special);

    // Populate DOM elements
    specImg.src = special.image;
    specTitle.textContent = special.name;
    specInfo.textContent = special.description;
})();

//async IIFE to populate menu
(async () => {
    const menu = await getMenu()
    menu.forEach(({ name, price, image }) => {
    const menuItem = document.createElement('tr');
    

    menuItem.innerHTML = `
        <td class="menuName">${name}</td>
        <td class="menuPrice">${price}</td>
        <td><img src="${image}" height="150px" width="200px"></td>
    `;
    
    menuTable.appendChild(menuItem);
});
})()


//time formatting func
const timeFormat = (input)=>{
    if (input > 12){
        input -= 12
        const output = String(input) + ":00 PM"
        return output
    }else{
        const output = String(input) + ":00 AM"
        return output
    }
}

// Get events.json from local API
const getEvents = async () => {
    const url = '/api/v1/events';
    const result = await fetch(url);
    const data = await result.json();
    return data;
};

//async IIFE to populate events
(async () => {
    const events = await getEvents()
    events.forEach(({ Name, Location, Date, StartTime, EndTime , _id}) => {

    const event = document.createElement('div');
    

    const time = timeFormat(StartTime) + " - " + timeFormat(EndTime)

    event.innerHTML = `
        <a href="/api/v1/events/${_id}">${Name}</a>
        <h3>${time}</h3>
        <h3>${Date}</h3>
        <p>${Location}</p>
    `;
    
    eventDiv.appendChild(event);
});
})()