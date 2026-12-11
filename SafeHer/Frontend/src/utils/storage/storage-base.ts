export type StorageItemValue = string | number | boolean | object | null;
export type AssertNoExtras<T, Expected> = T;

export abstract class StorageBase {
  protected warn(...args: unknown[]): void {
    console.warn(...args);
  }

  protected abstract retrieve(key: string): Promise<string | null>;
  protected abstract store(key: string, value: string): Promise<void>;
  protected abstract delete(key: string): Promise<void>;

  async getItem<T = string>(key: string, fallback: T = null as T): Promise<T> {
    try {
      const raw = await this.retrieve(key);
      if (raw === null || raw === undefined) return fallback;
      try {
        return JSON.parse(raw) as T;
      } catch {
        return raw as unknown as T;
      }
    } catch (e) {
      this.warn("getItem", key, e);
      return fallback;
    }
  }

  async setItem(key: string, value: unknown): Promise<void> {
    const raw = typeof value === "string" ? value : JSON.stringify(value);
    await this.store(key, raw);
  }

  async removeItem(key: string): Promise<void> {
    await this.delete(key);
  }
}
