import * as Crypto from 'expo-crypto';
import { Directory, File, Paths } from 'expo-file-system';

const folder = () => new Directory(Paths.document, 'photos');

/** Copie une photo temporaire dans le dossier de documents pour qu'elle survive au redémarrage. */
export async function persistPhoto(sourceUri: string): Promise<string> {
  folder().create({ idempotent: true, intermediates: true });
  const extension = sourceUri.split('.').pop()?.toLowerCase() === 'png' ? 'png' : 'jpg';
  const destination = new File(folder(), `${Crypto.randomUUID()}.${extension}`);
  await new File(sourceUri).copy(destination);
  return destination.uri;
}
