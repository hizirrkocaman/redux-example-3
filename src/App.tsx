import {
  useGetTodosQuery,
  useGetUserQuery,
  useGetUsersQuery,
} from "./redux/api";
import { decrement, increment, selectCount } from "./redux/counterSlice";
import { useAppDispatch, useAppSelector } from "./redux/store";

const App = () => {
  const { data } = useGetUsersQuery();
  const { data: todos } = useGetTodosQuery();
  const { data: user } = useGetUserQuery(10);

  const value = useAppSelector(selectCount);
  const dispatch = useAppDispatch();

  const handleIncrement = () => {
    dispatch(increment());
  };

  const handleDecrement = () => {
    dispatch(decrement());
  };

  return (
    <div className="p-4 flex flex-col gap-4">
      <div className="flex flex-col gap-2 border-b pb-4 border-gray-300">
        <h1 className="text-2xl">Redux 101</h1>
        <span className="text-2xl">{value}</span>
        <div className="flex gap-2">
          <button
            onClick={handleDecrement}
            className="bg-red-500 text-white rounded px-4 py-2 cursor-pointer"
          >
            Decrement
          </button>
          <button
            onClick={handleIncrement}
            className="bg-blue-500 text-white rounded px-4 py-2 cursor-pointer"
          >
            Increment
          </button>
        </div>
      </div>
      <ul className="flex flex-col gap-2 border-b pb-4 border-gray-300">
        <h1 className="text-2xl">Users</h1>
        {data?.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
      <ul className="flex flex-col gap-2 border-b pb-4 border-gray-300">
        <h1 className="text-2xl">Signle User with parameter (10)</h1>
        <li>{user?.name}</li>
      </ul>
      <ul className="flex flex-col gap-2 pb-4">
        <h1 className="text-2xl">Todos with limited (20)</h1>
        {todos?.map((todo) => (
          <li key={todo.id} className="flex gap-4 items-center">
            {todo.completed ? (
              <span className="">✅</span>
            ) : (
              <span className="">❌</span>
            )}
            {todo.title}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
