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
      <div className="border-2 rounded-xl overflow-hidden bg-[#FFF6F3] border-[#2B4C7E]">
        <div className="flex items-center justify-between border-b-2 px-5 py-3 border-[#2B4C7E]">
          <span
            className="font-sans text-xs font-700 tracking-widest uppercase"
            style={{ color: DARK }}
          >
            Today — Aug 2
          </span>
          <span
            className="font-sans text-xs text-neutral-600"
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
              className="w-full text-left font-sans flex items-start gap-4 px-5 py-4 cursor-pointer group hover:!bg-[#364FC7] hover:!text-[##FFF6F3] transition-colors duration-100"
              aria-pressed={task.done}
              aria-label={`${task.done ? 'Mark incomplete' : 'Mark complete'}: ${task.text}`}
              onClick={() => toggle(task.id)}
            >
              <div
                className={`mt-0.5 w-4 h-4 shrink-0 border-2 flex items-center justify-center transition-colors ${
                  task.done ? 'border-neutral-400 bg-neutral-400' : 'border-[#130f40] bg-[#FFF6F3]'
                }`}
              >
                {task.done && (
                  <svg
                    viewBox="0 0 10 10"
                    className="w-2.5 h-2.5"
                    fill="none"
                    stroke="#FFF6F3"
                    strokeWidth="2"
                  >
                    <polyline points="1.5,5 4,7.5 8.5,2" />
                  </svg>
                )}
              </div>

              <span
                className={`flex-1 text-sm font-500 leading-snug transition-colors group-hover:!text-[#FFF6F3] ${
                  task.done ? 'line-through text-neutral-400' : 'text-ink'
                }`}
              >
                {task.text}
              </span>

              <span
                className={`font-sans text-[10px] font-700 tracking-widest border px-1.5 py-0.5 shrink-0 transition-colors group-hover:!text-[#FFF6F3] group-hover:!border-[#FFF6F3] ${
                  task.done
                    ? 'text-neutral-400 border-neutral-400'
                    : 'text-[#130f40] border-[#130f40]'
                }`}
              >
                {task.tag}
              </span>
            </button>
          ))}

          <div className="border-t-2 flex border-[#2B4C7E]">
            <label className="sr-only" htmlFor="todo-add-input">
              New task
            </label>
            <input
              ref={addTaskInputRef}
              id="todo-add-input"
              name="todo-add-input"
              className="flex-1 px-5 py-3 text-ink text-sm font-sans placeholder:font-sans font-500 !outline-none focus:!outline-none focus-visible:!outline-none focus:!ring-0 focus-visible:!ring-0 focus:!shadow-none placeholder-neutral-600 bg-[#FFF6F3]"
              placeholder="Add a task and press Enter…"
              value={input}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && add()}
            />
            <button
              onClick={add}
              className="border-l-2 px-5 py-3 font-outfit text-xs font-700 tracking-widest uppercase hover:bg-[#364FC7] border-[#2B4C7E] hover:!text-[#FFF6F3] !outline-none focus:!outline-none focus-visible:!outline-none focus:!ring-0 focus-visible:!ring-0 focus:!shadow-none transition-colors rounded-none"
              style={{ color: DARK }}
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
