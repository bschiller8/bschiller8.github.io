const mainScreen =document.querySelector(".main-screen");
const journalView = document.querySelector("#journal-view");

let focusedJournal = document.querySelector(".journalCover-clicked");

//JOURNAL ONE ----------------------------------------------------------------------------------------------------------------------
const journalOne = document.querySelector(".journal-cover_1");
journalOne.addEventListener("click", function(){
    mainScreen.classList.add("hidden"); // adds the hidden class to mainScreen to hide main screen upon click
    journalView.classList.remove("hidden"); //removes the hidden class from journalView 
    window.scrollTo({top: 0, behavior: "instant"}); //scrolls back to top
    startFlipbook(); //calls the startFlipbook function to initialize the flipbook
    focusedJournal.classList.remove("cover-two", "cover-three", "cover-four", "cover-five", "cover-six");
    focusedJournal.classList.add("cover-one");

    const asiaCryptids = cryptids.filter(cryptid => cryptid.continent === "Asia"); //filters crytpids to only be ones in Asia
    console.log(asiaCryptids);

    let pagesHTML = "";
    asiaCryptids.forEach(cryptid => {
        console.log(cryptid.name);
        pagesHTML += `<div class="journal-page pages"><h2>${cryptid.name}</h2> <p>${cryptid.description}</p><img src= "${cryptid.image}" alt="${cryptid.name}"></div>`;
        console.log(pagesHTML);
    })
    const pageHolder = document.createElement("div");
    pageHolder.innerHTML = pagesHTML; //creates a temporary div and then sets its innerHTML to the pagesHTML string
    const newPages = pageHolder.querySelectorAll(".pages");
    const updatedPages = [focusedJournal, ...newPages]
    pageFlip.updateFromHtml(updatedPages); //calls the pageFlip function with the updated pages array
})
//----------------------------------------------------------------------------------------------------------------------
//JOURNAL TWO ----------------------------------------------------------------------------------------------------------------------
const journalTwo = document.querySelector(".journal-cover_2");
journalTwo.addEventListener("click", function(){
    mainScreen.classList.add("hidden");
    journalView.classList.remove("hidden");
    window.scrollTo({top: 0, behavior: "instant"});
    startFlipbook();
    focusedJournal.classList.remove("cover-one" ,"cover-three", "cover-four", "cover-five", "cover-six"); //removes all other cover classes so that the correct one is the only one displayed
    focusedJournal.classList.add("cover-two");

    const africaCryptids = cryptids.filter(cryptid => cryptid.continent === "Africa"); //filters crytpids to only be ones in Africa
    console.log(africaCryptids);

    let pagesHTML = "";
    africaCryptids.forEach(cryptid => {
        console.log(cryptid.name);
        pagesHTML += `<div class="journal-page pages"><h2>${cryptid.name}</h2> <p>${cryptid.description}</p><img src= "${cryptid.image}" alt="${cryptid.name}"></div>`;
        console.log(pagesHTML);
    })
    const pageHolder = document.createElement("div");
    pageHolder.innerHTML = pagesHTML; //creates a temporary div and then sets its innerHTML to the pagesHTML string
    const newPages = pageHolder.querySelectorAll(".pages");
    const updatedPages = [focusedJournal, ...newPages]
    pageFlip.updateFromHtml(updatedPages); //calls the pageFlip function with the updated pages array
})

