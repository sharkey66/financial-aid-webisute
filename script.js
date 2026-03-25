function showPage(pageName) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const page = document.getElementById(pageName);
    if (page) {
        page.classList.add('active');
        window.scrollTo(0, 0);
    }
}

document.addEventListener('DOMContentLoaded', function() {
    showPage('home');
    loadScholarships();
    checkLoginStatus();
});

function calculateLoan() {
    const principal = parseFloat(document.getElementById('loanAmount').value);
    const annualRate = parseFloat(document.getElementById('interestRate').value);
    const years = parseFloat(document.getElementById('loanTerm').value);

    if (!principal || !annualRate || !years) {
        alert('Please fill in all fields');
        return;
    }

    const monthlyRate = annualRate / 100 / 12;
    const numberOfPayments = years * 12;
    let monthlyPayment;
    
    if (monthlyRate === 0) {
        monthlyPayment = principal / numberOfPayments;
    } else {
        monthlyPayment = (principal * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments))) / 
                        (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    }

    const totalPaid = monthlyPayment * numberOfPayments;
    const totalInterest = totalPaid - principal;

    document.getElementById('monthlyPayment').textContent = '$' + monthlyPayment.toFixed(2);
    document.getElementById('totalInterest').textContent = '$' + totalInterest.toFixed(2);
    document.getElementById('totalAmount').textContent = '$' + totalPaid.toFixed(2);
    document.getElementById('calculatorResults').style.display = 'block';
}

const scholarships = [
    { id: 1, name: 'STEM Excellence Award', amount: 5000, category: 'stem', description: 'For STEM students.' },
    { id: 2, name: 'Business Leaders Fund', amount: 3500, category: 'business', description: 'For business majors.' },
    { id: 3, name: 'Arts & Culture Scholarship', amount: 2500, category: 'arts', description: 'For arts students.' },
    { id: 4, name: 'Healthcare Heroes Grant', amount: 4000, category: 'healthcare', description: 'For healthcare students.' },
    { id: 5, name: 'Digital Innovation Award', amount: 6000, category: 'stem', description: 'For computer science majors.' },
    { id: 6, name: 'Global Business Scholarship', amount: 4500, category: 'business', description: 'For international business.' },
    { id: 7, name: 'Literary Arts Fund', amount: 2000, category: 'arts', description: 'For writers and editors.' },
    { id: 8, name: 'Nursing Excellence Award', amount: 5500, category: 'healthcare', description: 'For nursing students.' }
];

function loadScholarships() {
    displayScholarships(scholarships);
}

function searchScholarships() {
    const searchTerm = document.getElementById('scholarshipSearch').value.toLowerCase();
    const filterCategory = document.getElementById('scholarshipFilter').value;

    const filtered = scholarships.filter(s => {
        const matchesSearch = s.name.toLowerCase().includes(searchTerm) || s.description.toLowerCase().includes(searchTerm);
        const matchesCategory = !filterCategory || s.category === filterCategory;
        return matchesSearch && matchesCategory;
    });

    displayScholarships(filtered);
}

function displayScholarships(list) {
    const container = document.getElementById('scholarshipList');
    if (list.length === 0) {
        container.innerHTML = '<p style="text-align: center;">No scholarships found.</p>';
        return;
    }

    container.innerHTML = list.map(s => `
        <div class="scholarship-card">
            <h3>${s.name}</h3>
            <p class="amount">$${s.amount.toLocaleString()}</p>
            <p>${s.description}</p>
            <button class="btn btn-primary" style="margin-top: 1rem;" onclick="applyForScholarship(${s.id})">Apply Now</button>
        </div>
    `).join('');
}

function applyForScholarship(scholarshipId) {
    const scholarship = scholarships.find(s => s.id === scholarshipId);
    alert(`Applying for: ${scholarship.name}`);
    showPage('application');
}

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('applicationForm');
    if (form) {
        form.addEventListener('submit', handleApplicationSubmit);
    }
});

function handleApplicationSubmit(e) {
    e.preventDefault();

    const formData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        school: document.getElementById('school').value,
        aidAmount: document.getElementById('aidAmount').value,
        submittedDate: new Date().toLocaleDateString()
    };

    localStorage.setItem('applicationData', JSON.stringify(formData));
    alert(`✓ Application submitted!\n\nName: ${formData.firstName} ${formData.lastName}\nEmail: ${formData.email}`);
    document.getElementById('applicationForm').reset();
    
    setTimeout(() => {
        showPage('dashboard');
        populateDashboard();
    }, 500);
}

function toggleFAQ(element) {
    const answer = element.nextElementSibling;
    if (answer && answer.style.display === 'none') {
        answer.style.display = 'block';
        element.style.backgroundColor = '#2563eb';
        element.style.color = 'white';
    } else if (answer) {
        answer.style.display = 'none';
        element.style.backgroundColor = '';
        element.style.color = '';
    }
}

function loginUser() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    if (!email || !password) {
        alert('Please enter email and password');
        return;
    }

    if (email && password.length >= 6) {
        localStorage.setItem('currentUser', JSON.stringify({ email: email }));
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('dashboardContent').style.display = 'block';
        populateDashboard();
    } else {
        alert('Invalid credentials');
    }
}

function populateDashboard() {
    const appData = JSON.parse(localStorage.getItem('applicationData'));
    const user = JSON.parse(localStorage.getItem('currentUser'));

    if (user) {
        const userName = appData ? appData.firstName : 'Student';
        document.getElementById('welcomeUser').textContent = `Welcome, ${userName}!`;
    }

    if (appData) {
        const aidAmount = parseFloat(appData.aidAmount) || 15000;
        const loanAmount = aidAmount * 0.6;
        const grantAmount = aidAmount * 0.4;

        document.getElementById('aidPackage').textContent = '$' + aidAmount.toLocaleString();
        document.getElementById('loanAmount').textContent = '$' + loanAmount.toLocaleString();
        document.getElementById('grantAmount').textContent = '$' + grantAmount.toLocaleString();
    }
}

function logoutUser() {
    localStorage.removeItem('currentUser');
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('dashboardContent').style.display = 'none';
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPassword').value = '';
    alert('Logged out');
}

function checkLoginStatus() {
    const user = localStorage.getItem('currentUser');
    if (user) {
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('dashboardContent').style.display = 'block';
        populateDashboard();
    }
}

function downloadDocuments() {
    const appData = localStorage.getItem('applicationData');
    if (!appData) {
        alert('No application found');
        return;
    }

    const data = JSON.parse(appData);
    let content = 'FINANCIAL AID APPLICATION\n';
    content += '============================\n\n';
    content += `Name: ${data.firstName} ${data.lastName}\n`;
    content += `Email: ${data.email}\n`;
    content += `School: ${data.school}\n`;
    content += `Requested Aid: $${parseFloat(data.aidAmount).toLocaleString()}\n`;
    content += `Date: ${data.submittedDate}\n`;

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', 'FinAidApplication.txt');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    alert('✓ Documents downloaded!');
}

document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('scholarshipSearch');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') searchScholarships();
        });
    }
});
