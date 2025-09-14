import axios from 'axios';
import type { AxiosPromise } from 'axios';

import type { Sync } from './Model';

// generic constraints
interface EntityWithId {
  id?: string;
}

export class ApiSync<T extends EntityWithId> implements Sync<T> {
  constructor(public rootUrl: string) {}

  fetch(id: string): AxiosPromise {
    return axios.get(`${this.rootUrl}/${id}`);
  }

  save(data: T): AxiosPromise {
    const { id } = data;

    if (id) {
      //update
      return axios.put(`${this.rootUrl}/${id}`, data);
    } else {
      //create
      return axios.post(this.rootUrl, data);
    }
  }
}
