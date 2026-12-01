'use client';

import { useStarredPlans } from './StarredPlansProvider';

export default function StarButton({ planId }) {
  const { isStarred, toggleStar } = useStarredPlans();
  const starred = isStarred(planId);

  return (
    <button
      type="button"
      className={starred ? 'star starred' : 'star'}
      aria-pressed={starred}
      onClick={() => toggleStar(planId)}
    >
      {starred ? <>&#9733; Starred</> : <>&#9734; Star</>}
    </button>
  );
}