//----------------------------------------------------------------------------------------------------------------------
//JOURNAL THREE ----------------------------------------------------------------------------------------------------------------------
const journalThree = document.querySelector(".journal-cover_3");
journalThree.addEventListener("click", function(){
    mainScreen.classList.add("hidden");
    journalView.classList.remove("hidden");
    window.scrollTo({top: 0, behavior: "instant"});
    startFlipbook();
    focusedJournal.classList.remove("cover-one", "cover-two", "cover-four", "cover-five", "cover-six");
    focusedJournal.classList.add("cover-three");

    const europeCryptids = cryptids.filter(cryptid => cryptid.continent === "Europe"); //filters crytpids to only be ones in Europe
    console.log(europeCryptids);

    let pagesHTML = "";
    europeCryptids.forEach(cryptid => {
        console.log(cryptid.name);
        pagesHTML += `<div class="journal-page pages"><h2>${cryptid.name}</h2> <p>${cryptid.description}</p><img src= "${cryptid.image}" alt="${cryptid.name}"></div>`;
        console.log(pagesHTML);
    })
    const pageHolder = document.createElement("div");
    pageHolder.innerHTML = pagesHTML; //creates a temporary div and then sets its innerHTML to the pagesHTML string
    const newPages = pageHolder.querySelectorAll(".pages");
    const updatedPages = [focusedJournal, ...newPages]
    pageFlip.updateFromHtml(updatedPages); //calls the pageFlip function with the updated pages array
})
//----------------------------------------------------------------------------------------------------------------------
//JOURNAL FOUR ----------------------------------------------------------------------------------------------------------------------
const journalFour = document.querySelector(".journal-cover_4");
journalFour.addEventListener("click", function(){
    mainScreen.classList.add("hidden");
    journalView.classList.remove("hidden");
    window.scrollTo({top: 0, behavior: "instant"});
    startFlipbook();
    focusedJournal.classList.remove("cover-one", "cover-two", "cover-three", "cover-five", "cover-six");
    focusedJournal.classList.add("cover-four");

    const northAmericaCryptids = cryptids.filter(cryptid => cryptid.continent === "North America"); //filters crytpids to only be ones in North America
    console.log(northAmericaCryptids);

    let pagesHTML = "";
    northAmericaCryptids.forEach(cryptid => {
        console.log(cryptid.name);
        pagesHTML += `<div class="journal-page pages"><h2>${cryptid.name}</h2> <p>${cryptid.description}</p><img src= "${cryptid.image}" alt="${cryptid.name}"></div>`;
        console.log(pagesHTML);
    })
    const pageHolder = document.createElement("div");
    pageHolder.innerHTML = pagesHTML; //creates a temporary div and then sets its innerHTML to the pagesHTML string
    const newPages = pageHolder.querySelectorAll(".pages");
    const updatedPages = [focusedJournal, ...newPages]
    pageFlip.updateFromHtml(updatedPages); //calls the pageFlip function with the updated pages array
})
//JOURNAL FIVE ----------------------------------------------------------------------------------------------------------------------
const journalFive = document.querySelector(".journal-cover_5");
journalFive.addEventListener("click", function(){
    mainScreen.classList.add("hidden");
    journalView.classList.remove("hidden");
    window.scrollTo({top: 0, behavior: "instant"});
    startFlipbook();
    focusedJournal.classList.remove("cover-one", "cover-two", "cover-three", "cover-four", "cover-six");
    focusedJournal.classList.add("cover-five");

    const southAmericaCryptids = cryptids.filter(cryptid => cryptid.continent === "South America"); //filters crytpids to only be ones in South America
    console.log(southAmericaCryptids);

    let pagesHTML = "";
    southAmericaCryptids.forEach(cryptid => {
        console.log(cryptid.name);
        pagesHTML += `<div class="journal-page pages"><h2>${cryptid.name}</h2> <p>${cryptid.description}</p><img src= "${cryptid.image}" alt="${cryptid.name}"></div>`;
        console.log(pagesHTML);
    })
    const pageHolder = document.createElement("div");
    pageHolder.innerHTML = pagesHTML; //creates a temporary div and then sets its innerHTML to the pagesHTML string
    const newPages = pageHolder.querySelectorAll(".pages");
    const updatedPages = [focusedJournal, ...newPages]
    pageFlip.updateFromHtml(updatedPages); //calls the pageFlip function with the updated pages array
})
//------------------------------------------------------------------------------------------------------------------------------------
//JOURNAL SIX ----------------------------------------------------------------------------------------------------------------------
const journalSix = document.querySelector(".journal-cover_6");
journalSix.addEventListener("click", function(){
    mainScreen.classList.add("hidden"); // adds the hidden class to mainScreen to hide main screen upon click
    journalView.classList.remove("hidden"); //removes the hidden class from journalView 
    startFlipbook(); //calls the startFlipbook function to initialize the flipbook
    window.scrollTo({top: 0, behavior: "instant"});
    focusedJournal.classList.remove("cover-one", "cover-two", "cover-three", "cover-four", "cover-five");
    focusedJournal.classList.add("cover-six");

    const australiaCryptids = cryptids.filter(cryptid => cryptid.continent === "Australia"); //filters crytpids to only be ones in Australia
    console.log(australiaCryptids);

    let pagesHTML = "";
    australiaCryptids.forEach(cryptid => {
        console.log(cryptid.name);
        pagesHTML += `<div class="journal-page pages"><h2>${cryptid.name}</h2> <p>${cryptid.description}</p><img src= "${cryptid.image}" alt="${cryptid.name}"></div>`;
        console.log(pagesHTML);
    })
    const pageHolder = document.createElement("div");
    pageHolder.innerHTML = pagesHTML; //creates a temporary div and then sets its innerHTML to the pagesHTML string
    const newPages = pageHolder.querySelectorAll(".pages");
    const updatedPages = [focusedJournal, ...newPages]
    pageFlip.updateFromHtml(updatedPages); //calls the pageFlip function with the updated pages array
})
//----------------------------------------------------------------------------------------------------------------------
//BACK BUTTON ------------------------------------------------------------------------------------------------------------------------
const backButton = document.querySelector("#back-button");
backButton.addEventListener("click", function(){
    mainScreen.classList.remove("hidden");
    journalView.classList.add("hidden");
    window.scrollTo({top: 0, behavior: "instant"});
})

