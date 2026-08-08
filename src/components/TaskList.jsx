

function TaskList({ data, deleteTask }) {
  return (
    <ul>
      {data.map(({ id, text }) => {
        return (
          <li key={id}>
            <h2>{text}</h2>
            <button onClick={() => deleteTask(id)}>
            Видалити
          </button>
          </li>
        );
      })}
    </ul>
  );
}

export default TaskList;
