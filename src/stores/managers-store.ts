import { create } from 'zustand';

interface ManagersStore {
  search: string;
  page: number;
  rowsPerPage: number;
  setSearch: (search: string) => void;
  setPage: (page: number) => void;
  setRowsPerPage: (rowsPerPage: number) => void;
}

export const useManagersStore = create<ManagersStore>((set) => ({
  search: '',
  page: 0,
  rowsPerPage: 10,
  setSearch: (search) => set({ search, page: 0 }),
  setPage: (page) => set({ page }),
  setRowsPerPage: (rowsPerPage) => set({ rowsPerPage, page: 0 }),
}));