//----------------------------------------------------------------------------------------------------------------------
//FOR WHEN A JOURNAL IS CLICKED
let pageFlip = null;
const bookContainer = document.querySelector("#inside-journals");
const bookPages = document.querySelectorAll(".pages");
const journalNavigation = document.querySelector(".journal-nav");
function startFlipbook(){ //function to initialize the flipbook
    if (pageFlip === null){ //only starts the flipbook if it hasn't been initialized yet (prevents multiple flipbooks being created and causing the positioning issue)
        pageFlip = new St.PageFlip(bookContainer, {width: 600, height: 800, showCover: true} )
        pageFlip.on("flip", function (event) {
            journalNavigation.hidden = event.data === 0; //shows navigation buttons when journal is opened
        });
        pageFlip.loadFromHTML(bookPages);
        //makes it so that pageflip works on different screen size 
        const flipbookUI = pageFlip.getUI();

        flipbookUI.getMousePos = function (clientX, clientY) {
        const book = this.getDistElement();
        const rect = book.getBoundingClientRect();
        const scaleX = rect.width / book.offsetWidth || 1;
        const scaleY = rect.height / book.offsetHeight || 1;

        return {
            x: (clientX - rect.left) / scaleX,
            y: (clientY - rect.top) / scaleY
        };
    };


        focusedJournal =document.querySelector(".journalCover-clicked");
    }
    pageFlip.turnToPage(0); //restarts the journal to the first page when exit and return
    journalNavigation.hidden = true;    //hides page navigation buttons when journal is closed
}

let cryptids = [] //empty array to hold the cryptids data
//----------------------------------------------------------------------------------------------------------------------
//LOADING CRYPTIDS.JSON ------------------------------------------------------------------------------------------------------------------------
async function loadCryptids(){ //function for fetching the cryuptids.json file and then reading it into an array called cryptids
    const result = await fetch("cryptids.json")
    cryptids = await result.json()
    console.log(cryptids)
    //for each cryptid, creates a card and adds it to the cards container with the crytpid's name and image
    document.querySelector(".cards-cntnr").innerHTML = cryptids.map(cryptid => `<button type ="button" class="cryptid-card">
        <span>${cryptid.name}</span><img class="cardCryptid-image"src="${cryptid.image}" alt="${cryptid.name}"></button>`).join("");

    setupCardButtons() //calling function that sets up single-card buttons
                
}

const cryptidsLoaded = loadCryptids() //calling the function and also gave the promise returned by it a name (cryptidsLoaded)

