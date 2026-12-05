// Exercise: Control flow is just JavaScript
//
// The Angular original, for reference:
//
//   @if (tasks().length) {
//     <ul>
//       @for (task of tasks(); track task.id) {
//         <li [class.done]="task.done">{{ task.title }}</li>
//       }
//     </ul>
//   } @else {
//     <p>Nothing to do. Suspicious.</p>
//   }
//   @if (remaining()) { <p>{{ remaining() }} remaining</p> }

export type Task = { id: number; title: string; done: boolean }

export function TaskList({ tasks }: { tasks: Task[] }) {
  const remaining = tasks.filter((t) => !t.done).length

  return (
    <div>
      {/* TODO: the list, or the empty state */}

      {remaining && <p>{remaining} remaining</p>}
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
