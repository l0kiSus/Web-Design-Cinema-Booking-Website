let selectedMovie = "";
let selectedTime = "";
let selectedSeats = [];
let ticketCode = "";
let selectedMoviePoster = "";

// Add navigation history stack
let pageHistory = ["home"];

// Switch pages with history
function showPage(id) {
    // Add to history if it's a new page
    if (pageHistory[pageHistory.length - 1] !== id) {
        pageHistory.push(id);
    }
    
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById(id).classList.add("active");
    
    // Reset scroll position to top
    window.scrollTo(0, 0);
}

// Go back to previous page
function goBack() {
    if (pageHistory.length > 1) {
        // Remove current page from history
        pageHistory.pop();
        // Get previous page
        const previousPage = pageHistory[pageHistory.length - 1];
        
        document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
        document.getElementById(previousPage).classList.add("active");
        
        // Reset scroll position
        window.scrollTo(0, 0);
    } else {
        // If no history, go home
        goHome();
    }
}

// Home reset
function goHome() {
    selectedMovie = "";
    selectedMoviePoster = "";
    selectedTime = "";
    selectedSeats = [];
    ticketCode = "";
    document.getElementById("totalPrice").innerText = "$0";
    
    // Reset history to just home
    pageHistory = ["home"];
    
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById("home").classList.add("active");
    window.scrollTo(0, 0);
}

// Select movie
function selectMovie(name) {
    selectedMovie = name;
    
    // Get the poster path from the clicked movie card
    const event = window.event || {};
    const target = event.target || event.srcElement;
    
    // Find the img element in the movie card
    let imgElement;
    if (target.tagName === 'IMG') {
        imgElement = target;
    } else if (target.tagName === 'P') {
        imgElement = target.previousElementSibling;
    } else if (target.tagName === 'DIV') {
        imgElement = target.querySelector('img');
    }
    
    // Store the poster source
    if (imgElement) {
        selectedMoviePoster = imgElement.src;
    }
    
    // Update and show time page
    updateTimePage();
    showPage("timePage");
}

// Update time page with movie info
function updateTimePage() {
    // Update movie title
    const titleElement = document.getElementById("selectedMovieTitle");
    if (titleElement) {
        titleElement.innerText = selectedMovie;
    }
    
    // Update movie poster
    const posterImg = document.getElementById("selectedMoviePoster");
    if (selectedMoviePoster && posterImg) {
        posterImg.src = selectedMoviePoster;
        posterImg.alt = selectedMovie + " poster";
    }
    
    // Make sure the display is visible
    const displayElement = document.getElementById("selectedMovieDisplay");
    if (displayElement) {
        displayElement.style.display = "flex";
    }
}

// Select time
function selectTime(time) {
    selectedTime = time;
    
    // Update seat page with movie and time info
    const titleElement = document.getElementById("seatPageMovieTitle");
    if (titleElement) {
        titleElement.innerText = selectedMovie;
    }
    
    const timeElement = document.getElementById("seatPageMovieTime");
    if (timeElement) {
        timeElement.innerText = selectedTime;
    }
    
    const posterImg = document.getElementById("seatPageMoviePoster");
    if (selectedMoviePoster && posterImg) {
        posterImg.src = selectedMoviePoster;
        posterImg.alt = selectedMovie + " poster";
    }
    
    showPage("seatPage");
    generateSeats();
}

// Generate seats A–J & 1–12
function generateSeats() {
    const seatArea = document.getElementById("seatArea");
    if (!seatArea) return;
    
    seatArea.innerHTML = "";

    const rows = "ABCDEFGHIJ";

    for (let r = 0; r < 10; r++) {
        let rowDiv = document.createElement("div");
        rowDiv.className = "seat-row";

        let label = document.createElement("div");
        label.className = "row-label";
        label.innerText = rows[r];
        rowDiv.appendChild(label);

        for (let s = 1; s <= 12; s++) {
            let seat = document.createElement("div");
            seat.className = "seat";
            seat.dataset.seat = rows[r] + s;

            seat.onclick = function () {
                seat.classList.toggle("selected");

                let seatID = seat.dataset.seat;

                if (selectedSeats.includes(seatID)) {
                    selectedSeats = selectedSeats.filter(x => x !== seatID);
                } else {
                    selectedSeats.push(seatID);
                }

                const totalPriceElement = document.getElementById("totalPrice");
                if (totalPriceElement) {
                    totalPriceElement.innerText = "$" + (selectedSeats.length * 3);
                }
            };

            rowDiv.appendChild(seat);
        }
        seatArea.appendChild(rowDiv);
    }
}

// Go to payment
function goPayment() {
    if (selectedSeats.length === 0) {
        alert("Please select at least one seat.");
        return;
    }
    showPage("paymentPage");
}

// Finish payment
function finishPayment() {
    ticketCode = "T" + Math.floor(Math.random() * 999999);

    const tMovie = document.getElementById("tMovie");
    const tTime = document.getElementById("tTime");
    const tSeats = document.getElementById("tSeats");
    const tCode = document.getElementById("tCode");
    
    if (tMovie) tMovie.innerText = selectedMovie;
    if (tTime) tTime.innerText = selectedTime;
    if (tSeats) tSeats.innerText = selectedSeats.join(", ");
    if (tCode) tCode.innerText = ticketCode;

    showPage("ticketPage");
}