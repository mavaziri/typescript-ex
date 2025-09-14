import type { Events } from './Model';

type Callback = () => void;

export class Eventing implements Events {
  events: { [key: string]: Callback[] } = {};

  on = (eventName: string, callback: Callback): void => {
    // debugger;
    const handlers = this.events[eventName] || [];
    handlers.push(callback);
    this.events[eventName] = handlers;
  };

  trigger = (eventName: string): void => {
    // debugger;
    const handlers = this.events[eventName];
    if (!handlers || !handlers.length) {
      return;
    }

    handlers.forEach((callback) => {
      callback();
    });
  };
}
