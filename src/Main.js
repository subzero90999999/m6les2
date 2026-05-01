import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

// Называем компонент MainContent
function MainContent() {
  const queryClient = useQueryClient();
  const { data, error, isLoading } = useQuery({
    queryKey: ["albums"], // Ключ лучше сделать уникальным
    queryFn: () =>
      fetch("https://jsonplaceholder.typicode.com/albums").then((res) =>
        res.json()
      ),
  });

  const mutation = useMutation({
    mutationFn: (newAlbum) => {
      return fetch("https://jsonplaceholder.typicode.com/albums", {
        method: "POST",
        body: JSON.stringify(newAlbum),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["albums"] });
      alert("Альбом добавлен!");
    },
  });

  if (isLoading) return <div>Загрузка альбомов...</div>;
  if (error) return <div>Ошибка: {error.message}</div>;

  return (
    <div className="main-section" style={{ borderTop: "2px solid black", marginTop: "20px" }}>
      <h2>Секция Альбомов (Main)</h2>
      <button onClick={() => mutation.mutate({ title: "Новый альбом" })}>
        Добавить альбом
      </button>
      {data.slice(0, 5).map((item) => (
        <h3 key={item.id}>{item.title}</h3> 
      ))}
    </div>
  );
}

export default MainContent;