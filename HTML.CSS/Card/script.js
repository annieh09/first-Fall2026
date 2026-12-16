//const { useSyncExternalStore } = require("react");

console.log("JavaScript is connected!");

class User{
    constructor(level, imageURL,points,name,description,color, linkedInURL){
        this.level = level;
        this.imageURL =imageURL;
        this.points = points;
        this.name = name;
        this.description = description;
        this.color =color;
        this.linkedInURL= linkedInURL;
    }
}

const eliza = new User(
    20, 
    "https://cdn-icons-png.flaticon.com/512/6997/6997662.png",
    13232,
    "Eliza", 
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.Fusce a volutpat mauris, at molestie lacus.",
    "#A2C6B4",
    "#"

)

const zakia = new User(
    30, 
    "https://cdn-icons-png.flaticon.com/512/11498/11498793.png",
    13232,
    "Zakia", 
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.Fusce a volutpat mauris, at molestie lacus.",
    "#cdacf3",
    "#"

)

const annie = new User(
    22, 
    "https://cdn-icons-png.flaticon.com/512/6997/6997668.png",
    13232,
    "Annie", 
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.Fusce a volutpat mauris, at molestie lacus.",
    "#fad9f5",
    "#"

)

const shahnaz = new User(
    25, 
    "https://cdn-icons-png.flaticon.com/512/6997/6997551.png",
    13232,
    "Shahnaz", 
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.Fusce a volutpat mauris, at molestie lacus.",
    "#F2C6B4",
    "#"

)

const allUser = [];

allUser.push(eliza);
allUser.push(zakia);
allUser.push(annie);
allUser.push(shahnaz);

console.log(allUser);

// Append one user card to the DOM
function addUserCardToDom(user) {
    const cardContainer = document.getElementById("card-container");

    cardContainer.innerHTML += `
        <div class="card">

            <div class="left-info" style="background-color: ${user.color};">

                <p id="user-level">Level ${user.level}</p>

                <img src="${user.imageURL}" alt="${user.name} image">

                <p id="user-point-${user.name}" class="user-point">${user.points} points</p>

                <div class="flex-wrap">
                    <button class="plus-minus-button" onclick="decrementPoints('${user.name}')">-</button>
                    <button class="plus-minus-button" onclick="incrementPoints('${user.name}')">+</button>
                </div>

            </div>

            <div class="right-info">
                    <header>
                        <h1>${user.name}</h1>
                    </header>

                <p id="user-description">
                    ${user.description}
                </p>

                <div class="linkedin-link">
                    <a href="${user.linkedInURL}" target="_blank">
                        <i class="fa fa-linkedin-square"></i>
                    </a>
                </div>

            </div>

        </div>
    `;
}


// Clear container and render all users
function renderUsersToDOM(userList) {

    // Clear first so re-rendering won't duplicate cards
    document.getElementById("card-container").innerHTML = "";

    for (const user of userList) {
        addUserCardToDom(user);
    }
}

renderUsersToDOM(allUser);

// Increment and decrement function
function incrementPoints(name) {
    const user = allUser.find((user) => user.name === name);
    user.points += 1;

    document.getElementById(`user-point-${user.name}`).textContent = `${user.points} points`;
}

function decrementPoints(name) {
    const user = allUser.find((user) => user.name === name);
    user.points -= 1;

    document.getElementById(`user-point-${user.name}`).textContent = `${user.points} points`;
}

function sortUsers() {
    const property = document.getElementById("sortBy").value;

    allUser.sort((a, b) => {
        if (a[property] > b[property]) return 1;
        if (a[property] < b[property]) return -1;
        return 0;
    });

    renderUsersToDOM(allUser);
}
