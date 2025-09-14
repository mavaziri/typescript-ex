// import { User } from './models/User';
// import { UserEdit } from './views/UserEdit';
// import { UserForm } from './views/UserForm';

import { Collection } from './models/Collection';
import { User, type UserProps } from './models/User';
import { UserList } from './views/UserList';

// const user = User.buildUser({ name: 'Jane', age: 24 });

// const root = document.getElementById('root');

// if (root) {
//   const userForm = new UserForm(root, user);

//   userForm.render();
// } else {
//   throw new Error('Root element not found!');
// }

// const user = User.buildUser({ name: 'Jack', age: 36 });

// const root = document.getElementById('root');
// if (root) {
//   debugger;
//   const userEdit = new UserEdit(root, user);

//   userEdit.render();

//   // userEdit.model.trigger('change');
// } else {
//   throw new Error('Root element not found!');
// }

// const user = User.buildUser({ name: 'Jack', age: 25 });
// user.customFunc();

const rootUrl = 'http://localhost:3000/users';

const users = new Collection(rootUrl, (json: UserProps) =>
  User.buildUser(json)
);

users.on('change', () => {
  const root = document.getElementById('root');

  if (root) {
    new UserList(root, users).render();
  }
});

users.fetch();