//----------------------------------------------------------------------------------------------------------------------
//DYNAMIC SEARCH (the journals filter as the user types in the bar)
const searchInput = document.querySelector("#cryptidSearch");
searchInput.addEventListener("input", function(){
    const searchResult = searchInput.value.trim().toLowerCase();
    const filteredResult = cryptids.filter(cryptid => cryptid.name.toLowerCase().startsWith(searchResult));
    //EUROPE/////////////////////////////////////////////////////////////////////////
    const hasEurope = filteredResult.some(cryptid => cryptid.continent === "Europe");
    if (hasEurope){
        journalThree.classList.remove("journal-filtered-out");
    }
    else {
        journalThree.classList.add("journal-filtered-out");
    }
    //AFRICA/////////////////////////////////////////////////////////////////////////
    const hasAfrica = filteredResult.some(cryptid => cryptid.continent === "Africa");
    if (hasAfrica){
        journalTwo.classList.remove("journal-filtered-out");
    }
    else {
        journalTwo.classList.add("journal-filtered-out");
    }
    //ASIA/////////////////////////////////////////////////////////////////////////
    const hasAsia = filteredResult.some(cryptid => cryptid.continent === "Asia");
    if (hasAsia){
        journalOne.classList.remove("journal-filtered-out");
    }
    else {
        journalOne.classList.add("journal-filtered-out");
    }
    //NORTH AMERICA/////////////////////////////////////////////////////////////////////////
    const hasNorthAmerica = filteredResult.some(cryptid => cryptid.continent === "North America");
    if (hasNorthAmerica){
        journalFour.classList.remove("journal-filtered-out");
    }
    else {
        journalFour.classList.add("journal-filtered-out");
    }
    //SOUTH AMERICA/////////////////////////////////////////////////////////////////////////
    const hasSouthAmerica = filteredResult.some(cryptid => cryptid.continent === "South America");
    if (hasSouthAmerica){
        journalFive.classList.remove("journal-filtered-out");
    }
    else {
        journalFive.classList.add("journal-filtered-out");
    }
    //AUSTRALIA/////////////////////////////////////////////////////////////////////////
    const hasAustralia = filteredResult.some(cryptid => cryptid.continent === "Australia");
    if (hasAustralia){
        journalSix.classList.remove("journal-filtered-out");
    }
    else {
        journalSix.classList.add("journal-filtered-out");
    }
    //NONE/////////////////////////////////////////////////////////////////////////
    if (!hasEurope && !hasAfrica && !hasAsia && !hasNorthAmerica && !hasSouthAmerica && !hasAustralia){
        document.querySelector("#no-results-msg").classList.remove("hidden");
    }
    else {
        document.querySelector("#no-results-msg").classList.add("hidden");
    }
});

//----------------------------------------------------------------------------------------------------------------------
//VIEW ALL BUTTON ------------------------------------------------------------------------------------------------------------------------
const viewAllButton = document.querySelector(".viewAll-btn");
const viewAllView = document.querySelector("#view-all-view");
const viewAllBackButton = document.querySelector("#viewAll-back-button");

viewAllButton.addEventListener("click", function(){
    mainScreen.classList.add("hidden");
    viewAllView.classList.remove("hidden");
    window.scrollTo({top: 0, behavior: "instant"}); //makes the window scroll to the top whenever the view all view is shown no matter where the user was on the page before it was shown
});

viewAllBackButton.addEventListener("click", function(){
    mainScreen.classList.remove("hidden");
    viewAllView.classList.add("hidden");
    window.scrollTo({top: 0, behavior: "instant"});
});

//-----------------------------------------------------------------------------------------------------------------------------
//VIEW ALL SEARCH MACHINE (same function as main screen search machine)
const viewAllSearch = document.querySelector("#viewAllSearch");
const viewAllNoResults = document.querySelector("#viewAll-no-results-msg");

viewAllSearch.addEventListener("input", async function(){
    await cryptidsLoaded;

    const searchResult = viewAllSearch.value.trim().toLowerCase();
    const cards = viewAllView.querySelectorAll(".cryptid-card");
    let hasMatches = false;

    cards.forEach((card, index) => {
        const matches = cryptids[index].name.toLowerCase().startsWith(searchResult);
        card.hidden = !matches;

        if(matches){
            hasMatches = true;
        }
    });
    viewAllNoResults.classList.toggle("hidden", hasMatches);
});
//-----------------------------------------------------------------------------------------------------------------------------
//VIEW SINGLE CARD VIEW ------------------------------------------------------------------------------------------------------------------------
const singleCardBackButton = document.querySelector("#single-card-back-button");
singleCardBackButton.addEventListener("click", function(){
    viewAllView.classList.remove("hidden");
    document.querySelector("#single-card-view").classList.add("hidden");
    window.scrollTo({top: 0, behavior: "instant"});
});

