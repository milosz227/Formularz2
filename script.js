const form = document.getElementById("gamingForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {

    // Zatrzymuje odświeżenie strony
    event.preventDefault();

    // Pobieranie danych
    const nick = document.getElementById("nick").value;
    const email = document.getElementById("email").value;
    const gra = document.getElementById("gra").value;

    // Pobranie zaznaczonego gatunku
    const gatunek = document.querySelector('input[name="Gatunek"]:checked');

    // Pobranie zaznaczonych platform
    const platformy = document.querySelectorAll('input[name="Platforma"]:checked');

    let listaPlatform = [];

    platformy.forEach(platforma => {
        listaPlatform.push(platforma.value);
    });

    // Sprawdzenie wymaganych pól
    if(nick === "" || email === "" || gra === ""){

        message.style.color = "red";

        message.innerHTML = `
        Uzupełnij wszystkie wymagane pola!
        `;

        return;
    }

    // Wyświetlenie podsumowania
    message.style.color = "#00ffcc";

    message.innerHTML = `
    <h2>🎮 Podsumowanie ankiety 🎮</h2>

    <p><strong>Nick:</strong> ${nick}</p>

    <p><strong>Email:</strong> ${email}</p>

    <p><strong>Ulubiona gra:</strong> ${gra}</p>

    <p><strong>Ulubiony gatunek:</strong> 
    ${gatunek ? gatunek.value : "Nie wybrano"}
    </p>

    <p><strong>Platformy:</strong> 
    ${listaPlatform.length > 0 ? listaPlatform.join(", ") : "Brak"}
    </p>

    <p>✅ Formularz został wysłany poprawnie!</p>
    `;
});