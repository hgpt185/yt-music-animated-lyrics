// Local compatibility patch for the pinned renderer. Keep lyric animation running
// while the host disables both automatic scrolling and pending scroll animations.
export function patchRendererScroll(source) {
  const replacements = [
    ['export function resetScrollResume(engine) {\n    engine.scrollResumeTime = 0;\n}',
      'export function resetScrollResume(engine) {\n    engine.scrollResumeTime = 0;\n    engine.wasUserScrolling = true;\n}'],
    ['smoothScroll: options.smoothScroll ?? true,',
      'smoothScroll: options.smoothScroll ?? true,\n        autoScrollEnabled: options.autoScrollEnabled ?? true,'],
    ['if (!isStage && animationConfig.enabled.scroll) {',
      'if (!isStage && animationConfig.enabled.scroll && options.autoScrollEnabled) {'],
    ['if (engine.scrollResumeTime < Date.now() || engine.scrollPos === -1) {',
      'if (options.autoScrollEnabled && (engine.scrollResumeTime < Date.now() || engine.scrollPos === -1)) {'],
  ];
  for (const [before, after] of replacements) {
    if (source.split(before).length !== 2) throw new Error(`Renderer scroll patch no longer matches: ${before}`);
    source = source.replace(before, after);
  }
  return source;
}
