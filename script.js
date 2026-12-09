
alert("Welcome to Seasonal Wonders! 🌷☀️🍁❄️");

let season = prompt(
    "Choose Your Favourite Season:\n1. Spring\n2. Summer\n3. Autumn\n4. Winter"
)?.toLowerCase().trim();

let box = document.getElementById("season-box");

if (season === "1" || season === "spring") {

    box.innerHTML = `
        <section class="season-card spring">
            <img src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800" alt="Spring flowers">
            <div class="season-info">
                <h2>Beautiful Days of Spring</h2>
                <p>Enjoy colorful flowers, green gardens and fresh sunshine. Spring brings happiness and new beginnings.</p>
                <a href="#">Discover Spring</a>
            </div>
        </section>
    `;

} else if (season === "2" || season === "summer") {

    box.innerHTML = `
        <section class="season-card summer">
            <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800" alt="Summer beach">
            <div class="season-info">
                <h2>Sunny Summer Adventures</h2>
                <p>Explore beautiful beaches, blue oceans and golden sunshine. Summer is full of fun and exciting moments.</p>
                <a href="#">Discover Summer</a>
            </div>
        </section>
    `;

} else if (season === "3" || season === "autumn") {

    box.innerHTML = `
        <section class="season-card autumn">
            <img src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=800" alt="Autumn forest">
            <div class="season-info">
                <h2>Golden Beauty of Autumn</h2>
                <p>Enjoy golden leaves, peaceful forests and beautiful orange trees. Autumn fills nature with warm colors.</p>
                <a href="#">Discover Autumn</a>
            </div>
        </section>
    `;

} else if (season === "4" || season === "winter") {

    box.innerHTML = `
        <section class="season-card winter">
            <img src="https://images.unsplash.com/photo-1483664852095-d6cc6870702d?w=800" alt="Winter snow">
            <div class="season-info">
                <h2>Magical Winter Moments</h2>
                <p>Discover snowy mountains, frosty trees and beautiful winter landscapes. Enjoy the peaceful winter atmosphere.</p>
                <a href="#">Discover Winter</a>
            </div>
        </section>
    `;

} else {

    box.innerHTML = `
        <section class="error-card">
            <h2>Oops! Season Not Found</h2>
            <p>Please select a valid season from 1 to 4.</p>
            <button onclick="location.reload()">Try Again</button>
        </section>
    `;

}
