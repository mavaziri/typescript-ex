import type { Collection } from '../models/Collection';

export abstract class CollectionView<T, K> {
  constructor(public parent: Element, public collection: Collection<T, K>) {}

  abstract renderItem(model: T, parentElement: Element): void;

  render(): void {
    this.parent.innerHTML = '';

    const templateElement = document.createElement('template');

    for (const model of this.collection.models) {
      const viewParentElement = document.createElement('div');
      this.renderItem(model, viewParentElement);
      templateElement.content.append(viewParentElement);
    }

    this.parent.append(templateElement.content);
  }
}
