const form = document.getElementById('playerForm');
const message = document.getElementById('formMessage');

form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    message.textContent = 'Danke! Deine Angaben wurden im Formular geprüft. Zum echten Versenden braucht es noch eine Server-Verbindung.';
    message.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
