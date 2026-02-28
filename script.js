// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Filter tabs functionality
const filterTabs = document.querySelectorAll('.filter-tab');
const jobCards = document.querySelectorAll('.job-card');

filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Remove active class from all tabs
        filterTabs.forEach(t => t.classList.remove('active'));
        // Add active class to clicked tab
        tab.classList.add('active');
        
        // Filter job cards (this is a simple example - in a real app, you'd filter based on actual data)
        const filterValue = tab.textContent.toLowerCase();
        
        jobCards.forEach(card => {
            if (filterValue === 'all jobs') {
                card.style.display = 'block';
            } else {
                // Simple filtering based on badge text
                const badge = card.querySelector('.badge');
                if (badge && badge.textContent.toLowerCase().includes(filterValue)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            }
        });
    });
});

// Newsletter form submission
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = e.target.querySelector('input[type="email"]').value;
        
        // Show success message (in a real app, you'd send this to a server)
        const successMessage = document.createElement('div');
        successMessage.textContent = 'Thank you for subscribing! Check your email for confirmation.';
        successMessage.style.cssText = `
            background: #10b981;
            color: white;
            padding: 1rem;
            border-radius: 8px;
            margin-top: 1rem;
            text-align: center;
        `;
        
        newsletterForm.appendChild(successMessage);
        e.target.reset();
        
        // Remove message after 5 seconds
        setTimeout(() => {
            successMessage.remove();
        }, 5000);
    });
}

// Job save functionality
const saveButtons = document.querySelectorAll('.job-actions .btn-outline');
saveButtons.forEach(button => {
    if (button.textContent.includes('Save Job')) {
        button.addEventListener('click', () => {
            if (button.textContent === 'Save Job') {
                button.textContent = 'Saved';
                button.style.background = '#10b981';
                button.style.color = 'white';
                button.style.borderColor = '#10b981';
            } else {
                button.textContent = 'Save Job';
                button.style.background = 'transparent';
                button.style.color = '#667eea';
                button.style.borderColor = '#667eea';
            }
        });
    }
});

// Apply button functionality
const applyButtons = document.querySelectorAll('.job-actions .btn-primary');
applyButtons.forEach(button => {
    if (button.textContent.includes('Apply Now')) {
        button.addEventListener('click', () => {
            // Show application modal or redirect (in a real app)
            alert('Application feature would open here. This would typically redirect to an application form or show a modal.');
        });
    }
});

// Load more jobs functionality
const loadMoreButton = document.querySelector('.load-more .btn');
if (loadMoreButton) {
    loadMoreButton.addEventListener('click', () => {
        // In a real app, this would fetch more jobs from an API
        const jobsGrid = document.querySelector('.jobs-grid');
        
        // Create sample new job cards
        const newJobs = [
            {
                title: 'DevOps Engineer',
                company: 'CloudTech Solutions',
                location: 'Seattle, WA',
                salary: '$125k - $165k',
                type: 'Full-time',
                time: '1 week ago',
                tags: ['Docker', 'Kubernetes', 'AWS'],
                description: 'Looking for a DevOps Engineer to help build and maintain our cloud infrastructure...'
            },
            {
                title: 'Mobile Developer',
                company: 'AppWorks',
                location: 'Austin, TX',
                salary: '$100k - $140k',
                type: 'Remote',
                time: '2 weeks ago',
                tags: ['React Native', 'iOS', 'Android'],
                description: 'Join our mobile development team to create amazing cross-platform applications...'
            }
        ];
        
        // Add new job cards to the grid
        newJobs.forEach((job, index) => {
            const jobCard = document.createElement('div');
            jobCard.className = 'job-card';
            jobCard.style.opacity = '0';
            jobCard.innerHTML = `
                <div class="job-header">
                    <div class="company-logo">
                        <img src="https://picsum.photos/seed/newcompany${index}/60/60.jpg" alt="Company Logo">
                    </div>
                    <div class="job-info">
                        <h3>${job.title}</h3>
                        <p class="company-name">${job.company}</p>
                    </div>
                    <div class="job-type">
                        <span class="badge ${job.type.toLowerCase().replace(' ', '-')}">${job.type}</span>
                    </div>
                </div>
                <div class="job-details">
                    <div class="job-meta">
                        <span><i class="fas fa-map-marker-alt"></i> ${job.location}</span>
                        <span><i class="fas fa-money-bill-wave"></i> ${job.salary}</span>
                        <span><i class="fas fa-clock"></i> ${job.time}</span>
                    </div>
                    <p class="job-description">${job.description}</p>
                    <div class="job-tags">
                        ${job.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                </div>
                <div class="job-actions">
                    <button class="btn btn-outline">Save Job</button>
                    <button class="btn btn-primary">Apply Now</button>
                </div>
            `;
            
            jobsGrid.appendChild(jobCard);
            
            // Animate in the new cards
            setTimeout(() => {
                jobCard.style.transition = 'opacity 0.5s ease';
                jobCard.style.opacity = '1';
            }, 100 * index);
        });
        
        // Re-attach event listeners to new buttons
        attachJobCardListeners();
    });
}

// Function to attach listeners to job card buttons
function attachJobCardListeners() {
    // Re-attach save button listeners
    document.querySelectorAll('.job-actions .btn-outline').forEach(button => {
        if (button.textContent.includes('Save Job') && !button.hasAttribute('data-listener')) {
            button.setAttribute('data-listener', 'true');
            button.addEventListener('click', () => {
                if (button.textContent === 'Save Job') {
                    button.textContent = 'Saved';
                    button.style.background = '#10b981';
                    button.style.color = 'white';
                    button.style.borderColor = '#10b981';
                } else {
                    button.textContent = 'Save Job';
                    button.style.background = 'transparent';
                    button.style.color = '#667eea';
                    button.style.borderColor = '#667eea';
                }
            });
        }
    });
    
    // Re-attach apply button listeners
    document.querySelectorAll('.job-actions .btn-primary').forEach(button => {
        if (button.textContent.includes('Apply Now') && !button.hasAttribute('data-listener')) {
            button.setAttribute('data-listener', 'true');
            button.addEventListener('click', () => {
                alert('Application feature would open here. This would typically redirect to an application form or show a modal.');
            });
        }
    });
}

// Search functionality
const searchInput = document.querySelector('.search-bar input[type="text"]');
const searchButton = document.querySelector('.search-bar .btn-primary');

if (searchButton) {
    searchButton.addEventListener('click', () => {
        const searchTerm = searchInput.value.trim();
        if (searchTerm) {
            // In a real app, this would perform an actual search
            console.log('Searching for:', searchTerm);
            // Scroll to job listings section
            document.getElementById('jobs').scrollIntoView({ behavior: 'smooth' });
        }
    });
}

if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchButton.click();
        }
    });
}

// Category card clicks
const categoryCards = document.querySelectorAll('.category-card');
categoryCards.forEach(card => {
    card.addEventListener('click', () => {
        const category = card.querySelector('h3').textContent;
        console.log('Selected category:', category);
        // In a real app, this would filter jobs by category
        document.getElementById('jobs').scrollIntoView({ behavior: 'smooth' });
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe feature cards, category cards, and job cards
document.querySelectorAll('.feature-card, .category-card, .job-card').forEach(card => {
    observer.observe(card);
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    console.log('JobPortal website loaded successfully!');
});
