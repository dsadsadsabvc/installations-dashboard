export const translations = {
  pl: {
    // Navigation
    dashboard: "Panel główny",
    installations: "Instalacje",

    // Dashboard
    totalInstallations: "Łączna liczba instalacji",
    activeDevices: "Aktywne urządzenia",
    criticalErrors: "Błędy krytyczne",
    systemHealth: "Stan systemu",
    fromLastMonth: "z ostatniego miesiąca",
    recentAlerts: "Ostatnie alerty",
    latestSystemNotifications: "Najnowsze powiadomienia systemowe",
    quickActions: "Szybkie akcje",
    commonManagementTasks: "Typowe zadania zarządzania",
    addInstallation: "Dodaj instalację",
    generateReport: "Generuj raport",
    manageUsers: "Zarządzaj użytkownikami",
    systemHealthCheck: "Sprawdź stan systemu",
    view: "Zobacz",

    // Installation details tabs (only for individual installations)
    overview: "Przegląd",
    mapView: "Widok mapy",
    devices: "Urządzenia",
    errors: "Błędy",
    reports: "Raporty",
    users: "Użytkownicy",
    weather: "Pogoda",
    notifications: "Powiadomienia",
    settings: "Ustawienia",

    // Alert types
    critical: "Krytyczny",
    warning: "Ostrzeżenie",
    info: "Informacja",

    // Time
    minutesAgo: "minut temu",
    hoursAgo: "godzin temu",

    // Theme
    lightMode: "Tryb jasny",
    darkMode: "Tryb ciemny",

    // Notifications
    newNotification: "Nowe powiadomienie",
    markAsRead: "Oznacz jako przeczytane",
    clearAll: "Wyczyść wszystkie",
  },
  en: {
    // Navigation
    dashboard: "Dashboard",
    installations: "Installations",

    // Dashboard
    totalInstallations: "Total Installations",
    activeDevices: "Active Devices",
    criticalErrors: "Critical Errors",
    systemHealth: "System Health",
    fromLastMonth: "from last month",
    recentAlerts: "Recent Alerts",
    latestSystemNotifications: "Latest system notifications and alerts",
    quickActions: "Quick Actions",
    commonManagementTasks: "Common management tasks",
    addInstallation: "Add Installation",
    generateReport: "Generate Report",
    manageUsers: "Manage Users",
    systemHealthCheck: "System Health",
    view: "View",

    // Installation details tabs
    overview: "Overview",
    mapView: "Map View",
    devices: "Devices",
    errors: "Errors",
    reports: "Reports",
    users: "Users",
    weather: "Weather",
    notifications: "Notifications",
    settings: "Settings",

    // Alert types
    critical: "Critical",
    warning: "Warning",
    info: "Info",

    // Time
    minutesAgo: "minutes ago",
    hoursAgo: "hours ago",

    // Theme
    lightMode: "Light Mode",
    darkMode: "Dark Mode",

    // Notifications
    newNotification: "New notification",
    markAsRead: "Mark as read",
    clearAll: "Clear all",
  },
}

export type Language = keyof typeof translations
export type TranslationKey = keyof typeof translations.pl
