// --- VARIABLES D'ÉTAT ---
var colorsIds = ["r", "b", "y", "g", "bl", "w"];
var sequencesIa = [];
var sequencesJoueur = [];
var niveau = 0;
var nCase = 0;
var jeuEnCours = false;
var Time = 3000; // Temps d'affichage initial (3 secondes)
var nbrEssaie = 5;

// --- INITIALISATION DES ÉCOUTEURS GLOBAUX (Une seule fois) ---

// Bouton START
document.getElementById("start").addEventListener("click", () => {
    if (!jeuEnCours) {
        jeuEnCours = true;
        niveau = 1;
        nCase = 4;
        nbrEssaie = 5;
        prochaingenere();
    }
});

// Bouton NEXT LEVEL
document.getElementById("nextlevel").addEventListener("click", () => {
    // On ne passe au niveau suivant que si le joueur a validé le niveau actuel
    if (jeuEnCours && sequencesIa.length === sequencesJoueur.length) {
        niveau++;
        if (niveau % 2 === 0) {
            nCase += 2; // Augmente le nombre de cases à deviner
        }
        if (niveau % 5 === 0 && Time > 500) {
            Time -= 500; // L'affichage devient plus rapide tous les 5 niveaux
        }
        prochaingenere();
    }
});

// Bouton RESET
document.getElementById("reset").addEventListener("click", resetGame);

// Écoute unique des clics sur les cartes de jeu
document.querySelectorAll(".card").forEach(bouton => {
    bouton.addEventListener("click", (evenement) => {
        if (jeuEnCours) {
            let idBtn = evenement.target.id;
            sequencesJoueur.push(idBtn);

            // Création visuelle de la case cliquée par le joueur
            let nouvelleCase = document.createElement("div");
            nouvelleCase.classList.add("case-suivi", `bg-${idBtn}`);
            document.getElementById("ordreJoueur").appendChild(nouvelleCase);

            // Lancement de la vérification du clic actuel
            verification(sequencesJoueur.length - 1);
        }
    });
});

// --- FONCTIONS DE LOGIQUE DU JEU ---

function prochaingenere() {
    sequencesJoueur = [];
    sequencesIa = []; // On vide l'ancienne séquence IA pour générer la nouvelle taille
    document.getElementById("ecran").innerText = `Niveau ${niveau} : Mémorisez !`;
    document.getElementById("ordreJoueur").innerHTML = '';
    document.getElementById("ordreIA").innerHTML = '';

    // Génération de la nouvelle combinaison aléatoire
    for (let i = 0; i < nCase; i++) {
        let s = Math.floor(Math.random() * 6);
        sequencesIa.push(colorsIds[s]);
    }
    
    afficheSequenceIa();
}

function afficheSequenceIa() {
    // 1. On crée et on affiche immédiatement les cases colorées de l'IA
    sequencesIa.forEach((couleur, index) => {
        let goalCase = document.createElement("div");
        goalCase.classList.add("case-suivi", `bg-${couleur}`);
        goalCase.id = `ia-${index}`; // ID unique pour pouvoir les cibler après
        document.getElementById("ordreIA").appendChild(goalCase);
    });

    // 2. On attend la fin du compte à rebours (Time) pour CACHER les couleurs
    setTimeout(() => {
        for (let i = 0; i < sequencesIa.length; i++) {
            let goalCase = document.getElementById(`ia-${i}`);
            if (goalCase) {
                // On retire les classes de couleur pour masquer l'ordre
                goalCase.className = "case-suivi"; 
            }
        }
        document.getElementById("ecran").innerText = "À vous de jouer !";
    }, Time);
}

function verification(Index) {
    // Si le joueur a cliqué sur la bonne couleur
    if (sequencesIa[Index] === sequencesJoueur[Index]) {
        
        // [Bonus] On révèle la case correspondante dans la ligne de l'IA pour valider son choix
        let goalCase = document.getElementById(`ia-${Index}`);
        if (goalCase) {
            goalCase.classList.add(`bg-${sequencesIa[Index]}`);
        }

        // Si le joueur a fini de taper TOUTE la séquence
        if (sequencesIa.length === sequencesJoueur.length) {
            document.getElementById("ecran").innerText = "Bien joué ! Cliquez sur Next Level";
            nbrEssaie = 5;
        }
    } 
    // Si le joueur s'est trompé
    else {
        nbrEssaie--;
        document.getElementById("ecran").innerText = `Faux ! Essais restants : ${nbrEssaie}`;
        
        // Si plus d'essais : Game Over
        if (nbrEssaie <= 0) {
            jeuEnCours = false;
            document.getElementById("ecran").innerText = "Game Over ! Cliquez sur Start pour rejouer";
            
            // On révèle toute la combinaison de l'IA pour lui montrer sa erreur
            sequencesIa.forEach((couleur, i) => {
                let goalCase = document.getElementById(`ia-${i}`);
                if (goalCase) goalCase.classList.add(`bg-${couleur}`);
            });
        } else {
            // S'il lui reste des essais, on réinitialise son tour en cours pour qu'il réessaie
            sequencesJoueur = [];
            document.getElementById("ordreJoueur").innerHTML = '';
            setTimeout(() => {
                document.getElementById("ecran").innerText = "Réessayez !";
            }, 1000);
        }
    }
}

function resetGame() {
    sequencesIa = [];
    sequencesJoueur = [];
    niveau = 0;
    nCase = 0;
    jeuEnCours = false;
    nbrEssaie = 5;
    Time = 3000;

    document.getElementById("ecran").innerText = "Prêt ? Cliquez sur Start";
    document.getElementById("ordreIA").innerHTML = "";
    document.getElementById("ordreJoueur").innerHTML = "";
}