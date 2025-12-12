import { useQuery } from "@tanstack/react-query";
import { fetchTodos } from "./api/todos";

function App() {
  const { data, isLoading, error } = useQuery({
    queryKey: 
    ["todos"],
    queryFn: fetchTodos,
  });

  if (isLoading) return <h2>Загрузка</h2>;
  if (error) return <h2>Ошибка{error.message}</h2>;

  return (
    <div>
      <h1>задачи</h1>
      <ul>
        {data.map((todo) => (
          <li key={todo.id}>
            {todo.title} {todo.completed ? "✅" : "❎"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
