const primeSeatsContainer = document.getElementById("prime-seats");
const classicSeatsContainer = document.getElementById("classic-seats");
const totalPriceElement = document.getElementById("total-price");
const payNowButton = document.getElementById("pay-now");

const PRIME_PRICE = 530;
const CLASSIC_PRICE = 480;

let selectedSeats = [];

function createSeats(container, rowCount, colCount, price) {
    for (let i = 0; i < rowCount; i++) {
        for (let j = 0; j < colCount; j++) {
            const seat = document.createElement("div");
            seat.classList.add("seat");

            // Randomly mark some seats as sold
            if (Math.random() < 0.2) {
                seat.classList.add("sold");
            }

            seat.dataset.price = price;
            seat.addEventListener("click", () => selectSeat(seat));
            container.appendChild(seat);
        }
    }
}

function selectSeat(seat) {
    if (seat.classList.contains("sold")) return;

    if (seat.classList.contains("selected")) {
        seat.classList.remove("selected");
        selectedSeats = selectedSeats.filter(s => s !== seat);
    } else {
        seat.classList.add("selected");
        selectedSeats.push(seat);
    }

    updateTotal();
}

function updateTotal() {
    let total = selectedSeats.reduce((sum, seat) => sum + Number(seat.dataset.price), 0);
    totalPriceElement.innerText = total;
}

payNowButton.addEventListener("click", () => {
    if (selectedSeats.length > 0) {
        alert("Proceeding to Payment!");
    } else {
        alert("Select at least one seat.");
    }
});

// Generate seats for Prime and Classic categories
createSeats(primeSeatsContainer, 4, 10, PRIME_PRICE);
createSeats(classicSeatsContainer, 3, 10, CLASSIC_PRICE);
