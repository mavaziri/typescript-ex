import { User } from '../models/User';
import type { UserProps } from '../models/User';
import { View } from './View';

export class UserShow extends View<User, UserProps> {
  constructor(parent?: Element, model?: User) {
    debugger;
    // For testing, use dummy arguments if not provided
    const testParent = parent || document.createElement('div');
    const testModel = model || User.buildUser({ name: 'Test User', age: 25 });
    super(testParent, testModel);
  }

  template(): string {
    // debugger;
    return `
    <div>
    <h1>User Detail</h1>
    <div>User Name: ${this.model.getData('name')}</div>
    <div>User Age: ${this.model.getData('age')}</div>
    </div>
    `;
  }
}
