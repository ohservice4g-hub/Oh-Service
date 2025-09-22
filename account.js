function saveUserData() {
    const userName = document.getElementById('userName').value;
    const userEmail = document.getElementById('userEmail').value;
    
    if (userName && userEmail) {
        localStorage.setItem('userName', userName);
        localStorage.setItem('userEmail', userEmail);
        
        document.getElementById('sidebarUserName').textContent = userName;
        
        alert('Profile saved successfully!');
    } else {
        alert('Please fill in all fields');
    }
}

function loadUserData() {
    const userName = localStorage.getItem('userName') || '';
    const userEmail = localStorage.getItem('userEmail') || '';
    
    document.getElementById('userName').value = userName;
    document.getElementById('userEmail').value = userEmail;
    document.getElementById('sidebarUserName').textContent = userName || 'Guest';
}

function logout() {
    if (confirm('Are you sure you want to log out?')) {
        localStorage.removeItem('userName');
        localStorage.removeItem('userEmail');
        alert('You have been logged out');
        loadUserData();
    }
}

function deleteAccount() {
    if (confirm('Are you absolutely sure? This will permanently delete your account and cannot be undone.')) {
        localStorage.removeItem('userName');
        localStorage.removeItem('userEmail');
        alert('Your account has been deleted');
        loadUserData();
    }
}

document.getElementById('saveProfileBtn').addEventListener('click', saveUserData);
document.getElementById('logoutBtn').addEventListener('click', logout);
document.getElementById('deleteAccountBtn').addEventListener('click', deleteAccount);
document.getElementById('contactSupportBtn').addEventListener('click', function() {
    alert('Support contact options:\nEmail: support@ohservice.com\nPhone: +1 (800) 123-4567');
});

document.addEventListener('DOMContentLoaded', loadUserData);