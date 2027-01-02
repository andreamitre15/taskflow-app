export type Task = {
  id: string;
  title: string;
  description: string;
  category: string;
  createdAt: string; // texto ISO: Redux no guarda objetos Date
  completed: boolean;
};

export type TaskFilter = 'all' | 'pending' | 'completed';