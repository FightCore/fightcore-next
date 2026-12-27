import { Character } from '@/models/character';
import { Move } from '@/models/move';
import { moveRoute } from '@/utilities/routes';

export interface RelevantMoveCategory {
  label: string;
  moves: RelevantMove[];
}

export interface RelevantMove {
  displayName: string;
  url: string;
}

const relevantMoves = [
  { label: 'Grounded attacks', moves: ['jab1', 'jab2', 'jab3', 'rjab', 'dattack'] },
  { label: 'Smashes', moves: ['fsmash', 'usmash', 'dsmash', 'fsmash2'] },
  { label: 'Specials', moves: ['upb', 'sideb', 'downb', 'neutralb'] },
  { label: 'Specials (air)', moves: ['aupb', 'asideb', 'adownb', 'aneutralb'] },
  { label: 'Tilts', moves: ['ftilt', 'utilt', 'dtilt'] },
  { label: 'Aerial attacks', moves: ['fair', 'dair', 'uair', 'bair', 'zair'] },
  { label: 'Grabs and Throws', moves: ['grab', 'dashgrab', 'fthrow', 'uthrow', 'bthrow', 'dthrow'] },
  { label: 'Dodges', moves: ['airdodge', 'spotdodge', 'rollforward', 'rollbackwards'] },
];

export function createRelevantMoves(move: Move, character: Character): RelevantMoveCategory[] {
  const result: RelevantMoveCategory[] = [];

  for (const section of relevantMoves) {
    const moves = character.moves.filter(
      (storedMove) =>
        section.moves.findIndex((relatedMove) => storedMove.normalizedName === relatedMove) !== -1 &&
        storedMove.normalizedName !== move.normalizedName,
    );

    if (!moves) {
      continue;
    }

    result.push({
      label: section.label,
      moves: moves.map((relatedMove) => ({
        displayName: relatedMove.name,
        url: moveRoute(character, relatedMove),
      })),
    });
  }

  return result;
}
