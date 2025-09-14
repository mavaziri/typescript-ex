import type { User, UserProps } from '../models/User';
import { UserForm } from './UserForm';
import { UserShow } from './UserShow';
import { View } from './View';

type ViewRegionMapping = [
  region: Element | undefined,
  ViewClass: new (parent: Element, model: User) => View<User, UserProps>
];

export class UserEdit extends View<User, UserProps> {
  getRegionSelectors(): { [key: string]: string } {
    debugger;
    return {
      userShow: '.user-show',
      userForm: '.user-form',
    };
  }

  onRender(): void {
    debugger;
    const views: ViewRegionMapping[] = [
      [this.regions.userShow, UserShow],
      [this.regions.userForm, UserForm],
    ];

    views.forEach(([region, ViewClass]) => {
      if (region) {
        new ViewClass(region, this.model).render();
      }
    });
  }

  template(): string {
    debugger;
    return `
  <div>
  <div class='user-show'></div>
  <div class='user-form'></div>
  </div>
  `;
  }
}
