import axios, { AxiosPromise } from 'axios';
import { UserProps } from './User';

// generic constraints
interface HasId {
  id?: string;
}

export class ApiSync<T extends HasId> {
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
