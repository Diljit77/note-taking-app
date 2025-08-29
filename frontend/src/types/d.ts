export interface User {
  _id?: string;
  name: string;
  email: string;
}

export interface Note {
  _id?: string;
  title: string;
  body?: string;
  createdAt?: string;
}
