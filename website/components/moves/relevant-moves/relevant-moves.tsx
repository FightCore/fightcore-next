import { RelevantMovesCategoryDisplay } from '@/components/moves/relevant-moves/relevant-moves-category';
import { FightcoreCard } from '@/components/ui/fightcore-card';
import { RelevantMoveCategory } from '@/utilities/relevant-moves-creator';

export interface RelevantMovesParams {
  relevantMoves: RelevantMoveCategory[];
}

export function RelevantMoves(params: Readonly<RelevantMovesParams>) {
  if (!params.relevantMoves || params.relevantMoves.length === 0) {
    return <></>;
  }

  return (
    <FightcoreCard>
      <FightcoreCard.Header>
        <FightcoreCard.Title>Other moves</FightcoreCard.Title>
      </FightcoreCard.Header>
      <FightcoreCard.Body className="p-0">
        {params.relevantMoves.map((section) => {
          return <RelevantMovesCategoryDisplay key={section.label} category={section} />;
        })}
      </FightcoreCard.Body>
    </FightcoreCard>
  );
}
