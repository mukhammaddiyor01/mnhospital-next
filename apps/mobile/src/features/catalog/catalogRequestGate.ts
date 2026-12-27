// One catalog list owns one request sequence. A refresh invalidates its old page
// immediately, without waiting for React to clean up the previous effect.
export function createCatalogRequestGate() {
  let generation = 0;
  let nextPagePending = false;
  let reloadPending = false;

  return {
    begin: () => ++generation,
    accepts: (requestGeneration: number, signal: AbortSignal) =>
      !signal.aborted && requestGeneration === generation,
    finish: () => {
      nextPagePending = false;
      reloadPending = false;
    },
    requestReload: (loading: boolean, replaceCurrentList: boolean) => {
      if (reloadPending || (loading && !(replaceCurrentList && nextPagePending))) return false;
      reloadPending = true;
      if (replaceCurrentList) generation += 1;
      return true;
    },
    requestNextPage: (loading: boolean, hasError: boolean, hasMore: boolean) => {
      if (loading || hasError || nextPagePending || reloadPending || !hasMore) return false;
      nextPagePending = true;
      return true;
    },
  };
}
