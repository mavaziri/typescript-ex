import type { EntityWithId, Model } from '../models/Model';

export abstract class View<T extends Model<K>, K extends EntityWithId> {
  regions: { [key: string]: Element } = {};

  constructor(public parent: Element, public model: T) {
    debugger;
    this.bindModel();
  }

  abstract template(): string;

  getRegionSelectors(): { [key: string]: string } {
    return {};
  }

  eventMappings(): { [key: string]: () => void } {
    return {};
  }

  bindModel(): void {
    this.model.on('change', () => {
      console.log('change event triggered!');
      this.render();
    });
  }

  bindEvents(fragment: DocumentFragment): void {
    const eventsMap = this.eventMappings();
    debugger;

    for (const eventKey in eventsMap) {
      const [eventName, selector] = eventKey.split(':');

      if (typeof selector === 'string') {
        fragment.querySelectorAll(selector).forEach((element) => {
          if (
            typeof eventName === 'string' &&
            typeof eventsMap[eventKey] === 'function'
          ) {
            element.addEventListener(
              eventName,
              eventsMap[eventKey] as EventListener
            );
          }
        });
      }
    }
  }

  mapRegions(fragment: DocumentFragment): void {
    const regionsMap = this.getRegionSelectors();
    // debugger;
    for (const key in regionsMap) {
      const selector = regionsMap[key];
      if (selector) {
        const element = fragment.querySelector(selector);
        if (element) {
          this.regions[key] = element;
        }
      }
    }
  }

  onRender(): void {
    // debugger;
  }

  render(): void {
    debugger;
    if (this.parent.innerHTML) {
      this.parent.innerHTML = '';
    }

    const templateElement = document.createElement('template');
    templateElement.innerHTML = this.template();

    this.bindEvents(templateElement.content);

    this.mapRegions(templateElement.content);

    this.onRender();

    this.parent.append(templateElement.content);
  }
}
