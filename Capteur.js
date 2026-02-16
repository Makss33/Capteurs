export class Capteur {
  constructor(nom) {
    this.nom = nom;
  }
  activer() { console.log(`${this.nom} activé`); }
}

// export par défaut (1 seul par fichier)
export default class CapteurGPS extends Capteur {
  constructor() { super('GPS'); }
}

export class CapteurTemperature extends Capteur {
  #temperature;
  constructor() {
    super('Temperature')
    this.#temperature = 15;
  }

  lire() {
    return this.#temperature;
  }
}