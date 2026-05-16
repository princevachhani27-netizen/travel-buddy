
let allTrips = [];

// FETCH
async function fetchTrips(){
  const res = await fetch("http://localhost:3000/trips");
  const data = await res.json();

  allTrips = data;
  renderTrips(allTrips);
}
fetchTrips();




const wrapper = document.getElementById("tripWrapper");

// ================= CARD RENDER =================
function renderTrips(data){

  wrapper.innerHTML = "";

  updateResultCount(data.length);

  if(data.length === 0){
    wrapper.innerHTML = `<h2 class="text-xl text-gray-400">No Trips Found</h2>`;
    return;
  }

  data.forEach(trip => {

    const remaining = trip.totalSlots - trip.bookedSlots;
    const progress = (trip.bookedSlots / trip.totalSlots) * 100;

    const card = document.createElement("div");

    card.className =
    "h-[519px] w-[389px] relative shadow-2xl flex flex-col gap-4 rounded-2xl bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl";

    const lowSeats = remaining <= 2;

    card.innerHTML = `
      <div class="h-[250px] w-full rounded-t-2xl bg-cover bg-center"
      style="background-image:url('${trip.image}')"></div>
    
      <div class="flex flex-col gap-4 p-4">
    
        <h2 class="text-lg font-bold">${trip.title}</h2>
        <p class="text-[#0F756D]">${trip.shortDescription }</p>
    
        <!-- seat progress -->
        <div class="flex flex-col gap-2">
    
            <div class="flex justify-between text-sm font-semibold">
                <span class="${lowSeats ? 'text-red-500' : 'text-[#0F756D]'}">
                  ${remaining} seats left
                </span>
    
                <span class="text-gray-400">
                  ${trip.bookedSlots}/${trip.totalSlots} booked
                </span>
            </div>
    
            <div class="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  class="h-full rounded-full transition-all duration-700
                  ${lowSeats ? 'bg-red-500' : 'bg-[#0F756D]'}"
                  style="width:${progress}%"
                ></div>
            </div>
    
        </div>
    
        <div class="flex justify-between items-center w-full mt-2">
          <div>
            <p class="text-[#0F756D]">Price per person</p>
            <h2 class="text-[#0F756D] font-bold text-xl">₹${trip.price}</h2>
          </div>
    
          <button onclick="joinTrip('${trip.id}')"
          class="bg-[#0F756D] text-white px-5 py-2 rounded-2xl trip-btn
          hover:scale-105 hover:shadow-lg active:scale-95 transition" onclick="joinTrip('${trip.id}')">
          Join Trip
          </button>
        </div>
      </div>
    
      <div class="absolute top-4 left-4 bg-white text-[#0F756D] px-3 py-1 rounded-full">
        ${trip.location}
      </div>
    `;
    wrapper.appendChild(card);
  });
}

// FILTER
document.querySelectorAll("input[name='tripType']").forEach((radio) => {
  radio.addEventListener("change", (e) => {

    const selected = e.target.value.trim();

    if(selected === "All"){
      renderTrips(allTrips);
      return;
    }

    const filtered = allTrips.filter(trip =>
      trip.tripType.trim().toLowerCase() === selected.toLowerCase()
    );

    renderTrips(filtered);
  });
});

// result show

let resultSpan = document.getElementById("result");
function updateResultCount(count){
  resultSpan.classList.add("opacity-0");

  setTimeout(()=>{
    if(count === 0){
      resultSpan.textContent = "No trips found. Try changing filters.";
    } else {
      resultSpan.textContent = `${count} trip${count > 1 ? 's' : ''} found`;
    }
    resultSpan.classList.remove("opacity-0");
  },150);
}

// initial render
// renderTrips(allTrips);

// Search logic

const radios = document.querySelectorAll("input[name='tripType']");
const form = document.getElementById("searchForm");

function applyFilters(){

  const locationInput = document.getElementById("locationInput");
  const dateInput = document.getElementById("dateInput");

  const locationValue = locationInput.value.toLowerCase().trim();
  const dateValue = dateInput.value;

  const selectedRadio =
    document.querySelector("input[name='tripType']:checked")?.value || "All";

  let filtered = [];

  /* SEARCH ACTIVE → radio ignore */
  if(locationValue || dateValue){
    filtered = allTrips.filter(trip=>{
      const matchLocation =
        !locationValue || trip.location.toLowerCase().includes(locationValue);

      const matchDate =
        !dateValue || trip.date === dateValue;

      return matchLocation && matchDate;
    });
  }

  /* SEARCH EMPTY → radio filter */
  else{
    if(selectedRadio === "All") filtered = allTrips;
    else filtered = allTrips.filter(trip => trip.tripType === selectedRadio);
  }

  renderTrips(filtered);
}

// Attach event listeners

/* search submit */
form.addEventListener("submit",(e)=>{
  e.preventDefault();
  applyFilters();
});

// live input listeners for instant feedback

// locationInput.addEventListener("input", applyFilters);
// dateInput.addEventListener("change", applyFilters);

radios.forEach(r=>{
  r.addEventListener("change", applyFilters);
});

// locationInput.addEventListener("input", ()=>{
//   document.querySelector("input[value='All']").checked = true;
//   applyFilters();
// });



// ================= JOIN =================
function joinTrip(id){
//   alert("Joined Trip: " + id);
  localStorage.setItem("joinedTripId", id);
    window.location.href = "trip-details.html";
}


