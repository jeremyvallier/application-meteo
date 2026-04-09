//div bloc1
const times = document.querySelector(".time");// Pour cibler et enrichir la div time.
const temps = document.querySelector(".meteo");// Pour cibler et enrichir la div meteo.
const vents = document.querySelector(".vent");// Pour cibler et enrichir la div vent.
const arrow = document.querySelector(".fleche");// Pour cibler l'image de l'aiguille du compas.
const vv = document.querySelector(".vitesseVent");// Cible la balise p pour y intégrer du texte dynamique.
const blocDeux = document.querySelector(".bloc2");// Cible la balise pour y intégrer des divs de façon dynamique.
const blocTrois = document.querySelector(".bloc3");// Cible la balise pour y intégrer des divs de façon dynamique.
//div bloc2 et bloc3 seront "incrémentés avec du innerHTML et un forEach"

// Variable stockant l'URL du site api-meteo avec les données sélectionnées.
const urlMeteo = "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&daily=temperature_2m_max,temperature_2m_min,rain_sum,snowfall_sum,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_direction_10m_dominant&hourly=temperature_2m,rain,snowfall,precipitation,wind_speed_10m,wind_direction_10m,is_day&current=is_day,temperature_2m,precipitation,rain,snowfall,wind_speed_10m,wind_direction_10m&timezone=GMT&forecast_hours=12";
fetch(urlMeteo)//Permet à JS de lire les infos.
.then(response => {// Sécurité si impossibilitée de chargement du lien vers api-meteo.
    if(!response.ok){
        throw new Error("Impossiblede contacter l'API météo.");
    }
    return response.json();
})
.then(datas=> {// Permet de "fouiller" dans les données.
    console.log(datas);// Affiche les données dans la console pour visualiser leurs arborescence.
    const degres = datas.current.temperature_2m;// Cible la température.
    const unite = datas.current_units.temperature_2m;//Cible l'unité de température.
    const time = datas.current.time;// Cible la date et l'heure.
    const uniteTime = datas.current_units.time;// Cible "la norme d'affichage de la date et de l'heure"., affiche iso8601 donc ce n'est pas pertinent de le mettre.
    const pluie = datas.current.rain;// Cible le parametre rain.
    const neige = datas.current.snowfall;// Cible le parametre snowfall.
    const averses = datas.current.precipitation;// Cible le parametre precipitation.
    const ventDirection = datas.current.wind_direction_10m;// Cible l'orientation du vent.
    const ventVitesse = datas.current.wind_speed_10m;// Cible la vitesse du vent.
    const uniteVent = datas.current_units.wind_speed_10m;// Cible l'unité de mesure du vent.
    const jourNuit = datas.current.is_day;// Cible le parametre indiquant s'il fait jour ou non.
//bloc1, div time
    // Normalement 1 = jour et 0 = nuit, mais cela ne marché pas, j'ai dû inverser les images à afficher.
    if ( jourNuit === 1){// Si le parametre is_day = 1, affiche un logo de lune pour indiquer qu'il fait nuit.
        times.innerHTML = `
        <p>${time}</p>
        <img src="public/assets/images/nuit-tel.png" alt="logo jour" class="soiree">
        `;
    }// Sinon, affiche la date, l'heure et un logo de soleil.
        times.innerHTML = `
        <p>${time} </p>
        <img src="public/assets/images/icone-soleil.png" alt="logo nuit" class="journee">
        `;
//bloc1, div meteo
    if (pluie === 0 && neige === 0 && averses === 0 ){// Si ni pluie, neige, averse alors affiche soleil.
        temps.innerHTML = `
            <p class="texteTemps">Actuelle : ciel ensoleillé </p>
            <img src="public/assets/images/icone-soleil.png" alt="Temps ensoleillé" class="iconeTemp">
            <p class="temperature">${degres} ${unite}</p>
        `;
    } else if (pluie !== 0 && neige === 0 && averses === 0) {// Si pluie, sans neige, sans averse alors affiche pluie.
        temps.innerHTML = `
            <p class="texteTemps">Actuelle : ciel pluivieux </p>
            <img src="public/assets/images/icone-pluie.png" alt="Temps pleuvieux" class="iconeTemp">
            <p class="temperature">${degres} ${unite}</p>
        `;
    } else if (pluie === 0 && neige !== 0 && averses === 0) {// Si neige, sans pluie, sans averse alors affiche neige.
        temps.innerHTML = `
            <p class="texteTemps">Actuelle : ciel neigeux </p>
            <img src="public/assets/images/icone-neige.png" alt="Temps neigeux" class="iconeTemp">
            <p class="temperature">${degres} ${unite}</p>
        `;
    } else if (pluie === 0 && neige === 0 && averses !== 0) {// Sinon affiche orage.
     temps.innerHTML = `
            <p class="texteTemps">Actuelle : Averses </p>
            <img src="public/assets/images/icone-orage.png" alt="Averse" class="iconeTemp">
            <p class="temperature">${degres} ${unite}</p>
            `;
    }
//bloc1, div vent
    if ( ventDirection > 0 && ventDirection <= 45){// Si vent entre 0 et 45 degre, rotation fleche de 45 degre.
        arrow.style.rotate = "45deg";
        
    } else if ( ventDirection > 45 && ventDirection <= 90){// Si vent entre 46 et 90 degre, rotation fleche de 90 degre.
        arrow.style.rotate = "90deg";
       
    } else if ( ventDirection > 90 && ventDirection <= 135){// Si vent entre 91 et 135 degre, rotation fleche de 135 degre.
        arrow.style.rotate = "135deg";
       
    } else if ( ventDirection > 135 && ventDirection <= 180){// Si vent entre 136 et 180 degre, rotation fleche de 180 degre.
        arrow.style.rotate = "180deg";
       
    } else if ( ventDirection > 180 && ventDirection <= 225){// Si vent entre 181 et 225 degre, rotation fleche de 225 degre.
        arrow.style.rotate = "225deg";
       
    } else if ( ventDirection > 225 && ventDirection <= 270){// Si vent entre 226 et 270 degre, rotation fleche de 270 degre.
        arrow.style.rotate = "270deg";
        
    } else if ( ventDirection > 270 && ventDirection <= 315){// Si vent entre 271 et 315 degre, rotation fleche de 315 degre.
        arrow.style.rotate = "315deg";
        
    } else if ( ventDirection > 315 && ventDirection <= 360){// Si vent entre 316 et 360 degre, rotation fleche de 360 degre.
        arrow.style.rotate = "360deg";
       
    }
    // Affiche la vitesse du vent sous la boussole.
    vv.innerText = `
        Vent de : ${ventVitesse} ${uniteVent}.
    `;
//bloc2
    const previsionHeure = datas.hourly.time;// Cible les données de la date/heure des 12 prochaines heures.
    previsionHeure.forEach((heure , h) => {// Fonction qui crée autant de div que le nombre d'heures de prevision, ici 12, avec les informations en dynamique, date , température et un logo en fonction du temps. heure pour les dates, h pour le contenu du tableau des températures.
        const divHeure = document.createElement("div");// Crée les divs, juste le container.
        const tempHeure = datas.hourly.temperature_2m;// Cible les données des températures des 12 prochaines heures.
        if (datas.hourly.rain[h] === 0 && datas.hourly.snowfall[h] === 0 && datas.hourly.precipitation[h]  === 0){// Si ni pluie, neige, ni orage alors affiche soleil.
        divHeure.innerHTML = `
            <p class="textePreTem">${tempHeure[h]} ${unite}</p>
            <img src="public/assets/images/icone-soleil.png" alt="Temps ensoleillé" class="iconeTemps">
            <p class="textePreH"> ${heure}</p>
        `;
        blocDeux.appendChild(divHeure); // Rend visible le contenu des divs générées et les placent dans la div bloc2.
        } else if (datas.hourly.rain[h] > 0 && datas.hourly.snowfall[h] === 0 && datas.hourly.precipitation[h]  === 0) {// Si pluie, sans neige, ni orage alors affiche pluie.
        divHeure.innerHTML = `
            <p class="textePreTem">${tempHeure[h]} ${unite}</p>
            <img src="public/assets/images/icone-pluie.png" alt="Temps pleuvieux" class="iconeTemps">
            <p class="textePreH"> ${heure}</p>
        `;
        blocDeux.appendChild(divHeure);
        } else if (datas.hourly.rain[h] === 0 && datas.hourly.snowfall[h] > 0 && datas.hourly.precipitation[h]  === 0) {// Si neige, sans pluie, ni orage alors affiche neige.
        divHeure.innerHTML = `
            <p class="textePreTem">${tempHeure[h]} ${unite}</p>
            <img src="public/assets/images/icone-neige.png" alt="Temps neigeux" class="iconeTemps">
            <p class="textePreH"> ${heure}</p>
        `;
        blocDeux.appendChild(divHeure);
        }else if (datas.hourly.rain[h] === 0 && datas.hourly.snowfall[h] === 0 && datas.hourly.precipitation[h] > 0) {// Si orage, sans plui, ni neige affiche orage.
        divHeure.innerHTML = `
            <p class="textePreTem">${tempHeure[h]} ${unite}</p>
            <img src="public/assets/images/icone-orage.png" alt="Temps orageux" class="iconeTemps">
            <p class="textePreH"> ${heure}</p>
        `;
        blocDeux.appendChild(divHeure);
        }

    });
//bloc3
    const previsionJour = datas.daily.time;// Cible les données de la date des 7 prochains jours.
    previsionJour.forEach((pre , i) => { // Fonction qui crée autant de div que le nombre de jours de prevision, ici 7, avec les informations en dynamique, date , température et un logo en fonction du temps. Pre pour les dates, i pour le contenu du tableau des températures.
        const divPrevision = document.createElement("div");// Crée les divs, juste le container.
        const temp = datas.daily.temperature_2m_max;// Cible les données des températures max des 7 prochains jours.
        if (datas.daily.rain_sum[i] === 0 && datas.daily.snowfall_sum[i] === 0 ){// Si ni pluie, neige alors affiche soleil.
        divPrevision.innerHTML = `
            <p class="textePreTemp">${temp[i]} ${unite}</p>
            <img src="public/assets/images/icone-soleil.png" alt="Temps ensoleillé" class="iconeTem">
            <p class="textePreHe"> ${pre}</p>
        `;
        blocTrois.appendChild(divPrevision); // Rend visible le contenu des divs générées et les placent dans la div bloc3.
        } else if (datas.daily.rain_sum[i] > 0 && datas.daily.snowfall_sum[i] === 0 ) {// Si pluie, sans neige alors affiche pluie.
        divPrevision.innerHTML = `
            <p class="textePreTemp">${temp[i]} ${unite}</p>
            <img src="public/assets/images/icone-pluie.png" alt="Temps pleuvieux" class="iconeTem">
            <p class="textePreHe"> ${pre}</p>
        `;
        blocTrois.appendChild(divPrevision);
        } else if (datas.daily.rain_sum[i] === 0 && datas.daily.snowfall_sum[i] > 0 ) {// Si neige, sans pluie alors affiche neige.
        divPrevision.innerHTML = `
            <p class="textePreTemp">${temp[i]} ${unite}</p>
            <img src="public/assets/images/icone-neige.png" alt="Temps neigeux" class="iconeTem">
            <p class="textePreHe"> ${pre}</p>
        `;
        blocTrois.appendChild(divPrevision);
        } 

    });
    
//Arrière fond
    // Condition si, en fonction de la météo , le fond ( image de body) change.
    if (pluie === 0 && neige === 0 && averses === 0 ){// Si ni pluie, neige, averse alors affiche soleil.
        document.body.style.backgroundImage = 
            "url(public/assets/images/arriere-fond-ciel-bleu.png)";
    } else if (pluie > 0 && neige === 0 && averses === 0) {// Si pluie, sans neige, sans averse alors affiche pluie.
        document.body.style.backgroundImage = 
            "url(public/assets/images/arriere-fond-pluie.png)";
    } else if (pluie === 0 && neige > 0 && averses === 0) {// Si neige, sans pluie, sans averse alors affiche neige.
        document.body.style.backgroundImage = 
            "url(public/assets/images/arriere-fond-nuage-fonces.png)";
    } else if (pluie === 0 && neige === 0 && averses > 0) {//Sinon affiche orage.
    document.body.style.backgroundImage = 
            "url(public/assets/images/arriere-fond-orage.png)";
    }
});

