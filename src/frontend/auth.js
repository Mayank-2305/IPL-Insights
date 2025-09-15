function signup() {
    const user = document.getElementById('signupUser').value;
    const pass = document.getElementById('signupPass').value;
    localStorage.setItem(user, pass);
    alert('Signup successful! Please login.');
    window.location.href = 'login.html';
}
function login() {
    const user = document.getElementById('loginUser').value;
    const pass = document.getElementById('loginPass').value;
    if (localStorage.getItem(user) === pass) {
        sessionStorage.setItem('loggedIn', 'true');
        window.location.href = 'dashboard.html';
    } else {
        alert('Invalid credentials');
    }
}
function checkAuth() {
    if (sessionStorage.getItem('loggedIn') !== 'true') {
        alert('Please login first');
        window.location.href = 'login.html';
    }
}
function logout() {
    sessionStorage.removeItem('loggedIn');
    alert('Logged out');
    window.location.href = 'index.html';
}