//function for finding card buttons and attaching their click listeners (called in the loadCryptids function)
function setupCardButtons(){
    //listens for event (when a card is clicked) and then triggers the view for only one card at a time (expanded card view)
    document.querySelectorAll(".cryptid-card").forEach((card, index) => {
    card.addEventListener("click", function(){
        viewAllView.classList.add("hidden");
        window.scrollTo({top: 0, behavior: "instant"}); //scrolls back to top
        document.querySelector("#single-card-view").classList.remove("hidden");
        console.log(cryptids[index]);

        document.querySelector(".singleCard-header").textContent = cryptids[index].name;
        document.querySelector(".singleCardCryptid-img").src = cryptids[index].image;
        document.querySelector(".singleCardCryptid-descript").textContent = cryptids[index].description;

    });
});
}

//SINGLE JOURNAL VIEW JOURNAL NAVIGATION BUTTONS ------------------------------------------------------------------------------------------------------------------------
const navButtonNext = document.querySelector(".journalNavigation-right");
const navButtonPrev = document.querySelector(".journalNavigation-left");

navButtonNext.addEventListener("click", function(){
    pageFlip.flipNext();
});

navButtonPrev.addEventListener("click", function(){
    pageFlip.flipPrev();    
});

//MAP VIEW------------------------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------------------------------------------------------------------------
const openMapButton = document.querySelector(".open-map-button");
const mapView = document.querySelector("#map-view");
const mapViewBackButton = document.querySelector("#mapView-back-button");
let leafletMap = null;

openMapButton.addEventListener("click", async function(){ //added async so i can use await
    mapView.classList.remove("hidden");

    gsap.fromTo(mapView, {opacity:0}, {
        opacity: 1,
        duration: 0.35,
        overwrite: "auto"
    });

    if(leafletMap === null){
        leafletMap =L.map("leaflet-map", {
            maxBounds: [
                [-85, -180],
                [85, 180]
            ],
            maxBoundsViscosity: 1,
            minZoom: 2,
        });

        leafletMap.setView([20,0], 2); //sets starting latitude and longitude and zoom level
        //from leaflet starting guide//////////////////////////////
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
	        maxZoom: 19,
	        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
            noWrap: true //makes it so that the leaflet map doesn't repeat the design inside the map (makes it more like a paper map instead of a digital one)
        }).addTo(leafletMap);
        //////////////////////////////
        await cryptidsLoaded; //waits for JSON before adding map pins
        addMapMarkers(leafletMap, cryptids)
    }
});

mapViewBackButton.addEventListener("click", function () {
    gsap.to(mapView, {
        opacity: 0,
        duration: 0.25,
        overwrite: "auto",
        onComplete: function () {
            mapView.classList.add("hidden");
        }
    });
});

function addMapMarkers(map, cryptids) {
    const mapPinIcon = L.icon({ //making my own pin icon for the map
        iconUrl: "Images/map-pin.png",
        iconSize: [44, 52],
        iconAnchor: [14, 36],
        popupAnchor: [0, -32]

    })

    cryptids.forEach(function (cryptid) {

        const popup = document.createElement("div");

        const name = document.createElement("p");
        name.classList.add("cryptid-popup-name"); //class for changing font of cryptid name inside popup window for map pin
        name.textContent = cryptid.name;

        const image = document.createElement("img"); //image for inside map pin popup window
            image.src = cryptid.image;
            image.alt = cryptid.name;
            image.width = 120;

            popup.append(name, image);

        L.marker(cryptid.coordinates, { icon: mapPinIcon })
            .bindPopup(popup)
            .addTo(map);
    });
}


//FOR RESPONSIVE LAYOUT
function resizeLayouts() {
    const desktopWidth = 1440;
    const mapHeight = 800;
    const widthScale = document.body.clientWidth / desktopWidth;
    const mapHeightScale = window.innerHeight / mapHeight;

    document.documentElement.style.setProperty(
        "--layout-scale",
        Math.min(1, widthScale)
    );

    document.documentElement.style.setProperty(
        "--map-scale",
        Math.min(1, widthScale, mapHeightScale)
    );
}

resizeLayouts();
window.addEventListener("resize", resizeLayouts);
