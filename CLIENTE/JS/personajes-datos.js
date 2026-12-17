// ===== Datos de prueba de personajes =====
// Todavía no hay API de personajes, así que usamos este JSON
// con la misma forma que devolverá el servidor más adelante.
// Lo usan personajes.js (listado) y personaje-form.js (editar).

const PERSONAJES_PRUEBA = [
    {
        id: 1,
        nombre: "Kael el Guerrero",
        raza: "Humano",
        clase: "Guerrero",
        nivel: 5,
        vida: 48,
        resistencia: 30,
        caracteristicas: {
            fuerza: 16,
            destreza: 12,
            constitucion: 15,
            inteligencia: 9,
            sabiduria: 11,
            carisma: 10
        },
        habilidades: ["Atletismo", "Intimidación"],
        inventario: ["Espada larga", "Escudo de roble", "Poción de curación"],
        imagen: "",
        notasCampana: "https://docs.google.com/document/d/notas-kael",
        historia: "Antiguo soldado de la Torre del Rey Pixel que busca redimirse."
    },
    {
        id: 2,
        nombre: "Lyra la Arquera",
        raza: "Elfo",
        clase: "Explorador",
        nivel: 3,
        vida: 27,
        resistencia: 22,
        caracteristicas: {
            fuerza: 10,
            destreza: 17,
            constitucion: 12,
            inteligencia: 13,
            sabiduria: 14,
            carisma: 11
        },
        habilidades: ["Sigilo", "Percepción", "Supervivencia"],
        inventario: ["Arco largo", "20 flechas", "Capa élfica"],
        imagen: "",
        notasCampana: "",
        historia: "Exploradora de los bosques de neón."
    }
];
