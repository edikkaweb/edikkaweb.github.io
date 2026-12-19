# Le laboratoire ouvert d’Edikka

[Explorer les expériences](https://edikkaweb.github.io/) · [English](https://edikkaweb.github.io/index-en.html) · [Bibliothèque Edikka](https://www.edikka.com/bibliotheque)

Les quatre parcours suivent le [Labo Edikka](https://www.edikka.com/bibliotheque/labo). **Essayer** ouvre directement l’exercice sur Edikka. **Preuves** mène à la méthode et aux résultats dans la langue choisie. **Code** ouvre le dépôt du projet.

## Construire et vérifier

Node.js 22 ou ultérieur ; aucune dépendance à installer.

```sh
npm run build
npm test
```

Les sources sont `projects.json`, `assets/` et `scripts/build.mjs`. `dist/` est généré et non suivi. GitHub Actions vérifie les deux langues et les ressources avant de publier. La galerie fonctionne sans JavaScript, sans traceur, sans police distante.

Pour actualiser les fiches, comparez les exercices de `projects.json` aux catalogues [français](https://www.edikka.com/bibliotheque/labo.json) et [anglais](https://www.edikka.com/en/library/lab.json). Conservez le fragment de chaque exercice et vérifiez les deux pages de preuves. Si le [profil](https://github.com/edikkaweb/edikkaweb) est également présent à côté du dépôt, comparez les destinations avec `npm test -- ../edikkaweb/README.md`. Ce contrôle facultatif fonctionne sans réseau.

Les captures historiques conservent leurs adresses pour les liens existants. La galerie affiche les questions et les consignes sans charger ces images. Les dépôts des expériences documentent les résultats, les versions et les licences.

## Contribuer

Pour signaler un lien ou proposer une expérience : ouvrir une issue avec la page, la langue et le résultat attendu. Une proposition de code doit conserver les deux langues, les destinations explicites, l’accès clavier et les droits des ressources. Exécuter les deux commandes ci-dessus avant une pull request. Ne pas transmettre de donnée personnelle ou de secret dans une issue publique.

## English

The four paths follow [Edikka Lab](https://www.edikka.com/en/library/lab). **Try it** opens the exercise on Edikka. **Evidence** opens the methods and findings in English. **Code** opens the project repository.

The bilingual catalogue lives in `projects.json`. Use Node.js 22 or later to run `npm run build` and `npm test`. The site works without client-side JavaScript, tracking or remote fonts. Run `npm test -- ../edikkaweb/README.md` to compare links with a neighbouring profile checkout. Check each repository for the scope of the findings and licence terms.

## Droits / Rights

Le [code original](LICENSE) est sous licence MIT. L’identité Edikka, sa fiole et ses visuels restent la propriété d’Edikka. Les captures historiques sont attribuées à Edikka et Bertrand Morel. Chaque corpus conserve sa licence. Les flèches proviennent du sprite Edikka. La flèche verticale et sa rotation reprennent CoreUI Free de creativeLabs Łukasz Holeczek sous [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

The [original code](LICENSE) is MIT licensed. Edikka retains the rights to its brand, flask and artwork. Historical screenshots are credited to Edikka and Bertrand Morel. Each dataset retains its own licence. The vertical arrow and its rotated version come from CoreUI Free by creativeLabs Łukasz Holeczek under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
