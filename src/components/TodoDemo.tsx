import { useLayoutEffect, useRef, useState } from 'react';

const DARK = '#130f40';

const TASKS_DEMO = [
  { id: 1, text: 'Review Q3 performance report', done: true, tag: 'WORK' },
  {
    id: 2,
    text: 'Buy groceries — oat milk, sourdough, eggs',
    done: false,
    tag: 'LIFE',
  },
  {
    id: 3,
    text: 'Finish chapter 4 of The Power Broker',
    done: false,
    tag: 'READ',
  },
  {
    id: 4,
    text: 'Reply to Lars about the Berlin trip',
    done: false,
    tag: 'COMMS',
  },
  { id: 5, text: 'Schedule dentist appointment', done: true, tag: 'LIFE' },
];

export default function TodoDemo(): import('react').JSX.Element {
  const [tasks, setTasks] = useState(TASKS_DEMO);
  const [input, setInput] = useState<string>('');
  const shouldFocusAfterCompletionRef = useRef(false);
  const taskListRef = useRef<HTMLDivElement>(null);
  const addTaskInputRef = useRef<HTMLInputElement>(null);

  function toggle(id: number) {
    const task = tasks.find((item) => item.id === id);
    if (task && !task.done) {
      shouldFocusAfterCompletionRef.current = true;
    }
    setTasks((items) =>
      items.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
    );
  }

  useLayoutEffect(() => {
    if (!shouldFocusAfterCompletionRef.current) return;
    shouldFocusAfterCompletionRef.current = false;
    const nextTask = taskListRef.current?.querySelector<HTMLButtonElement>('button');
    (nextTask ?? addTaskInputRef.current)?.focus();
  }, [tasks]);

  function add() {
    if (!input.trim()) return;
    setTasks((t) => [...t, { id: Date.now(), text: input.trim(), done: false, tag: 'NEW' }]);
    setInput('');
  }

  return (
    <>
      <div className="border-2 rounded-xl overflow-hidden bg-white" style={{ borderColor: DARK }}>
        <div
          className="flex items-center justify-between border-b-2 px-5 py-3"
          style={{ borderColor: DARK }}
        >
          <span
            className="font-roboto text-xs font-700 tracking-widest uppercase"
            style={{ color: DARK }}
          >
            Today — Aug 2
          </span>
          <span
            className="font-roboto text-xs text-neutral-600"
            aria-live="polite"
            aria-atomic="true"
          >
            {tasks.filter((t) => !t.done).length} remaining
          </span>
        </div>
        <div
          ref={taskListRef}
          className="divide-y-2"
          style={{ '--tw-divide-opacity': '1' } as React.CSSProperties}
        >
          {tasks.map((task) => (
            <button
              key={task.id}
              type="button"
              className="w-full text-left flex items-start gap-4 px-5 py-4 cursor-pointer group hover:!bg-[#3B5BFF] hover:!text-white transition-colors duration-100"
              aria-pressed={task.done}
              aria-label={`${task.done ? 'Mark incomplete' : 'Mark complete'}: ${task.text}`}
              onClick={() => toggle(task.id)}
            >
              <div
                className="mt-0.5 w-4 h-4 shrink-0 border-2 flex items-center justify-center transition-colors"
                style={{
                  borderColor: DARK,
                  backgroundColor: task.done ? DARK : 'white',
                }}
              >
                {task.done && (
                  <svg
                    viewBox="0 0 10 10"
                    className="w-2.5 h-2.5"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                  >
                    <polyline points="1.5,5 4,7.5 8.5,2" />
                  </svg>
                )}
              </div>
              <span
                className={`flex-1 text-sm font-500 leading-snug transition-colors ${
                  task.done ? 'line-through text-neutral-600' : 'text-ink'
                }`}
              >
                {task.text}
              </span>
              <span
                className="font-roboto text-[10px] font-700 tracking-widest border px-1.5 py-0.5 shrink-0 group-hover:!text-white"
                style={{ borderColor: DARK, color: DARK }}
              >
                {task.tag}
              </span>
            </button>
          ))}
        </div>
        <div className="border-t-2 flex" style={{ borderColor: DARK }}>
          <label className="sr-only" htmlFor="todo-add-input">
            New task
          </label>
          <input
            ref={addTaskInputRef}
            id="todo-add-input"
            name="todo-add-input"
            className="flex-1 px-5 py-3 text-ink text-sm font-500 outline-none placeholder-neutral-600 bg-white"
            placeholder="Add a task and press Enter…"
            value={input}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && add()}
          />
          <button
            onClick={add}
            className="border-l-2 px-5 py-3 font-roboto text-xs font-700 tracking-widest uppercase hover:bg-[#3B5BFF] hover:!text-white transition-colors rounded-none"
            style={{ borderColor: DARK, color: DARK }}
          >
            Add
          </button>
        </div>
      </div>
    </>
  );
}
