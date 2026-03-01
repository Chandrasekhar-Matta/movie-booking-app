from flask import Flask, render_template, jsonify, request, session
import json
import os
from datetime import datetime

app = Flask(__name__)
app.secret_key = 'your_secret_key_here'

# Mock movie database
movies = [
    {
        'id': 1,
        'title': 'Dune: Part Two',
        'genre': 'Sci-Fi/Adventure',
        'duration': '2h 46m',
        'rating': 'PG-13',
        'poster': 'https://via.placeholder.com/300x450/1a1a1a/ffffff?text=DUNE+2',
        'description': 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
        'showtimes': ['10:00 AM', '1:30 PM', '4:30 PM', '7:30 PM', '10:30 PM']
    },
    {
        'id': 2,
        'title': 'The Batman',
        'genre': 'Action/Crime',
        'duration': '2h 56m',
        'rating': 'PG-13',
        'poster': 'https://via.placeholder.com/300x450/1a1a1a/ffffff?text=BATMAN',
        'description': 'When a sadistic killer leaves a trail of cryptic clues, Batman must investigate the underworld of Gotham City.',
        'showtimes': ['11:00 AM', '2:30 PM', '5:30 PM', '8:30 PM']
    },
    {
        'id': 3,
        'title': 'Oppenheimer',
        'genre': 'Drama/History',
        'duration': '3h 0m',
        'rating': 'R',
        'poster': 'https://via.placeholder.com/300x450/1a1a1a/ffffff?text=OPPENHEIMER',
        'description': 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.',
        'showtimes': ['9:30 AM', '1:00 PM', '4:00 PM', '7:00 PM', '10:00 PM']
    },
    {
        'id': 4,
        'title': 'Poor Things',
        'genre': 'Comedy/Sci-Fi',
        'duration': '2h 21m',
        'rating': 'R',
        'poster': 'https://via.placeholder.com/300x450/1a1a1a/ffffff?text=POOR+THINGS',
        'description': 'The incredible tale about the fantastical evolution of Bella Baxter, a young woman brought back to life by an unorthodox scientist.',
        'showtimes': ['12:00 PM', '3:30 PM', '6:30 PM', '9:30 PM']
    }
]

@app.route('/')
def index():
    return render_template('index.html', movies=movies)

@app.route('/movie/<int:movie_id>')
def movie_detail(movie_id):
    movie = next((m for m in movies if m['id'] == movie_id), None)
    if movie:
        return render_template('booking.html', movie=movie)
    return "Movie not found", 404

@app.route('/api/book', methods=['POST'])
def book_tickets():
    data = request.json
    # In a real app, you'd save this to a database
    booking = {
        'booking_id': f"BOOK{datetime.now().strftime('%Y%m%d%H%M%S')}",
        'movie_id': data['movie_id'],
        'movie_title': data['movie_title'],
        'showtime': data['showtime'],
        'seats': data['seats'],
        'total_price': len(data['seats']) * 12.99
    }
    return jsonify({'success': True, 'booking': booking})

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
