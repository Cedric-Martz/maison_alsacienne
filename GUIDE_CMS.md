# Guide rapide pour les éditeurs

## Retrouver les fichiers du site

Ouvrir **Médias** pour consulter les fichiers déjà publiés. Ils sont répartis
en trois bibliothèques :

- **Documents du site** : dépliants, formulaires et dossiers PDF permanents ;
- **Photos du site** : images utilisées dans les pages et la galerie ;
- **PDF et images des actualités et publications** : pièces jointes ajoutées aux actualités.

## Modifier les informations pratiques

Ouvrir **Informations pratiques**, modifier les champs voulus, vérifier les
horaires, tarifs et coordonnées, puis enregistrer.

## Ajouter une actualité

1. Ouvrir **Actualités** et créer une entrée.
2. Renseigner la date, une accroche courte, le titre et un résumé de 2 à 3 phrases.
3. Dans **PDF ou image à ouvrir**, importer le PDF ou l’image à publier.
4. Pour une image, renseigner si possible sa description pour les visiteurs utilisant un lecteur d’écran.
5. Renseigner éventuellement le texte du lien, par exemple « Consulter l’affiche ».
6. Cliquer sur **Enregistrer**. Le document et l’actualité seront publiés ensemble après quelques minutes. La mise en page, la taille du texte et le cadrage du visuel sont appliqués automatiquement.

## Ajouter un événement

Ouvrir **Programme et événements**, créer une entrée, puis renseigner la date
de tri et la date telle qu’elle doit apparaître sur le site. Les événements
sont automatiquement affichés dans l’ordre chronologique.

## Gérer la galerie

Ouvrir **Galerie photos**. Chaque ligne correspond à une photo et contient le
fichier, la légende et l’année. Il est possible de réordonner, ajouter ou
supprimer des photos avant d’enregistrer.

## Après l’enregistrement

La publication GitHub Pages démarre automatiquement. Elle prend généralement
quelques minutes. En cas d’erreur, ne pas multiplier les modifications :
prévenir l’administrateur du dépôt en indiquant le dernier contenu modifié.

## Prévisualiser les contenus CMS en local

Les fichiers HTML situés à la racine sont les gabarits du site. Il ne faut pas
servir directement cette racine, car les contenus enregistrés par Pages CMS n’y
sont pas encore injectés.

Depuis la racine du dépôt, générer puis servir le dossier `_site` :

```sh
python3 tools/build_site.py --output _site
php -S localhost:8000 -t _site
```

Après une nouvelle modification dans Pages CMS, relancer la première commande,
puis actualiser la page dans le navigateur.
