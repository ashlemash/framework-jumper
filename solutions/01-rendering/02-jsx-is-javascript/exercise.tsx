export type Task = { id: number; title: string; done: boolean }

export function TaskList({ tasks }: { tasks: Task[] }) {
  const remaining = tasks.filter((t) => !t.done).length

  return (
    <div>
      {tasks.length > 0 ? (
        <ul>
          {tasks.map((task) => (
            <li key={task.id} className={task.done ? 'done' : undefined}>
              {task.title}
            </li>
          ))}
        </ul>
      ) : (
        <p>Nothing to do. Suspicious.</p>
      )}

      {remaining > 0 && <p>{remaining} remaining</p>}
    </div>
  )
}

export default function Demo() {
  return (
    <TaskList
      tasks={[
        { id: 1, title: 'Learn JSX', done: true },
        { id: 2, title: 'Stop typing *ngFor', done: false },
      ]}
    />
  )
}
