import { createEvent } from '@/utilities/create-event';
import { RelevantMoveCategory } from '@/utilities/relevant-moves-creator';
import { Pressable, PressEvent } from '@heroui/react';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { FaCaretDown, FaCaretRight } from 'react-icons/fa6';

export interface RelevantMovesCategoryDisplayParams {
  category: RelevantMoveCategory;
}

export function RelevantMovesCategoryDisplay(params: Readonly<RelevantMovesCategoryDisplayParams>) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const icon = isOpen ? <FaCaretDown className="mr-1 inline-block" /> : <FaCaretRight className="mr-1 inline-block" />;

  const openLink = (url: string, event: PressEvent) => {
    createEvent('open-relevant-move', { url });
    router.push(url);
  };

  return (
    <div
      key={params.category.label}

      className="border-b border-gray-200 px-4 py-2 dark:border-slate-800"
    >
      <Pressable onPress={() => setIsOpen(!isOpen)}>
        <div className="flex cursor-pointer items-center text-sm">
          {icon}

          {params.category.label}
        </div>
      </Pressable>

      {isOpen && (
        <div className="grid grid-cols-2 py-1">
          {params.category.moves.map((move) => {
            return (
              <Pressable key={move.url} onPress={(event) => openLink(move.url, event)}>
                <div className="text-muted cursor-pointer text-xs font-semibold">
                  <span className="text-muted">{move.displayName}</span>
                </div>
              </Pressable>
            );
          })}
        </div>
      )}
    </div>
  );
}
