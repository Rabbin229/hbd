let listeNoms = ["Laures", "Michel", "Honoré", "Ange"]
let listePhrases = ["Je suis très ici", "Je suis en IG2-B", "Je suis assis derrière"]

let message = prompt("Veuillez entrer 'noms' ou 'phrases'")
while (message !== "noms" && message !== "phrases"){
    message = prompt("Veuillez entrer 'noms' ou 'phrases'")
}

let score = 0
if (message === "noms") {
    for (let i = 0; i < listeNoms.length; i++) {
        let message1 = prompt("Entrez ce nom : " + listeNoms[i])
        if (message1 === listeNoms[i]){
            score += 1
            console.log("+1 Bravo ! Votre nouveau score est de " + score + "point(s)")
        } else {
            score += 0 
            console.log("+0 Désolé(e) ! Votre score est toujours de " + score + "point(s)")
        } 
    }
    console.log("Votre score final est de " + score + "points sur " + listeNoms.length)
} else {
    for (let i = 0; i < listePhrases.length; i++) { 
        let message1 = prompt("Entrez cette phrase : " + listePhrases[i]) 
        if (message1 === listePhrases[i]){
            score += 1
            console.log("+1 Bravo ! Votre nouveau score est de " + score + "point(s)")
        } else {
            score += 0 
            console.log("+0 Désolé(e) ! Votre score est toujours de " + score + "point(s)")
        }
    } 
    console.log("Votre score final est de " + score + "points sur " + listePhrases.length)

} 

