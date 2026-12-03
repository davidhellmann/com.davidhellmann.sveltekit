type TypedEntry = { __typename?: string };
type EntryType<TEntry> =
  NonNullable<TEntry> extends infer E ? (E extends { __typename?: infer K extends string } ? K : never) : never;

export const getEntryOfType = <TEntry, const TType extends EntryType<TEntry>>(
  entries: readonly TEntry[] | undefined,
  typename: TType
): Extract<NonNullable<TEntry>, { __typename?: TType }> | undefined =>
  entries?.find(
    (entry): entry is Extract<NonNullable<TEntry>, { __typename?: TType }> =>
      typeof entry === "object" &&
      entry !== null &&
      "__typename" in entry &&
      (entry as TypedEntry).__typename === typename
  );

export const getEntriesOfType = <TEntry, const TType extends EntryType<TEntry>>(
  entries: readonly TEntry[] | undefined,
  typename: TType
): Extract<NonNullable<TEntry>, { __typename?: TType }>[] =>
  (entries ?? []).filter(
    (entry): entry is Extract<NonNullable<TEntry>, { __typename?: TType }> =>
      typeof entry === "object" &&
      entry !== null &&
      "__typename" in entry &&
      (entry as TypedEntry).__typename === typename
  );
