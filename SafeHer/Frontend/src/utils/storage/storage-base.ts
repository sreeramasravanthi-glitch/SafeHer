export type StorageItemValue = string | number | boolean | object | null;
export type AssertNoExtras<T, Expected> = T;

export class StorageBase {
  protected warn(...args: unknown[]): void {
    console.warn(...args);
  }

  protected async retrieve(key: string): Promise<string | null> {
    if (typeof window !== "undefined" && window.localStorage) {
      return window.localStorage.getItem(key);
    }
    return null;
  }

  protected async store(key: string, value: string): Promise<void> {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(key, value);
    }
  }

  protected async delete(key: string): Promise<void> {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.removeItem(key);
    }
  }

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
