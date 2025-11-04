export type NoteStatus = 'TODO' | 'DONE';
export type NotePriority = 'BAIXA' | 'NORMAL' | 'CRÍTICA';

export interface Note {
  id: number;
  title: string;
  description: string;
  status: NoteStatus;
  date: string;   
  tags: string;
  priority: NotePriority;
}
