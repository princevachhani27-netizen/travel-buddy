
// Fetch tickets from JSON server -> Done
    async function fetchTickets() {
      try {
        const response = await fetch('http://localhost:3000/tickets');
        if (!response.ok) throw new Error('Failed to fetch tickets');
        const tickets = await response.json();
        generateTickets(tickets);
      } catch (error) {
        console.error(error);
        document.getElementById('ticketsContainer').innerHTML = 
          `<p class="text-red-500">Could not load tickets. Try again later.</p>`;
      }
    }

    // Function to generate tickets dynamically
    function generateTickets(tickets) {
      const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));

      if (!loggedUser) {
        document.getElementById('ticketsContainer').innerHTML =
          `<p class="text-red-500">User not logged in</p>`;
        return;
      }
    
      const container = document.getElementById('ticketsContainer');
      container.innerHTML = "";
    
      // ✅ email match filter
      const userTickets = tickets.filter(ticket =>
        ticket.traveler.email === loggedUser.email
      );
    
      if (userTickets.length === 0) {
        container.innerHTML = `<p class="text-gray-500">No tickets found</p>`;
        return;
      }
      container.innerHTML = ""; // Clear previous tickets

      userTickets.forEach(ticket => {
        const ticketDiv = document.createElement('div');
        
        ticketDiv.className = "w-full max-w-[650px] bg-white rounded-3xl shadow-2xl overflow-hidden";

        ticketDiv.innerHTML = `
          <!-- Top Strip -->
          <div class="bg-[#0F756D] text-white px-6 py-4 flex justify-between items-center">
            <h2 class="text-xl font-bold tracking-wide">TravelBuddy E-Ticket</h2>
            <span class="text-sm bg-white/20 px-3 py-1 rounded-full">${ticket.status}</span>
          </div>

          <!-- Ticket Body -->
          <div class="p-6 flex flex-col md:flex-row gap-6">

            <!-- Left Info -->
            <div class="flex-1 flex flex-col gap-4">
              <div>
                <p class="text-xs text-gray-400">Traveler</p>
                <h3 class="font-bold text-lg">${ticket.traveler.firstName} ${ticket.traveler.lastName}</h3>
              </div>

              <div>
                <p class="text-xs text-gray-400">Trip</p>
                <h3 class="font-semibold text-[#0F756D]">${ticket.trip.title} (${ticket.trip.location})</h3>
              </div>

              <div class="flex flex-col sm:flex-row gap-6">
                <div>
                  <p class="text-xs text-gray-400">Travel Date</p>
                  <p class="font-semibold">${new Date(ticket.trip.date).toDateString()}</p>
                </div>

                <div>
                  <p class="text-xs text-gray-400">Booking ID</p>
                  <p class="font-semibold">${ticket.bookingId}</p>
                </div>
              </div>

              <div>
                <p class="text-xs text-gray-400">Payment</p>
                <p class="font-semibold text-green-600">${ticket.paymentStatus} Successfully</p>
              </div>
            </div>

            <!-- Right Info -->
            <div class="w-full md:w-[140px] flex flex-col items-center justify-center border-t md:border-t-0 md:border-l md:pl-5 pt-4 md:pt-0">
              <div class="w-[120px] h-[120px] bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 font-semibold text-sm">
                Digital Ticket
              </div>
              <p class="text-[10px] text-gray-400 mt-2 text-center">Show at check-in</p>
            </div>

          </div>

          <!-- Bottom -->
          <div class="border-t px-6 py-3 text-xs text-gray-400 flex justify-between">
            <span>Have a safe journey 🚌</span>
            <span>TravelBuddy</span>
          </div>
        `;
        container.appendChild(ticketDiv);
      });
    }

    // Initialize
    fetchTickets();

    


    