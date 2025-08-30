type Constructor<T> = new (...args: any[]) => T;

class DIContainer {
  private services = new Map<string, unknown>();

  register<T>(key: string, ctor: Constructor<T>, ...args: any[]) {
    this.services.set(key, new ctor(...args));
  }

  get<T>(key: string): T {
    const service = this.services.get(key);

    if (!service) {
      throw new Error(`Service ${key} not found`);
    }

    return service as T;
  }
}

export const container = new DIContainer();
