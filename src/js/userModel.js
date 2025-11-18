/**
 * @class User
 * Definieert een gebruiker met naam en leeftijd.
 */
class User {

    constructor(name, age) {
        this.name = name;
        this.age = Number(age);
    }


    getLabel() {
        return `${this.name} (${this.age} jaar)`;
    }

    /**
     * Controleert of de gebruiker meerderjarig (18 jaar of ouder) is.
     * returns True als de gebruiker 18+ is, anders False.
     */
    isAdult() {
        return this.age >= 18;
    }
}

export default User;