// Trip Details in trip-details


// trips fetch
async function fetchData() {
    let tripDetails = await fetch('http://localhost:3000/trips');
    let data = await tripDetails.json();
    console.log(data);
    renderTrips(data);
}

fetchData();

// trips redered
function renderTrips(data) {
    let token = localStorage.getItem('joinedTripId');
    // console.log(token);

    let result =  data.filter((ctrip) => {
        return ctrip.id === token;
    });

    console.log(result);
    show(result);
}

function show(trip){
    let tripTitle = document.getElementById("tripTitle");
    let tripTitle2 = document.getElementById("tripTitle2");
    let tripDate = document.getElementById("tripDate");
    let tripDate2 = document.getElementById("tripDate2");
    let tripPrice = document.getElementById("tripPrice");
    let tripPrice2 = document.getElementById("tripPrice2");
    let tripSlots = document.getElementById("tripSlots");
    let tripSlots2 = document.getElementById("tripSlots2");
    let tripLevel = document.getElementById("tripLevel");
    let tripDesc = document.getElementById("tripDesc");
    let totalPrice = document.getElementById("totalPrice");
    let tripImg = document.getElementById("tripImg");
    let tripLoc = document.getElementById("tripLoc");
    let tripConfirm = document.getElementById("tripConfirm");
    let guitar = document.getElementById("guitar");
    let singer = document.getElementById("singer");
    let photograph = document.getElementById("photograph");
    

    tripTitle.innerHTML = trip[0].title;
    tripTitle2.innerHTML = trip[0].title;
    tripDate.textContent = trip[0].date + " | " +trip[0].location;
    tripDate2.textContent = trip[0].date;
    tripPrice.textContent = "₹ " + trip[0].price;
    tripPrice2.textContent = "₹ " + trip[0].price + ".00";

    tripSlots.textContent = trip[0].totalSlots - trip[0].bookedSlots + " Left";
    tripSlots2.textContent = trip[0].totalSlots + " Travellers (Social Group)";
    tripLevel.textContent = trip[0].difficulty;  
    tripDesc.textContent = trip[0].description; 
    tripLoc.textContent = "Starts in " +  trip[0].startLocation;
    tripConfirm.textContent =  "Confirm & Pay ₹ " + Number( trip[0].price + 45 + 124.50) + "0";
    guitar.textContent = trip[0].communityMix.guitar;
    singer.textContent = trip[0].communityMix.singer;
    photograph.textContent = trip[0].communityMix.photographer;
    
    totalPrice.textContent ="₹ " + Number( trip[0].price + 45 + 124.50) + "0";
    let img = trip[0].image;
    tripImg.style.backgroundImage = `url(${img})`;
    tripImg.style.backgroundSize = 'cover';       
    tripImg.style.backgroundPosition = 'center';  

    // Select the spans by ID
    const span1 = document.getElementById("span1");
    const span2 = document.getElementById("span2");

    // Assign first 2 activities
    span1.textContent = trip[0].activities[0] || "";
    span2.textContent = trip[0].activities[1] || "";

}









// Booking Tickets
let form = document.getElementById("ticketForm");
    

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    
    const user = JSON.parse(localStorage.getItem('loggedInUser')); 
    const tripId = localStorage.getItem("joinedTripId");

    const tripRes = await fetch(`http://localhost:3000/trips/${tripId}`);
    const trip = await tripRes.json();

    if (!user || !trip) {
        alert("User or Trip info missing in LocalStorage!");
        return;
    }

    
    const firstName = document.getElementById("firstName").value;
    const lastName = document.getElementById("lastName").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const dob = document.getElementById("dob").value;


    const newTicket = {
        bookingId: "TB" + Math.floor(Math.random() * 1000000), // unique booking ID
        status: "Confirmed",
        paymentStatus: "Paid",
        traveler: {
            firstName: firstName || user.name.split(" ")[0],
            lastName: lastName || user.name.split(" ")[1] || "",
            email: email || user.email,
            phone: phone || user.phone || "",
            dob: dob || user.dob || ""
        },
        trip: {
            tripId: trip.id,
            title: trip.title,
            location: trip.location,
            date: trip.date,
            price: trip.price,
            difficulty: trip.difficulty
        },
        meta: {
            bookedAt: new Date().toISOString().split("T")[0],
            qr: "QR_PLACEHOLDER"
        }
    };

    try {
        const response = await fetch('http://localhost:3000/tickets', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newTicket)
        });

        if (response.ok) {
            alert("Ticket booked successfully!");
            form.reset();
        } else {
            alert("Failed to book ticket.");
        }
    } catch (err) {
        console.error("Error:", err);
        alert("Error booking ticket. Check console.");
    }
});


