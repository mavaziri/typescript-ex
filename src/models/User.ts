import { ApiSync } from './ApiSync';
import { Attributes } from './Attributes';
import { Collection } from './Collection';
import { Eventing } from './Eventing';
import { Model } from './Model';

export interface UserProps {
  id?: string;
  name?: string;
  age?: number;
}

const rootUrl = 'http://localhost:3000/users';

export class User extends Model<UserProps> {
  static buildUser(attrs: UserProps): User {
    return new User(
      new Attributes<UserProps>(attrs),
      new Eventing(),
      new ApiSync<UserProps>(rootUrl)
    );
  }

  static buildUserCollection(): Collection<User, UserProps> {
    return new Collection<User, UserProps>(rootUrl, (json: UserProps) =>
      User.buildUser(json)
    );
  }

  setRandomAge(): void {
    const age = Math.round(Math.random() * 100);
    this.set({ age: age });
  }

  customFunc(): void {
    console.log('User with custom logic');
    super.customFunc();
  }
}

// const user = User.buildUser({});
// user.getData('name');
// user.getData('age');

// Option #1
// Accept dependencies as second constructor argument
// export class User {
//   constructor(private data: UserProps, private events: Eventing) {}

//   get(propName: string): number | string {
//     return this.data[propName];
//   }

//   set(update: UserProps): void {
//     // Object.assign(this.data, update);
//     this.data = { ...this.data, ...update };
//   }

//   fetch(): void {
//     axios
//       .get(`http://localhost:3000/users/${this.get('id')}`)
//       .then((response: AxiosResponse): void => {
//         this.set(response.data);
//       });
//   }

//   save(): void {
//     const id = this.get('id');

//     if (id) {
//       //update
//       axios.put(`http://localhost:3000/users/${id}`, this.data);
//     } else {
//       //create
//       axios.post('http://localhost:3000/users', this.data);
//     }
//   }
// }

// Option #2
// Only accept dependencies into constructor
// Define a static class method ro preconfigure
// User and assign properties afterwards
// export class User {
//   private data: UserProps;

//   constructor(private events: Eventing) {}

//   get(propName: string): number | string {
//     return this.data[propName];
//   }

//   set(update: UserProps): void {
//     // Object.assign(this.data, update);
//     this.data = { ...this.data, ...update };
//   }

//   fetch(): void {
//     axios
//       .get(`http://localhost:3000/users/${this.get('id')}`)
//       .then((response: AxiosResponse): void => {
//         this.set(response.data);
//       });
//   }

//   save(): void {
//     const id = this.get('id');

//     if (id) {
//       //update
//       axios.put(`http://localhost:3000/users/${id}`, this.data);
//     } else {
//       //create
//       axios.post('http://localhost:3000/users', this.data);
//     }
//   }

//   static fromData(data: UserProps): User {
//     const user = new User(new Eventing());
//     user.set(data);

//     return user;
//   }
// }

// Option #3
// Only accept properties into constructor
// Hard code dependencies as class properties
// export class User {
//   public events: Eventing = new Eventing();
//   public sync: Sync<UserProps> = new Sync<UserProps>(rootUrl);
//   public attributes: Attributes<UserProps>;

//   constructor(attrs: UserProps) {
//     this.attributes = new Attributes<UserProps>(attrs);
//   }

//   // get on() {
//   //   return this.events.on;
//   // }

//   // get trigger() {
//   //   return this.events.trigger;
//   // }

//   // get get() {
//   //   return this.attributes.get;
//   // }

//   // set(update: UserProps): void {
//   //   this.attributes.set(update);

//   //   this.events.trigger('change');
//   // }

//   // fetch(): void {
//   //   const id = this.get('id');

//   //   if (typeof id !== 'string') {
//   //     throw new Error('Cannot fetch without an id');
//   //   }

//   //   this.sync.fetch(id).then((response: AxiosResponse): void => {
//   //     this.set(response.data);
//   //   });
//   // }

//   // save(): void {
//   //   this.sync
//   //     .save(this.attributes.getAll())
//   //     .then((response: AxiosResponse): void => {
//   //       this.trigger('save');
//   //     })
//   //     .catch(() => {
//   //       this.trigger('error');
//   //     });
//   // }
// }

// export class UserDI {
//   constructor(private data: UserProps, public events: Eventing) {}

//   get(propName: string): number | string {
//     return this.data[propName];
//   }

//   set(update: UserProps): void {
//     this.data = { ...this.data, ...update };
//   }

//   fetch(): void {
//     axios
//       .get(`http://localhost:3000/users/${this.get('id')}`)
//       .then((response: AxiosResponse): void => {
//         this.set(response.data);
//       });
//   }

//   save(): void {
//     const id = this.get('id');

//     if (id) {
//       axios.put(`http://localhost:3000/users/${id}`, this.data);
//     } else {
//       axios.post('http://localhost:3000/users', this.data);
//     }
//   }
// }

// Option #4: Shared Eventing across all users
// export class User {
//   private static sharedEvents: Eventing = new Eventing();

//   constructor(private data: UserProps) {}

//   get events(): Eventing {
//     return User.sharedEvents;
//   }

//   getByPropName(propName: string): number | string {
//     return this.data[propName];
//   }

//   set(update: UserProps): void {
//     this.data = { ...this.data, ...update };
//   }

//   fetch(): void {
//     axios
//       .get(`http://localhost:3000/users/${this.get('id')}`)
//       .then((response: AxiosResponse): void => {
//         this.set(response.data);
//       });
//   }

//   save(): void {
//     const id = this.getByPropName('id');

//     if (id) {
//       axios.put(`http://localhost:3000/users/${id}`, this.data);
//     } else {
//       axios.post('http://localhost:3000/users', this.data);
//     }
//   }
// }
