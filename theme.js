// Restore the last theme before the app stylesheet and profile are loaded.
try {
  if (localStorage.getItem('slovencina-theme') === 'dark') {
    document.documentElement.dataset.theme = 'dark'
    document.querySelector('meta[name="theme-color"]').content = '#121316'
  }
} catch {
  // The profile remains the source of truth when browser storage is blocked.
}
