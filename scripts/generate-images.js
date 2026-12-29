// Génère src/theme/recipeImages.ts à partir des photos de assets/images.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const folder = path.join(root, 'assets', 'images');
const recipes = require(path.join(root, 'assets', 'data', 'recipes.json'));
const files = fs.existsSync(folder) ? fs.readdirSync(folder) : [];

const found = recipes.map((r) => r.image).filter((name) => files.includes(name));
const missing = recipes.map((r) => r.image).filter((name) => !files.includes(name));

const lines = found.map((name) => `  '${name}': require('../../assets/images/${name}'),`);
fs.writeFileSync(
  path.join(root, 'src', 'theme', 'recipeImages.ts'),
  [
    "import type { ImageSourcePropType } from 'react-native';",
    '',
    '// Fichier généré par scripts/generate-images.js : ne pas modifier à la main.',
    'export const RECIPE_IMAGES: Record<string, ImageSourcePropType> = {',
    ...lines,
    '};',
    '',
  ].join('\n'),
);

console.log(`${found.length} photos trouvées, ${missing.length} manquantes.`);
if (missing.length) console.log('À ajouter dans assets/images :\n' + missing.join('\n'));
