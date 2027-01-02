import { createSelector, createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit';
import type { Task, TaskFilter } from '../types/task';

type NewTask = Pick<Task, 'title' | 'description' | 'category'>;

type TasksState = {
  items: Task[];
  filter: TaskFilter;
};

const initialState: TasksState = {
  items: [
    {
      id: '1',
      title: 'Preparar la entrega',
      description: 'Migrar TaskFlow a Redux Toolkit',
      category: 'Estudio',
      createdAt: '2027-01-01T12:00:00.000Z',
      completed: false,
    },
    {
      id: '2',
      title: 'Revisar el README',
      description: 'Documentar las librerías nuevas',
      category: 'Trabajo',
      createdAt: '2027-01-01T12:00:00.000Z',
      completed: true,
    },
  ],
  filter: 'all',
};

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: {
      reducer: (state, action: PayloadAction<Task>) => {
        state.items.unshift(action.payload);
      },
      // genera el id único y la fecha antes de llegar al reducer
      prepare: (data: NewTask) => ({
        payload: {
          ...data,
          id: nanoid(),
          createdAt: new Date().toISOString(),
          completed: false,
        },
      }),
    },
    updateTask: (state, action: PayloadAction<NewTask & { id: string }>) => {
      const task = state.items.find(t => t.id === action.payload.id);
      if (task) Object.assign(task, action.payload);
    },
    toggleTaskStatus: (state, action: PayloadAction<string>) => {
      const task = state.items.find(t => t.id === action.payload);
      if (task) task.completed = !task.completed;
    },
    deleteTask: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(t => t.id !== action.payload);
    },
    setFilter: (state, action: PayloadAction<TaskFilter>) => {
      state.filter = action.payload;
    },
  },
});

export const { addTask, updateTask, toggleTaskStatus, deleteTask, setFilter } =
  taskSlice.actions;
export default taskSlice.reducer;

// Selectores: la lógica de datos vive acá y no en las pantallas
type State = { tasks: TasksState };

export const selectTasks = (state: State) => state.tasks.items;
export const selectFilter = (state: State) => state.tasks.filter;
export const selectTaskById = (id?: string) => (state: State) =>
  state.tasks.items.find(t => t.id === id);
export const selectPendingCount = (state: State) =>
  state.tasks.items.filter(t => !t.completed).length;
export const selectFilteredTasks = createSelector(
  [selectTasks, selectFilter],
  (items, filter) => {
    if (filter === 'all') return items;
    return items.filter(t => t.completed === (filter === 'completed'));
  },
);