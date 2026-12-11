export type StorageItemValue = string | number | boolean | object | null;
export type AssertNoExtras<T, Expected> = T;

export abstract class StorageBase {
  abstract getItem(key: string): Promise<string | null>;
  abstract setItem(key: string, value: string): Promise<void>;
  abstract removeItem(key: string): Promise<void>;
  abstract clear(): Promise<void>;
  abstract getAllKeys(): Promise<readonly string[]>;
}
