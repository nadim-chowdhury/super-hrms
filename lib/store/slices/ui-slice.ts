import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface UiState {
  sidebarCollapsed: boolean;
  sidebarMobileOpen: boolean;
  activeModule: 'hrm' | 'crm';
  commandPaletteOpen: boolean;
  breadcrumbs: BreadcrumbItem[];
  notificationsPanelOpen: boolean;
}

const initialState: UiState = {
  sidebarCollapsed: false,
  sidebarMobileOpen: false,
  activeModule: 'hrm',
  commandPaletteOpen: false,
  breadcrumbs: [],
  notificationsPanelOpen: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar(state) {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    setSidebarCollapsed(state, action: PayloadAction<boolean>) {
      state.sidebarCollapsed = action.payload;
    },
    setSidebarMobileOpen(state, action: PayloadAction<boolean>) {
      state.sidebarMobileOpen = action.payload;
    },
    setActiveModule(state, action: PayloadAction<'hrm' | 'crm'>) {
      state.activeModule = action.payload;
    },
    setCommandPaletteOpen(state, action: PayloadAction<boolean>) {
      state.commandPaletteOpen = action.payload;
    },
    setBreadcrumbs(state, action: PayloadAction<BreadcrumbItem[]>) {
      state.breadcrumbs = action.payload;
    },
    setNotificationsPanelOpen(state, action: PayloadAction<boolean>) {
      state.notificationsPanelOpen = action.payload;
    },
  },
});

export const {
  toggleSidebar,
  setSidebarCollapsed,
  setSidebarMobileOpen,
  setActiveModule,
  setCommandPaletteOpen,
  setBreadcrumbs,
  setNotificationsPanelOpen,
} = uiSlice.actions;

export default uiSlice.reducer;
