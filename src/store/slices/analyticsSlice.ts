import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {ReportData} from '../../types';

interface AnalyticsState {
  reportData: ReportData | null;
  isLoading: boolean;
  error: string | null;
  dateRange: {
    start: string;
    end: string;
  };
}

const initialState: AnalyticsState = {
  reportData: null,
  isLoading: false,
  error: null,
  dateRange: {
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 30 days ago
    end: new Date().toISOString().split('T')[0], // today
  },
};

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setReportData: (state, action: PayloadAction<ReportData>) => {
      state.reportData = action.payload;
    },
    setDateRange: (state, action: PayloadAction<{start: string; end: string}>) => {
      state.dateRange = action.payload;
    },
    updateDailyActiveUsers: (state, action: PayloadAction<number>) => {
      if (state.reportData) {
        state.reportData.dailyActiveUsers = action.payload;
      }
    },
    updatePointsIssued: (state, action: PayloadAction<number>) => {
      if (state.reportData) {
        state.reportData.pointsIssued = action.payload;
      }
    },
    updatePointsRedeemed: (state, action: PayloadAction<number>) => {
      if (state.reportData) {
        state.reportData.pointsRedeemed = action.payload;
      }
    },
    updateTopCustomers: (state, action: PayloadAction<ReportData['topCustomers']>) => {
      if (state.reportData) {
        state.reportData.topCustomers = action.payload;
      }
    },
    updateBranchPerformance: (state, action: PayloadAction<ReportData['branchPerformance']>) => {
      if (state.reportData) {
        state.reportData.branchPerformance = action.payload;
      }
    },
    clearAnalyticsData: (state) => {
      state.reportData = null;
      state.error = null;
    },
  },
});

export const {
  setLoading,
  setError,
  setReportData,
  setDateRange,
  updateDailyActiveUsers,
  updatePointsIssued,
  updatePointsRedeemed,
  updateTopCustomers,
  updateBranchPerformance,
  clearAnalyticsData,
} = analyticsSlice.actions;

export default analyticsSlice.reducer;
