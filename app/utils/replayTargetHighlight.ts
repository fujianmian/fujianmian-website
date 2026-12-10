export function replayTargetHighlight(id: string) {
  const target = document.getElementById(id);
  const highlight = target?.getAnimations().find(
    (animation) => animation instanceof CSSAnimation && animation.animationName === "target-highlight",
  );

  if (highlight) {
    highlight.currentTime = 0;
    highlight.play();
  }
}
