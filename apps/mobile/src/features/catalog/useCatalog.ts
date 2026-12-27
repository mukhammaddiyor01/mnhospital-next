import { useEffect, useRef, useState } from 'react';
import {
  ApiConfigurationError,
  fetchItem,
  fetchList,
  fetchRelatedServices,
  type Catalog,
  type CatalogKind,
} from './catalogApi';
import { hasNextPage, mergeById, type CatalogError, type CatalogFilter, type Service } from './catalogModel';
import { createCatalogRequestGate } from './catalogRequestGate';

const toError = (cause: unknown): CatalogError =>
  cause instanceof ApiConfigurationError ? 'configuration' : 'unavailable';

// The filter is read per request; remount the caller (React `key`) when it changes.
export function useCatalogList<K extends CatalogKind>(kind: K, filter?: CatalogFilter) {
  const [page, setPage] = useState(1);
  const [revision, setRevision] = useState(0);
  const [items, setItems] = useState<Catalog[K][]>([]);
  const [total, setTotal] = useState(0);
  const [lastPageSize, setLastPageSize] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<CatalogError | null>(null);
  const gate = useRef<ReturnType<typeof createCatalogRequestGate> | null>(null);
  const requests = gate.current ?? (gate.current = createCatalogRequestGate());

  useEffect(() => {
    const controller = new AbortController();
    const generation = requests.begin();
    const isCurrent = () => requests.accepts(generation, controller.signal);
    setLoading(true);
    setError(null);
    fetchList(kind, page, controller.signal, filter)
      .then((result) => {
        if (!isCurrent()) return;
        setItems((current) => mergeById(page === 1 ? [] : current, result.items));
        setTotal(result.total);
        setLastPageSize(result.items.length);
      })
      .catch((cause: unknown) => {
        if (isCurrent()) setError(toError(cause));
      })
      .finally(() => {
        if (isCurrent()) {
          requests.finish();
          setLoading(false);
          setRefreshing(false);
        }
      });
    return () => controller.abort();
  }, [kind, page, revision, requests]);

  const reload = (replaceCurrentList: boolean) => {
    // A pull-to-refresh should replace an in-flight next page. The effect
    // aborts that request when the page returns to one.
    if (!requests.requestReload(loading, replaceCurrentList)) return;
    if (replaceCurrentList) {
      // Invalidate a pending page before React runs the effect cleanup.
      setRefreshing(true);
      setPage(1);
    }
    setRevision((value) => value + 1);
  };

  const hasMore = hasNextPage(page, total, lastPageSize);

  return {
    items,
    total,
    loading,
    refreshing,
    error,
    hasMore,
    retry: () => reload(false),
    refresh: () => reload(true),
    loadMore: () => {
      if (!requests.requestNextPage(loading, Boolean(error), hasMore)) return;
      setPage((value) => value + 1);
    },
  };
}

export function useCatalogItem<K extends CatalogKind>(kind: K, id: unknown) {
  const [revision, setRevision] = useState(0);
  const [item, setItem] = useState<Catalog[K] | null>(null);
  const [error, setError] = useState<CatalogError | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setItem(null);
    setError(null);
    fetchItem(kind, id, controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) setItem(result);
      })
      .catch((cause: unknown) => {
        if (!controller.signal.aborted) setError(toError(cause));
      });
    return () => controller.abort();
  }, [kind, id, revision]);

  return { item, error, retry: () => setRevision((value) => value + 1) };
}

// Related items are optional: a failure leaves the section out and the detail stays usable.
export function useRelatedServices(id: unknown) {
  const [items, setItems] = useState<Service[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    setItems([]);
    fetchRelatedServices(id, controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) setItems(result);
      })
      .catch(() => {});
    return () => controller.abort();
  }, [id]);

  return items;
}
