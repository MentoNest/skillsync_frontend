import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type {
  CommunityDiscussion,
  CommunityState,
} from "../../types/community";
// Node's type stripping needs the explicit .ts extension; the bundler
// module resolution used by tsc does not allow it without a tsconfig change.
// @ts-expect-error -- see above
import { communityReducer, initialCommunityState, selectVisibleDiscussions } from "./communityState.ts";

const discussions: CommunityDiscussion[] = [
  {
    id: "1",
    author: "Maya Chen",
    title: "How do you structure your first mentorship session?",
    timestamp: "2h ago",
    category: "Mentorship",
    likes: 24,
    replies: 8,
    trending: true,
    tags: ["mentorship"],
  },
  {
    id: "2",
    author: "Jordan Rivera",
    title: "Best resources for system design practice",
    timestamp: "5h ago",
    category: "Engineering",
    likes: 18,
    replies: 12,
    trending: true,
  },
  {
    id: "3",
    author: "Aisha Patel",
    title: "Sharing my career transition roadmap",
    timestamp: "1d ago",
    category: "Career",
    likes: 9,
    replies: 3,
    mine: true,
  },
];

function stateWith(overrides: Partial<CommunityState> = {}): CommunityState {
  return {
    ...initialCommunityState,
    discussions,
    filters: { tab: "latest", category: null, search: "" },
    ...overrides,
  };
}

const ids = (items: CommunityDiscussion[]) => items.map((item) => item.id);

describe("communityReducer", () => {
  it("sets discussions, categories, and events", () => {
    const categories = [{ id: "career", name: "Career" }];
    const events = [
      {
        id: "e1",
        title: "Kickoff",
        host: "Maya Chen",
        startsAt: "2027-01-15T17:00:00.000Z",
        registrationCount: 42,
      },
    ];

    let state = communityReducer(initialCommunityState, {
      type: "set-discussions",
      discussions,
    });
    state = communityReducer(state, { type: "set-categories", categories });
    state = communityReducer(state, { type: "set-events", events });

    assert.equal(state.discussions, discussions);
    assert.equal(state.categories, categories);
    assert.equal(state.events, events);
  });

  it("prepends added discussions without mutating the previous state", () => {
    const before = stateWith();
    const added: CommunityDiscussion = {
      id: "4",
      author: "Sam Lee",
      title: "New here",
      timestamp: "just now",
      category: "Mentorship",
      likes: 0,
      replies: 0,
      mine: true,
    };

    const after = communityReducer(before, {
      type: "add-discussion",
      discussion: added,
    });

    assert.deepEqual(ids(after.discussions), ["4", "1", "2", "3"]);
    assert.deepEqual(ids(before.discussions), ["1", "2", "3"]);
  });

  it("merges partial filter updates and keeps the rest", () => {
    const before = stateWith({
      filters: { tab: "trending", category: null, search: "" },
    });

    const after = communityReducer(before, {
      type: "set-filter",
      filters: { category: "Career" },
    });

    assert.deepEqual(after.filters, {
      tab: "trending",
      category: "Career",
      search: "",
    });
    assert.equal(before.filters.category, null);
  });

  it("sets sort, loading, and error", () => {
    let state = communityReducer(initialCommunityState, {
      type: "set-sort",
      sort: "likes",
    });
    state = communityReducer(state, { type: "set-loading", isLoading: true });
    state = communityReducer(state, {
      type: "set-error",
      error: "Could not load discussions.",
    });

    assert.equal(state.sort, "likes");
    assert.equal(state.isLoading, true);
    assert.equal(state.error, "Could not load discussions.");

    state = communityReducer(state, { type: "set-error", error: null });
    assert.equal(state.error, null);
  });

  it("resets to the initial state, or to a provided state", () => {
    const dirty = stateWith({ sort: "replies", error: "boom" });
    assert.deepEqual(
      communityReducer(dirty, { type: "reset" }),
      initialCommunityState,
    );

    const seed = stateWith();
    assert.equal(communityReducer(dirty, { type: "reset", state: seed }), seed);
  });
});

describe("selectVisibleDiscussions", () => {
  it("filters by tab", () => {
    assert.deepEqual(
      ids(
        selectVisibleDiscussions(
          stateWith({ filters: { tab: "trending", category: null, search: "" } }),
        ),
      ),
      ["1", "2"],
    );
    assert.deepEqual(
      ids(
        selectVisibleDiscussions(
          stateWith({ filters: { tab: "my-posts", category: null, search: "" } }),
        ),
      ),
      ["3"],
    );
    assert.deepEqual(ids(selectVisibleDiscussions(stateWith())), ["1", "2", "3"]);
  });

  it("filters by category", () => {
    const state = stateWith({
      filters: { tab: "latest", category: "Engineering", search: "" },
    });
    assert.deepEqual(ids(selectVisibleDiscussions(state)), ["2"]);
  });

  it("searches title, author, category, and tags case-insensitively", () => {
    const search = (value: string) =>
      ids(
        selectVisibleDiscussions(
          stateWith({ filters: { tab: "latest", category: null, search: value } }),
        ),
      );

    assert.deepEqual(search("SYSTEM DESIGN"), ["2"]);
    assert.deepEqual(search("aisha"), ["3"]);
    assert.deepEqual(search("career"), ["3"]);
    assert.deepEqual(search("mentorship"), ["1"]);
    assert.deepEqual(search("  "), ["1", "2", "3"]);
    assert.deepEqual(search("no match"), []);
  });

  it("combines tab, category, and search filters", () => {
    const state = stateWith({
      filters: { tab: "trending", category: "Career", search: "" },
    });
    assert.deepEqual(selectVisibleDiscussions(state), []);
  });

  it("sorts by likes and replies descending, recent keeps stored order", () => {
    assert.deepEqual(
      ids(selectVisibleDiscussions(stateWith({ sort: "recent" }))),
      ["1", "2", "3"],
    );
    assert.deepEqual(
      ids(selectVisibleDiscussions(stateWith({ sort: "likes" }))),
      ["1", "2", "3"],
    );
    assert.deepEqual(
      ids(selectVisibleDiscussions(stateWith({ sort: "replies" }))),
      ["2", "1", "3"],
    );
  });

  it("does not mutate the stored discussions when sorting", () => {
    const state = stateWith({ sort: "replies" });
    selectVisibleDiscussions(state);
    assert.deepEqual(ids(state.discussions), ["1", "2", "3"]);
  });
});
