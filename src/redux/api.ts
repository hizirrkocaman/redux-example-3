import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const API_URL = "https://jsonplaceholder.typicode.com";

export type Users = {
  id: number;
  name: string;
};

export type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

export type User = {
  name: string;
};

export const usersApi = createApi({
  reducerPath: "usersApi",
  baseQuery: fetchBaseQuery({ baseUrl: API_URL }),
  endpoints: (builder) => ({
    getUsers: builder.query<Users[], void>({
      query: () => "/users",
    }),
    getUser: builder.query<User, number>({
      query: (id) => `/users/${id}`,
    }),
    getTodos: builder.query<Todo[], void>({
      query: () => "/todos?_limit=20",
    }),
  }),
});

export const { useGetUsersQuery, useGetTodosQuery, useGetUserQuery } = usersApi;
