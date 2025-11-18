// Import our custom CSS
import '../scss/styles.scss'

// main.js

import User from './userModel.js';
import { createUserCard } from './userCard.js';

// DOM Elementen
const nameInput = document.getElementById('ex4_name');
const ageInput = document.getElementById('ex4_age');
const addButton = document.getElementById('ex4_btn');
const statusDiv = document.getElementById('ex4_status');
const userList = document.getElementById('ex4_list');

// Opslag voor gebruikers
const users = [];


function validateInput(name, age) {
    if (name.trim() === '') {
        return 'Naam mag niet leeg zijn.';
    }
    const parsedAge = Number(age);
    if (isNaN(parsedAge) || parsedAge <= 0 || !Number.isInteger(parsedAge)) {
        return 'Leeftijd moet een positief, geheel getal zijn.';
    }
    return null; // Validatie geslaagd
}

/**
 * Rendert de gebruikerslijst en werkt de status bij.
 */
function renderUsers() {
    // 1. Lijst updaten
    userList.innerHTML = users.map(user => createUserCard(user)).join('');

    // 2. Status updaten
    if (users.length === 0) {
        statusDiv.className = 'alert alert-secondary mb-3';
        statusDiv.textContent = 'Nog geen gebruikers toegevoegd.';
    } else {
        statusDiv.className = 'alert alert-success mb-3';
        statusDiv.textContent = `Succesvol ${users.length} gebruiker(s) toegevoegd.`;
    }
}

/**
 * Handler voor de knopklik.
 */
function handleAddUser() {
    const name = nameInput.value.trim();
    const age = ageInput.value;

    // 1. Valideren
    const errorMessage = validateInput(name, age);
    if (errorMessage) {
        alert(`Validatiefout: ${errorMessage}`);
        return;
    }

    // 2. Nieuw User object aanmaken en toevoegen aan de array
    const newUser = new User(name, age);
    users.push(newUser);

    // 3. Lijst en status updaten
    renderUsers();

    // 4. Invoervelden leegmaken
    nameInput.value = '';
    ageInput.value = '';
    nameInput.focus();
}

// Event Listener koppelen aan de knop
addButton.addEventListener('click', handleAddUser);

// Zorg ervoor dat de initiële status getoond wordt bij het laden
document.addEventListener('DOMContentLoaded', renderUsers);