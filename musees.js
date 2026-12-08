// Défi de la semaine 9, palier 3 : the data of the museum of the day (already written, do not change it).
// The museum is invented for the course.

/** The seven days of the week, in order. */
export const DAYS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];

/** The museum of the day: its name, its opening days and its hours. */
export const MUSEUM = {
  name: 'Musée de la carte postale',
  days: ['mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'],
  hours: 'de 10 h à 18 h',
};

export const museeDuJour = {
  nom: "Musée de la carte Postale",
  ville: "Port-Morvan",
  badge: "Gratuit le dimanche",

  phrase: "Plus de 20 000 cartes postales racontent les ports bretons d'hier.",

  description: "Plus de 20 000 cartes postales racontent les ports bretons d'hier : les quais, les bateaux, les marchés. Une salle montre comment une carte postale était imprimée, il y a cent ans.",

  image: "images/musee-carte-postale.webp",

  alt: "La maison en granit du musée, au toit d'ardoise",

  lien: "#musee"

}

export const autresMusees = [
  {
    nom: "Maison des horloges",
    ville: "Saint-Kerlo",
    badge: "Nouveau",
    phrase: "Deux cents horloges, de la plus petite à la plus haute de la ville.",
    image: "images/maison-horloges.webp",
    alt: "La tour de pierre de la Maison des horloges, avec sa grande horloge, au bout d'une ruelle",
    lien: "#"
  },

   {
    nom: "Musée de la voile",
    ville: "Pont-Avel",
    badge: "Gratuit le dimanche",
    phrase: "Les bateaux de pêche et leurs voiles, dans un ancien entrepôt du port.",
    image: "images/musee-voile.webp",
    alt: "De vieilles maisons de pierre au-dessus d'un petit port, avec des voiliers posés à marée basse",
    lien: "#"
  },

  {
    nom: "Atelier des faïences",
    ville: "Lann-Ruz",
    badge: "Atelier pour enfants",
    phrase: "Des bols, des assiettes et un atelier pour peindre la vôtre.",
    image: "images/atelier-faiences.webp",
    alt: "Les maisons anciennes à colombages de l'Atelier des faïences, sous de hauts pignons",
    lien: "#"
  }
];

