Pour le site web :
-> ni header, ni footer, toutes les informations sont dans le main.
-> disposition en bloc; 1er bloc contenant 3 sous-blocs, un pour la date/heure avec une icône jour/nuit, un autre bloc avec la température/météo, un autre bloc qui indique le sens du vent/ sa vitesse.
2 ème bloc contenant 12 sous-bloc contenant les prévisions météo des 12 prochaines heures. Les sous-blocs sont identiques, seul les infos changent.
3 ème bloc contenant 7 sous-blocs identiques avec les prévisions des prochains jours.
-> utilisation de flexbox pour l'agencement des blocs et pour le contenu des sous-bloc.

Pour l'application mobile : 
-> media queries pour réagencer les éléments en fonction de la taille de la fenêtre.

Tous les éléments, informations, icônes, fond d'écran sont intégrés en js. 

Scénario JS :
Lorsque l'utilisateur se trouve sur le site web, la date , l'heure, la météo , le vent et les prévisons doivent être à jour.
-> toutes ces infos dépendent de l'heure/date qu'il est.
-> les logos et le texte informatifs ( température, vitesse du vent, précipitation) dépendent des conditions réelle.

div bloc1, div time :
- la date et l'heure sont affichées avec un innerHTML pour y mettre à jour en temps réel.
- en fonction de l'heure qu'il est un logo est affiché, soit un soleil, soit une lune.

div bloc1 div meteo :
- le texte indiquant le temps(météo) qu'il fait est affiché avec un innerHTML pour y mettre à jour en temps réel.
- un logo illustrant le temps(météo) variant en fonction du texte si dessus.
- un texte affichant la température qu'il fait est affiché avec un innerHTML.

div bloc1 div vent :
- le cadre du compas est fixe, seul l'aiguille bouge en fonction de la direction du vent.
-utilisation de conditions(if) pour établir le conportement de l'aiguille en fonction de la direction du vent.
- un texte affichant la vitesse du vent affiché avec un innerHTML.

div bloc2 :
- le bloc sera répliqué 12 fois, les informations dépendent de l'heure affiché dans chaque divs.
- la température, le logo et l'heure sont dynamique avec innerHTML.

div bloc3 :
- le bloc sera répliqué 7 fois, les informations dépendent de la date affiché dans chaque divs.
- la température, le logo et l'heure sont dynamique avec innerHTML.

==> Des annotations sont présentes dans les fichiers HTML, CSS et JS pour expliquer mon process.
==> La stylisation des éléments du site/application s'opèreront en CSS et non en SCSS par manque de temps/organisation.


Observation personnelle : 
Ensemble brouillon par manque d'organisation et une mauvaise gestion du stress. Au global, les éléments principaux attendus sont présents mais maladroits.
L'usage du CSS plutôt que du SCSS pour ne pas s'emmêler les pinceaux sera une source de problème pour de futurs maintenances.
Le JS resemble un peu à une usine à gaz car peu de fonctions ont été utilisés.
Le site n'est pas fidèle à la maquette, surtout en application mobile.