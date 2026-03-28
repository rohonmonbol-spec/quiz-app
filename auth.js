const jwtToken = localStorage.getItem('jwtToken');
const pathname = window.location.pathname;
const onAuthPage = pathname.endsWith('login.html') || pathname.endsWith('signup.html');
const onOfflinePage = pathname.endsWith('offline.html');

if (!onOfflinePage) {
  if (jwtToken && onAuthPage) {
    // If authenticated and on auth page, go to main dashboard
    window.location.replace('index.html');
  } else if (!jwtToken && !onAuthPage) {
    // If NOT authenticated and NOT on auth page, force to login
    window.location.replace('login.html');
  }
}

