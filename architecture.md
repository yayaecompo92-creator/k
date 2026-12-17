# Architecture & direction visuelle

## Produit
Portfolio one-page public, statique et responsive, destiné aux recruteurs et responsables sécurité qui consultent le profil public W1sd3 depuis Nantes ou à distance.

## Design Movement
Cyber-noir éditorial / SOC console : une interface sombre, dense mais respirante, qui transforme les preuves de compétence en tableau de bord lisible.

## Principes
- Contraste élevé et hiérarchie éditoriale nette : le contenu reste lisible avant l’effet technique.
- Preuves avant promesses : chaque domaine est illustré par outils, méthodes ou résultats concrets.
- Accent lime spectral comme signal de statut, jamais comme décoration pleine page.
- Sections ancrées et scannables, avec un rythme asymétrique plutôt qu’une grille de cartes uniforme.

## Palette
Fond obsidienne #080b10, panneaux #10151c, texte blanc froid #ecf4f0, texte secondaire #91a39d, accent signature vert lime #b7f34a, accent secondaire bleu électrique #62a5ff. Le vert évoque un signal positif dans un SOC ; le bleu garde la dimension ingénierie et réseau.

## Layout
Navigation sticky compacte, hero en deux colonnes (déclaration à gauche, terminal de statut à droite), sections pleine largeur avec rail de numérotation, puis grilles asymétriques pour les preuves, projets et parcours.

## Signature elements
1. Filets de grille et lignes de scan très légères en arrière-plan.
2. Pastilles de statut et micro-labels en monospace.
3. Terminal “LAB STATUS” avec curseur et métriques.

## Interaction
Les ancres scrollent doucement. Les cartes projets se soulèvent légèrement au survol. Les boutons ont un feedback de bordure et de halo, sans animations bruyantes.

## Animation
Entrées douces par translation verticale de 12px et fondu, durée 500ms. Le terminal utilise uniquement un caret clignotant lent ; aucun effet de glitch permanent.

## Typographie
Space Grotesk pour les titres et le wordmark, IBM Plex Mono pour les labels, métriques, tags et extraits de terminal. Les titres sont courts, précis et en casse phrase.

## Brand essence
Un profil d’ingénieur cybersécurité en construction, qui relie le terrain réseau, la sécurité applicative et le développement robuste. Personnalité : rigoureux, curieux, opérationnel.

## Brand voice
Directe, calme, orientée preuve.
- “Observer. Comprendre. Réduire la surface d’attaque.”
- “Disponible pour une alternance 2027–2028 en SOC, pentest ou ingénierie sécurité.”

## Wordmark
Monogramme “YA” dans un hexagone ouvert, accompagné d’un point de statut lime et du suffixe `/SECURITY.LOG`.

## Signature brand color
Vert lime spectral #b7f34a.

## Architecture technique
React + Vite + Tailwind CSS dans le starter Webdev. Une route `/` et une route `/404`, sans base de données ni serveur applicatif requis. Les liens de contact utilisent mailto/tel et le CV est servi depuis `public/cv_pro.pdf`.
