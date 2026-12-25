/* Réglages de l'application : à remplir une seule fois (voir le guide d'installation). */
window.CFG = {
  // Une ligne par histoire. id : le même que la ligne ID_HISTOIRE de son Google Sheet.
  // api : l'adresse de son Apps Script (Déployer > Application Web), elle finit par /exec.
  // fond : facultatif, une image de jaquette déposée avec l'appli (attention : elle est publique).
  histoires: [
    { id: 'miami', titre: 'Vous avez tous menti', sous: 'Miami Beach', api: 'https://script.google.com/macros/s/AKfycbyWUT0bvX3wVTabOwKroSdV7DboUfEcIAaKRXdDu_5C9sbTizPhZglhQaC94UuChAHdog/exec' }
    // , { id: 'remontoir', titre: 'Le Remontoir', sous: 'Affaire test', api: '...' }
  ],
  // Bloc « firebaseConfig » donné par Firebase (Paramètres du projet > Vos applications)
  firebase: {
    apiKey: 'AIzaSyDAmvIvXMnkntyZkJdEywif7qt1tmv7f7A',
    authDomain: 'jeux-feuilleton.firebaseapp.com',
    projectId: 'jeux-feuilleton',
    storageBucket: 'jeux-feuilleton.firebasestorage.app',
    messagingSenderId: '767711163681',
    appId: '1:767711163681:web:da4c02ef9ee62800bcfa60'
  },
  // Clé « Certificats Web Push » (Paramètres du projet > Cloud Messaging)
  vapidKey: 'BEB1RKJ01jvKUHPoNaWAqfCNW4-2HTL2pfd1dt1HOw_y8REdVd2uOebl-KzA-QYMdAyBhmaqkqaPuM7oMZvfm8E'
};
