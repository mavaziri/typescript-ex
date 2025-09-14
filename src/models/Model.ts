import type { AxiosPromise, AxiosResponse } from 'axios';

interface ModelAttributes<T> {
  getData<K extends keyof T>(key: K): T[K];
  set(value: T): void;
  getAll(): T;
}

export interface Sync<T> {
  fetch(id: string): AxiosPromise;
  save(data: T): AxiosPromise;
}

export interface Events {
  on(eventName: string, callback: () => void): void;
  trigger(eventName: string): void;
}

export interface EntityWithId {
  id?: string;
}

export class Model<T extends EntityWithId> {
  constructor(
    private attributes: ModelAttributes<T>,
    private events: Events,
    private sync: Sync<T>
  ) {}

  // on = this.events.on;
  // trigger = this.events.trigger;
  // get = this.attributes.getData;

  get on() {
    // debugger;
    return this.events.on;
  }

  get trigger() {
    // debugger;
    return this.events.trigger;
  }

  get getData() {
    return this.attributes.getData;
  }

  set(update: T): void {
    this.attributes.set(update);

    this.events.trigger('change');
  }

  fetch(): void {
    const id = this.getData('id');

    if (typeof id !== 'string') {
      throw new Error('Cannot fetch without an id');
    }

    this.sync.fetch(id).then((response: AxiosResponse): void => {
      this.set(response.data);
    });
  }

  save(): void {
    this.sync
      .save(this.attributes.getAll())
      .then((response: AxiosResponse): void => {
        this.trigger('save');
      })
      .catch(() => {
        this.trigger('error');
      });
  }

  customFunc(): void {
    console.log('Generic custom function in Model');
  }
}
