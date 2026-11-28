export function createListeners() {
  const cleanups = [];
  return {
    on(target, type, listener, options) {
      target.addEventListener(type, listener, options);
      cleanups.push(() => target.removeEventListener(type, listener, options));
    },
    dispose() { cleanups.forEach(cleanup => cleanup()); },
  };
}
