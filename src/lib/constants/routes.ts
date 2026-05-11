export const ROUTES = {
    HOME: '/',
    TASKS: '/tasks',
    DASHBOARD: '/dashboard',
    SETTINGS: '/settings',
    NEW_TASK: '/task/new',
    EDIT_TASK: (id: string) => `/task/${id}`,
    LOGIN: '/login',
} as const;