import {
  createContext,
  useContext,
  useMemo,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";
import {
  draftKey,
  type Choice,
  type Currency,
  type Draft,
  type LineId,
  type Posted,
} from "./model";

// What the visitor has chosen, for the whole page: which line is followed, the currency, the
// forecast method, and what was posted. Every band reads it, so a change shows everywhere.

/** One posting, or one taken back. The newest comes first and nothing is ever removed. */
export type Entry = { draft: Draft; at: string; back: boolean };

type State = {
  line: LineId;
  cur: Currency;
  choice: Choice;
  posted: Posted;
  log: readonly Entry[];
};

type Action =
  | { set: Partial<Pick<State, "line" | "cur" | "choice">> }
  | { post: Draft; at: string }
  | { revert: Draft; at: string };

function next(s: State, a: Action): State {
  if ("set" in a) return { ...s, ...a.set };
  const draft = "post" in a ? a.post : a.revert;
  const back = "revert" in a;
  const key = draftKey(draft);
  if (s.posted.includes(key) !== back) return s;
  return {
    ...s,
    posted: back ? s.posted.filter((k) => k !== key) : [...s.posted, key].sort(),
    log: [{ draft, at: a.at, back }, ...s.log],
  };
}

const START: State = { line: "ebitda", cur: "USD", choice: null, posted: [], log: [] };

const Front = createContext<State & { send: Dispatch<Action> }>({ ...START, send: () => {} });
export const useFront = () => useContext(Front);

export function FrontState({ children }: { children: ReactNode }) {
  const [state, send] = useReducer(next, START);
  const value = useMemo(() => ({ ...state, send }), [state]);
  return <Front.Provider value={value}>{children}</Front.Provider>;
}
