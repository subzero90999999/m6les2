import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";


function App() {
  const queryClient = useQueryClient();
  const { data, error, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: () =>
      fetch("https://jsonplaceholder.typicode.com/users").then((res) =>
        res.json(),
      ),
  }); 

  const mutation = useMutation({
    mutationFn: (newPost) =>{
      return fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        body: JSON.stringify(newPost),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      alert("Новый пост опубликован!");
      
    },
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    
    <div className="App">
      <button onClick={() => mutation.mutate
        ({ title: "Новый пост", body: "Содержимое нового поста" })}>
        Опубликовать новый пост
      </button>
      {data.map((item) => {
        return <h1>{item.name}</h1>;
      })}
    </div>
  );
}

export default App;