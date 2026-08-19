import { create } from 'zustand';

interface CustomersStore {
  search: string;
  page: number;
  rowsPerPage: number;
  setSearch: (search: string) => void;
  setPage: (page: number) => void;
  setRowsPerPage: (rowsPerPage: number) => void;
}

export const useCustomersStore = create<CustomersStore>((set) => ({
  search: '',
  page: 0,
  rowsPerPage: 10,
  setSearch: (search) => set({ search, page: 0 }),
  setPage: (page) => set({ page }),
  setRowsPerPage: (rowsPerPage) => set({ rowsPerPage, page: 0 }),
}));
