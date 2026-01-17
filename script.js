// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

// Table Data Configuration
const tables = [
    // Solo Tables (1-5) - $10/hr
    ...Array.from({ length: 5 }, (_, i) => ({
        id: `S${i + 1}`,
        type: 'solo',
        name: `Solo Table ${i + 1}`,
        price: 10,
        img: `images/tables/solo_${i + 1}.jpg`,
        capacity: 1
    })),
    // Couple Tables (1-8) - $15/hr
    ...Array.from({ length: 8 }, (_, i) => ({
        id: `C${i + 1}`,
        type: 'couple',
        name: `Couple Table ${i + 1}`,
        price: 15,
        img: `images/tables/couple_${i + 1}.jpg`,
        capacity: 2
    })),
    // Family Tables (1-7) - $25/hr
    ...Array.from({ length: 7 }, (_, i) => ({
        id: `F${i + 1}`,
        type: 'family',
        name: `Family Table ${i + 1}`,
        price: 25,
        img: `images/tables/family_${i + 1}.jpg`, // defaulting to 1-7, script might miss some if download failed but fallback handled
        capacity: 4
    }))
];

// Fallback image if file doesn't exist (handled via onerror in HTML)
const fallbackImg = 'https://images.unsplash.com/photo-1575424909138-46b05e5919ec?w=500';

// State
let bookings = JSON.parse(localStorage.getItem('gp_bookings')) || {};

// DOM Elements
const grid = document.getElementById('tablesGrid');
const modal = document.getElementById('bookingModal');
const bookingForm = document.getElementById('bookingForm');
const closeBtn = document.querySelector('.close-modal');

// Initial Render
if (grid) { // Only run on contact/booking page
    renderTables('all');
    setupFilters();
}

function renderTables(filter) {
    grid.innerHTML = '';
    const filtered = filter === 'all' ? tables : tables.filter(t => t.type === filter);

    filtered.forEach(t => {
        // Check availability (Simple check: is it booked TODAY at ANY time? For advanced, need date picker first. 
        // For this demo, we'll show status based on if it has ANY future booking)
        const isBooked = isTableBooked(t.id);
        const statusClass = isBooked ? 'status-booked' : 'status-available';
        const statusText = isBooked ? 'Booked' : 'Available';
        const btnText = isBooked ? 'Check Details' : 'Book Now';
        const btnDisabled = isBooked ? 'disabled' : '';

        const card = document.createElement('div');
        card.className = 'table-card tilt-card';
        card.innerHTML = `
            <div class="status-badge ${statusClass}">${statusText}</div>
            <img src="${t.img}" class="table-img" onerror="this.src='${fallbackImg}'" alt="${t.name}">
            <div class="table-info">
                <h4>${t.name}</h4>
                <span class="table-price">$${t.price}/hr</span>
                <button class="btn ${isBooked ? 'btn-outline' : ''}" onclick="openBooking('${t.id}')">
                    ${isBooked ? 'Modify / Info' : 'Book Now'}
                </button>
            </div>
        `;
        grid.appendChild(card);
    });

    // Re-init tilt effect
    initTilt();
}

function isTableBooked(id) {
    // Simplified logic: Check if ID exists in bookings
    // In real app, check against selected date. 
    // Here we assume "Booked" means currently occupied or reserved for the day.
    return bookings[id] ? true : false;
}

function setupFilters() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('.filter-btn.active').classList.remove('active');
            btn.classList.add('active');
            renderTables(btn.dataset.filter);
        });
    });
}

// Modal Logic
let currentTable = null;

window.openBooking = (id) => {
    currentTable = tables.find(t => t.id === id);
    document.getElementById('tableId').value = id;

    // Update Header Summary
    document.getElementById('bookingDetails').innerHTML = `
        <div>
            <h4>${currentTable.name}</h4>
            <p>${currentTable.type.charAt(0).toUpperCase() + currentTable.type.slice(1)} Table</p>
        </div>
        <div style="text-align:right">
            <span style="font-size: 18px; font-weight:700; color:var(--primary-color)">$${currentTable.price}</span>
            <span style="font-size:12px; color:#999">/ hour</span>
        </div>
    `;

    // Reset or Load existing data
    if (bookings[id]) {
        const b = bookings[id];
        document.getElementById('custName').value = b.name;
        document.getElementById('custId').value = b.custId;
        document.getElementById('bookDate').value = b.date;
        document.getElementById('startTime').value = b.start;
        document.getElementById('endTime').value = b.end;
        calculateTotal();
    } else {
        bookingForm.reset();
        document.getElementById('totalDisplay').textContent = "$0.00";
        document.getElementById('durationDisplay').textContent = "0 hrs";

        // Set Date to Today
        document.getElementById('bookDate').valueAsDate = new Date();
    }

    modal.style.display = 'flex';
};

closeBtn.onclick = () => modal.style.display = 'none';
window.onclick = (e) => { if (e.target == modal) modal.style.display = 'none'; };

// Cost Calculation
const timeInputs = ['startTime', 'endTime'];
timeInputs.forEach(id => {
    document.getElementById(id).addEventListener('change', calculateTotal);
});

function calculateTotal() {
    const start = document.getElementById('startTime').value;
    const end = document.getElementById('endTime').value;

    if (start && end) {
        const s = new Date(`2000-01-01T${start}`);
        const e = new Date(`2000-01-01T${end}`);
        let diff = (e - s) / 1000 / 60 / 60; // hours

        if (diff < 0) diff += 24; // Handle overnight
        if (diff === 0) diff = 0.5; // Min 30 mins

        const total = (diff * currentTable.price).toFixed(2);
        document.getElementById('durationDisplay').textContent = `${diff.toFixed(1)} hrs`;
        document.getElementById('totalDisplay').textContent = `$${total}`;
        return total;
    }
    return 0;
}

// Form Submit
bookingForm.onsubmit = (e) => {
    e.preventDefault();
    const id = document.getElementById('tableId').value;
    const bookingData = {
        id: id,
        name: document.getElementById('custName').value,
        custId: document.getElementById('custId').value,
        date: document.getElementById('bookDate').value,
        start: document.getElementById('startTime').value,
        end: document.getElementById('endTime').value,
        total: document.getElementById('totalDisplay').textContent
    };

    // Save
    bookings[id] = bookingData;
    localStorage.setItem('gp_bookings', JSON.stringify(bookings));

    alert(`Table ${currentTable.name} Successfully Booked for $${bookingData.total}!`);
    modal.style.display = 'none';
    renderTables(document.querySelector('.filter-btn.active').dataset.filter);
};

// Re-use logic
function initTilt() {
    // 3D Tilt Effect (Existing logic wrapped in function)
    document.querySelectorAll('.tilt-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -5;
            const rotateY = ((x - centerX) / centerX) * 5;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });
}
window.initTilt = initTilt; // Expose global
initTilt(); // Run on load

// Scroll Animation for Header
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 100) {
        nav.style.background = 'rgba(255,255,255,0.95)';
        nav.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
    } else {
        nav.style.background = 'rgba(255,255,255,0.95)'; // Keep consistent white/glass
        nav.style.boxShadow = '0 2px 20px rgba(0,0,0,0.05)';
    }
});

// 3D Tilt Effect
document.querySelectorAll('.menu-item, .gallery-item, .contact-form, .about-text').forEach(card => {
    card.classList.add('tilt-card');
});

// Scroll Reveal Observer
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.section-padding, .footer-col').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.8s ease-out';
    observer.observe(el);
});
