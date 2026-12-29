
# CookNote

Application de recettes, liste de courses et carnet de cuisine, 100 % locale (aucun serveur).

## Choix techniques

- **Type de projet :** Expo avec development build (MMKV et VisionCamera ne sont pas dans Expo Go)
- **Langage :** TypeScript `strict` et `noUncheckedIndexedAccess`
- **Navigation :** Expo Router : routes par fichiers, paramètres typés, `Stack.Protected` pour le flux public / privé
- **État :** Zustand (5 stores) avec `persist` et MMKV, thème par Context
- **Natif :** VisionCamera (photo et QR), galerie, splash screen, icône

## Installation et lancement

```bash
npm install
npx eas-cli@latest build --profile development --platform android   # une fois
npx expo start --dev-client
```

APK autonome : `npx eas-cli@latest build --profile preview --platform android`

Vérification des types : `npm run typecheck`

Après ajout de photos dans `assets/images` : `node scripts/generate-images.js`

## Architecture

```
app/              écrans et navigation
src/components/   atoms, molecules, organisms, templates (Atomic Design)
src/repositories/ seul accès au catalogue JSON
src/store/        stores Zustand et adaptateur MMKV
src/hooks/  src/theme/  src/types/  src/utils/
```

Les écrans passent par les stores ; ils n'accèdent ni au JSON ni à MMKV.

## Fonctionnalités

Inscription et connexion locales (mot de passe hashé avec sel), catalogue de 20 recettes, recherche et filtres,
favoris, recettes personnelles avec photo, liste de courses, carnet de cuisine avec scan QR, statistiques.

QR codes de test : `docs/qr/` (`r-999` est volontairement inconnu).

## Limites

L'authentification est locale : elle ne remplace pas un serveur. MMKV ne remplace pas une base de production.

## Captures d'écran

À placer dans `docs/screenshots/`.

## Répartition des tâches

Projet réalisé seule (sans binôme).
