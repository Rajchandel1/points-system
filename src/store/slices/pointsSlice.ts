import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {Transaction, PointsState} from '../../types';

const initialState: PointsState = {
  balance: 0,
  transactions: [],
  isLoading: false,
  error: null,
};

const pointsSlice = createSlice({
  name: 'points',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setBalance: (state, action: PayloadAction<number>) => {
      state.balance = action.payload;
    },
    setTransactions: (state, action: PayloadAction<Transaction[]>) => {
      state.transactions = action.payload;
    },
    addTransaction: (state, action: PayloadAction<Transaction>) => {
      state.transactions.unshift(action.payload);
    },
    updateBalance: (state, action: PayloadAction<{amount: number; type: 'add' | 'subtract'}>) => {
      const {amount, type} = action.payload;
      if (type === 'add') {
        state.balance += amount;
      } else {
        state.balance = Math.max(0, state.balance - amount);
      }
    },
    clearPointsData: (state) => {
      state.balance = 0;
      state.transactions = [];
      state.error = null;
    },
  },
});

export const {
  setLoading,
  setError,
  setBalance,
  setTransactions,
  addTransaction,
  updateBalance,
  clearPointsData,
} = pointsSlice.actions;

export default pointsSlice.reducer;
