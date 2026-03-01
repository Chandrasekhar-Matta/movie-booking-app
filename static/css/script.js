// Navigation scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Booking page functionality
if (window.location.pathname.includes('/movie/')) {
    // Generate seats
    const seatingGrid = document.getElementById('seatingGrid');
    if (seatingGrid) {
        const rows = ['A', 'B', 'C', 'D', 'E', 'F'];
        const seatsPerRow = 8;
        
        rows.forEach(row => {
            for (let i = 1; i <= seatsPerRow; i++) {
                const seat = document.createElement('div');
                seat.className = 'seat available';
                seat.dataset.seat = `${row}${i}`;
                
                // Randomly mark some seats as booked
                if (Math.random() < 0.2) {
                    seat.classList.remove('available');
                    seat.classList.add('booked');
                }
                
                seatingGrid.appendChild(seat);
            }
        });
    }

    // Showtime selection
    const showtimeBtns = document.querySelectorAll('.showtime-btn');
    let selectedShowtime = null;
    
    showtimeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            showtimeBtns.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedShowtime = btn.dataset.time;
            updateBookingButton();
        });
    });

    // Seat selection
    const seats = document.querySelectorAll('.seat.available');
    const selectedSeats = new Set();
    const ticketPrice = 12.99;

    seats.forEach(seat => {
        seat.addEventListener('click', () => {
            if (seat.classList.contains('booked')) return;
            
            if (seat.classList.contains('selected')) {
                seat.classList.remove('selected');
                selectedSeats.delete(seat.dataset.seat);
            } else {
                seat.classList.add('selected');
                selectedSeats.add(seat.dataset.seat);
            }
            
            updateSelectedSeatsDisplay();
            updateTotalPrice();
            updateBookingButton();
        });
    });

    function updateSelectedSeatsDisplay() {
        const selectedSeatsSpan = document.getElementById('selectedSeats');
        if (selectedSeatsSpan) {
            const seatsArray = Array.from(selectedSeats);
            selectedSeatsSpan.textContent = seatsArray.length > 0 
                ? seatsArray.join(', ') 
                : 'None';
        }
    }

    function updateTotalPrice() {
        const totalPriceSpan = document.getElementById('totalPrice');
        if (totalPriceSpan) {
            const total = selectedSeats.size * ticketPrice;
            totalPriceSpan.textContent = `$${total.toFixed(2)}`;
        }
    }

    function updateBookingButton() {
        const confirmBtn = document.getElementById('confirmBooking');
        if (confirmBtn) {
            confirmBtn.disabled = selectedSeats.size === 0 || !selectedShowtime;
        }
    }

    // Confirm booking
    const confirmBtn = document.getElementById('confirmBooking');
    if (confirmBtn) {
        confirmBtn.addEventListener('click', async () => {
            const bookingData = {
                movie_id: movieData.id,
                movie_title: movieData.title,
                showtime: selectedShowtime,
                seats: Array.from(selectedSeats)
            };

            try {
                const response = await fetch('/api/book', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(bookingData)
                });

                const result = await response.json();
                
                if (result.success) {
                    alert(`Booking confirmed! Your booking ID is: ${result.booking.booking_id}`);
                    // Redirect to home page after booking
                    window.location.href = '/';
                }
            } catch (error) {
                console.error('Error booking tickets:', error);
                alert('There was an error processing your booking. Please try again.');
            }
        });
    }
}

// Movie card hover effects
document.querySelectorAll('.movie-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});
