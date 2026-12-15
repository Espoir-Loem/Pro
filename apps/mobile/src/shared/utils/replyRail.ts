/** Width of the rail column, equal to the parent avatar plus its gap so replies align with the parent text. */
export const replyRailWidth = 48;

const railX = "left-[19.5px]";

/** Vertical line that continues the rail past a branch, absent after the last branch. */
export function branchLineClass(last: boolean): string | null {
  if (last) return null;
  return `absolute ${railX} top-0 bottom-0 w-px bg-line`;
}

/** Curved elbow joining the rail to the vertical center of a branch. */
export function branchCurveClass(): string {
  return `absolute ${railX} -top-2 h-7 w-7 rounded-bl-[14px] border-b border-l border-line`;
}

/** Rail segment under the parent avatar, drawn only when the comment has replies. */
export function parentRailClass(hasReplies: boolean): string | null {
  if (!hasReplies) return null;
  return `absolute ${railX} top-11 bottom-0 w-px bg-line`;
}
