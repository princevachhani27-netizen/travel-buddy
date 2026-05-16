
let allTrips = [];

// FETCH
async function fetchTrips(){
  const res = await fetch("http://localhost:3000/trips");
  const data = await res.json();

  allTrips = data;
  render(allTrips);
}
fetchTrips();



function render(data){
    console.log(data);

    
    let details = document.getElementById("details");
    let res = data.slice(0,3);
    console.log(res);
    details.innerHTML = res.map((trip) =>`
    <div class="group w-[30%] h-[400px] shadow-2xl rounded-2xl transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl cursor-pointer overflow-hidden rounded-t-2xl h-[60%]">
                <div class=" w-full h-[60%]  rounded-t-2xl bg-cover bg-center transition duration-700 group-hover:scale-110"  style="background-image:url('${trip.image}')">
                </div>
                <div class="flex justify-between items-center px-6 py-6">
                    <div class="flex flex-col gap-3">
                        <h2 class="text-2xl">${trip.title}</h2> 
                        <p><i class="fa-regular fa-calendar"></i> ${trip.date}  &nbsp &nbsp &nbsp <i class="fa-solid fa-people-group"></i> ${trip.totalSlots} People</p>
                    </div>
                    <h2 class="text-2xl">₹ ${trip.price}</h2>
                </div>
                <div class="w-full r-ounded-b-2xl flex justify-end items-center  ">
                    <button class="text-[#0F756D] px-6 py-2 transition duration-300 hover:text-[#0c5e58] hover:translate-x-2" onclick="location.href = 'login.html'">View Trip <i class="fa-solid fa-arrow-right"></i></button>
                </div>
            </div>`
    ).join("")

    if(!data || data.length === 0){
        details.innerHTML = `<h2 class="text-center text-2xl py-10">No trips available 😔</h2>`;
        return;
    }
}