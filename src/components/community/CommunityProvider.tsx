"use client";

import {
  createContext,
  useContext,
  useMemo,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";
import {
  communityReducer,
  initialCommunityState,
  type CommunityAction,
} from "@/lib/community/communityState";
import type {
  CommunityCategory,
  CommunityDiscussion,
  CommunityEvent,
  CommunityFilters,
  CommunitySort,
  CommunityState,
} from "@/types/community";

export type CommunityActions = {
  setDiscussions: (discussions: CommunityDiscussion[]) => void;
  addDiscussion: (discussion: CommunityDiscussion) => void;
  setCategories: (categories: CommunityCategory[]) => void;
  setEvents: (events: CommunityEvent[]) => void;
  setFilter: (filters: Partial<CommunityFilters>) => void;
  setSort: (sort: CommunitySort) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  reset: (state?: CommunityState) => void;
};

const CommunityStateContext = createContext<CommunityState | null>(null);
const CommunityDispatchContext =
  createContext<Dispatch<CommunityAction> | null>(null);

function createInitialState(
  initialState?: Partial<CommunityState>,
): CommunityState {
  return {
    ...initialCommunityState,
    ...initialState,
    filters: { ...initialCommunityState.filters, ...initialState?.filters },
  };
}

type Props = {
  children: ReactNode;
  /** Seed state (e.g. sample or server-fetched data). Read once on mount. */
  initialState?: Partial<CommunityState>;
};

export default function CommunityProvider({ children, initialState }: Props) {
  const [state, dispatch] = useReducer(
    communityReducer,
    initialState,
    createInitialState,
  );

  return (
    <CommunityStateContext.Provider value={state}>
      <CommunityDispatchContext.Provider value={dispatch}>
        {children}
      </CommunityDispatchContext.Provider>
    </CommunityStateContext.Provider>
  );
}

export function useCommunityState(): CommunityState {
  const state = useContext(CommunityStateContext);
  if (state === null) {
    throw new Error("useCommunityState must be used within a CommunityProvider");
  }
  return state;
}

export function useCommunityDispatch(): Dispatch<CommunityAction> {
  const dispatch = useContext(CommunityDispatchContext);
  if (dispatch === null) {
    throw new Error(
      "useCommunityDispatch must be used within a CommunityProvider",
    );
  }
  return dispatch;
}

export function useCommunity(): {
  state: CommunityState;
  dispatch: Dispatch<CommunityAction>;
  actions: CommunityActions;
} {
  const state = useCommunityState();
  const dispatch = useCommunityDispatch();

  const actions = useMemo<CommunityActions>(
    () => ({
      setDiscussions: (discussions) =>
        dispatch({ type: "set-discussions", discussions }),
      addDiscussion: (discussion) =>
        dispatch({ type: "add-discussion", discussion }),
      setCategories: (categories) =>
        dispatch({ type: "set-categories", categories }),
      setEvents: (events) => dispatch({ type: "set-events", events }),
      setFilter: (filters) => dispatch({ type: "set-filter", filters }),
      setSort: (sort) => dispatch({ type: "set-sort", sort }),
      setLoading: (isLoading) => dispatch({ type: "set-loading", isLoading }),
      setError: (error) => dispatch({ type: "set-error", error }),
      reset: (resetState) => dispatch({ type: "reset", state: resetState }),
    }),
    [dispatch],
  );

  return { state, dispatch, actions };
}
