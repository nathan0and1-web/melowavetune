# MeloWave Tune — site de vente

Site statique (HTML/CSS/JS, aucun build), hébergé gratuitement sur **GitHub Pages**
(dépôt `nathan0and1-web/melowavetune`, adresse `https://nathan0and1-web.github.io/melowavetune/`).
Prix : **29 € lancement / 39 € ensuite**. Encaissement : **Gumroad** (marchand officiel, TVA gérée).
Produit Gumroad : https://nathanspark5528.gumroad.com/l/ueivl (brouillon, publication à venir).

## Structure

```
melowave-tune-site/
├── index.html            Page produit (FR)
├── en.html               Page produit (EN, version courte)
├── cgv.html              Conditions générales de vente (Gumroad marchand officiel)
├── remboursement.html    Politique de remboursement 14 jours
├── confidentialite.html  Politique de confidentialité (RGPD)
├── licence.html          Résumé de licence (EULA)
├── listing.md            Textes Gumroad FR/EN + checklist compte vendeur Nathan
├── netlify.toml          Configuration Netlify (en-têtes, cache)
├── robots.txt
└── assets/
    ├── config.js         ★ URLs checkout + essai (placeholders TODO)
    ├── style.css
    ├── app.js            Boutons, démo A/B, maquette plugin interactive
    ├── demo_before.wav   Démo « avant » (provisoire, voir ci-dessous)
    ├── demo_after.wav    Démo « après »
    └── favicon.svg
```

## Hébergement : GitHub Pages (gratuit, sans Netlify)

Le site est publié depuis ce dépôt GitHub : chaque push sur `main` met le site à jour.
Activation (une seule fois) : dépôt GitHub → Settings → Pages → Source « Deploy from a branch »,
branche `main`, dossier `/ (root)`. Le fichier `.nojekyll` à la racine évite le traitement Jekyll.

## Brancher un domaine .com plus tard

Un .com n'est jamais durablement gratuit (frais du registre ~11 $/an au minimum) ;
le moins cher honnête est un registrar au prix coûtant (Porkbun, Cloudflare Registrar).
Une fois le domaine acheté :
1. Dans le dépôt : Settings → Pages → Custom domain → saisir le domaine (ex. `melowavetune.com`).
2. Chez le registrar, créer les enregistrements DNS indiqués par GitHub
   (4 enregistrements A vers les IP GitHub Pages + un CNAME `www` vers `nathan0and1-web.github.io`).
3. Cocher « Enforce HTTPS » dès que le certificat est prêt (automatique).
4. Mettre à jour le lien depuis le site studio vers la page produit.

## Activer la vente (remplacer les placeholders)

Tout passe par **`assets/config.js`** — un seul fichier à modifier :

1. `CHECKOUT_URL` : remplace `https://gumroad.com/l/TODO-melowave-tune` par l'URL réelle du produit Gumroad publié (le brouillon est créé via la connexion Gumroad de Muse après connexion du compte par Nathan ; publication seulement après son approbation et quand le zip du plugin existe).
2. `TRIAL_DOWNLOAD_URL` : URL publique et stable du zip d'essai 14 jours (Netlify, GitHub Releases, ou produit Gumroad gratuit). Évite les liens qui expirent.
3. Redéploie (glisser-déposer ou push Git). Tant qu'une valeur contient `TODO`, le bouton correspondant affiche « Bientôt disponible » au lieu d'un faux lien.

## Mettre à jour le zip d'essai / la démo

- Nouveau zip d'essai : remplace le fichier à l'URL de `TRIAL_DOWNLOAD_URL` (même nom = aucun changement de site), ou change l'URL dans `config.js`.
- Démo audio : les fichiers actuels sont la **démo du moteur du plugin** (voix synthétique par formants, 9 notes de Do majeur à +30…+50 cents, traitée par le moteur MeloWave Tune ; erreur moyenne mesurée 40,2 → 0,6 cent), copiée depuis `~/workspace/melowave-tune/demo/` le 2026-12-10. Une démo chantée par une vraie voix pourra la remplacer plus tard (mêmes noms de fichiers).
- Captures du plugin : la section interface est une maquette HTML/CSS interactive, présentée comme telle. Quand de vraies captures existent, on peut les ajouter à côté ou remplacer la maquette.

## Avant la mise en vente — checklist

- [ ] Personnaliser les pages légales : tous les `[À COMPLÉTER]` (identité du vendeur, adresse, statut/SIRET, médiateur, dates) dans `cgv.html`, `confidentialite.html`, `licence.html`.
- [ ] Joindre le texte EULA complet dans le zip du plugin.
- [ ] Compte Gumroad connecté + payout complété par Nathan (voir `listing.md`).
- [ ] Produit Gumroad publié, `CHECKOUT_URL` et `TRIAL_DOWNLOAD_URL` remplis dans `config.js`.
- [ ] Démo audio du plugin final en place, mention « provisoire » retirée.
- [ ] Vérifier la liste des DAW/versions réellement testés et ajuster la section Compatibilité.
- [ ] Faire un achat test complet (achat → e-mail → téléchargement → activation → remboursement test si possible).

## Test local

```
cd melowave-tune-site
python3 -m http.server 8000
# ouvrir http://localhost:8000
```
