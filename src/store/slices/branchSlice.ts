import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {Branch, RedemptionRequest, BranchState} from '../../types';

const initialState: BranchState = {
  currentBranch: null,
  branches: [],
  isLoading: false,
  error: null,
};

const branchSlice = createSlice({
  name: 'branch',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setCurrentBranch: (state, action: PayloadAction<Branch>) => {
      state.currentBranch = action.payload;
    },
    setBranches: (state, action: PayloadAction<Branch[]>) => {
      state.branches = action.payload;
    },
    addBranch: (state, action: PayloadAction<Branch>) => {
      state.branches.push(action.payload);
    },
    updateBranch: (state, action: PayloadAction<Branch>) => {
      const index = state.branches.findIndex(branch => branch.id === action.payload.id);
      if (index !== -1) {
        state.branches[index] = action.payload;
      }
      if (state.currentBranch?.id === action.payload.id) {
        state.currentBranch = action.payload;
      }
    },
    removeBranch: (state, action: PayloadAction<string>) => {
      state.branches = state.branches.filter(branch => branch.id !== action.payload);
      if (state.currentBranch?.id === action.payload) {
        state.currentBranch = null;
      }
    },
    addRedemptionRequest: (state, action: PayloadAction<RedemptionRequest>) => {
      if (state.currentBranch) {
        state.currentBranch.totalRedemptions += 1;
      }
    },
    updateRedemptionRequest: (state, action: PayloadAction<RedemptionRequest>) => {
      // Handle redemption request updates if needed
    },
    clearBranchData: (state) => {
      state.currentBranch = null;
      state.branches = [];
      state.error = null;
    },
  },
});

export const {
  setLoading,
  setError,
  setCurrentBranch,
  setBranches,
  addBranch,
  updateBranch,
  removeBranch,
  addRedemptionRequest,
  updateRedemptionRequest,
  clearBranchData,
} = branchSlice.actions;

export default branchSlice.reducer;
