/**
 * COMMUNITY CARE - CONFIGURATION FILE
 * Update these values to customize your nonprofit website
 * Changes here make it easy to update content across all pages
 */

const SiteConfig = {
    // Organization Information
    organization: {
        name: "Community Care",
        tagline: "Building Better Together",
        email: "hello@communitycare.org",
        phone: "(555) 123-4567",
        address: {
            street: "123 Main Street",
            city: "Your City",
            state: "ST",
            zip: "12345"
        }
    },

    // Social Media Links
    social: {
        facebook: "#",
        twitter: "#",
        instagram: "#",
        linkedin: "#"
    },

    // Brand Colors (if overriding CSS)
    colors: {
        primary: "#2d6a4f",
        primaryLight: "#40916c",
        secondary: "#52b788",
        accent: "#d4af37",
        light: "#f1faee",
        text: "#1b263b",
        textLight: "#52576d"
    },

    // Mission & Values
    mission: {
        headline: "Every Act of Kindness Creates Ripples",
        description: "At Community Care, we believe that meaningful change happens when people come together.",
        tagline: "We're dedicated to creating equitable access to resources, education, and support for all members of our community."
    },

    // Impact Stats (shown on home page)
    stats: {
        volunteers: "2,500+",
        livesImpacted: "45,000",
        programs: "15+"
    },

    // Core Values (customize or replace)
    values: [
        {
            icon: "❤️",
            title: "Compassion",
            description: "We approach every interaction with empathy and genuine care for the people we serve."
        },
        {
            icon: "🤝",
            title: "Inclusivity",
            description: "Everyone has a voice here. We welcome people from all backgrounds and perspectives."
        },
        {
            icon: "🌱",
            title: "Impact",
            description: "We measure success by the real, lasting positive changes we create in our community."
        },
        {
            icon: "👁️",
            title: "Transparency",
            description: "We're honest about our work, our challenges, and how we use your support."
        }
    ],

    // Volunteer Opportunities
    opportunities: [
        {
            id: "mentor",
            title: "Community Mentor",
            commitment: "4 hours/week",
            description: "Work one-on-one with students to help with homework, academic planning, and life guidance.",
            time: "Flexible evenings & weekends",
            location: "Community Center",
            idealFor: "Anyone with a passion for education"
        },
        // Additional opportunities can be added here
    ],

    // Upcoming Events (sample structure)
    events: [
        {
            id: "cleanup",
            title: "Community Cleanup Day",
            date: "2026-02-08",
            month: "Feb",
            day: "8",
            time: "9:00 AM – 12:00 PM",
            location: "Riverside Park",
            description: "Join us for a morning of service as we beautify our neighborhood parks and green spaces."
        },
        // Additional events can be added here
    ],

    // Recent News
    news: [
        {
            id: "news1",
            date: "January 25, 2026",
            title: "1,000 Meals Distributed This Month: A Milestone Achievement",
            excerpt: "Thanks to our volunteers and supporters, we've distributed over 1,000 meals to families in need this January alone.",
            featured: true
        },
        // Additional news can be added here
    ],

    // Navigation Items
    navigation: [
        { text: "Home", href: "index.html" },
        { text: "Volunteer", href: "volunteer.html" },
        { text: "Events & News", href: "events-news.html" },
        { text: "Contact", href: "#contact" }
    ],

    // Footer Information
    footer: {
        copyright: "2026 Community Care. All rights reserved.",
        tagline: "Building better communities through collective action.",
        sections: [
            {
                title: "Quick Links",
                links: [
                    { text: "Home", href: "index.html" },
                    { text: "Volunteer", href: "volunteer.html" },
                    { text: "Events & News", href: "events-news.html" }
                ]
            },
            {
                title: "Follow Us",
                links: [
                    { text: "Facebook", href: "#" },
                    { text: "Twitter", href: "#" },
                    { text: "Instagram", href: "#" }
                ]
            }
        ]
    },

    // Form Validation Messages
    messages: {
        success: "Thank you! We've received your message and will be in touch soon.",
        error: "Please fill in all required fields with valid information.",
        emailInvalid: "Please enter a valid email address.",
        subscribeSuccess: "Thank you for subscribing to our newsletter!",
        subscribeFail: "Something went wrong. Please try again."
    },

    // Feature Toggles
    features: {
        darkMode: false,
        newsletter: true,
        testimonials: true,
        archiveSection: true,
        contactForm: true,
        searchFunctionality: false
    },

    // Analytics (placeholder for integration)
    analytics: {
        trackPageViews: true,
        trackEvents: true,
        googleAnalyticsId: "UA-XXXXXXXXX-X" // Replace with your Google Analytics ID
    }
};

/**
 * HELPER FUNCTIONS
 */

/**
 * Get organization name
 */
function getOrgName() {
    return SiteConfig.organization.name;
}

/**
 * Get contact email
 */
function getContactEmail() {
    return SiteConfig.organization.email;
}

/**
 * Generate mailto link
 */
function generateMailtoLink(subject = "") {
    const email = getContactEmail();
    const encodedSubject = encodeURIComponent(subject);
    return `mailto:${email}?subject=${encodedSubject}`;
}

/**
 * Format phone number for tel: link
 */
function generatePhoneLink() {
    const phone = SiteConfig.organization.phone.replace(/\D/g, '');
    return `tel:+1${phone}`;
}

/**
 * Get social media links
 */
function getSocialLinks() {
    return SiteConfig.social;
}

/**
 * Get current year for copyright
 */
function getCurrentYear() {
    return new Date().getFullYear();
}

/**
 * Update footer copyright year dynamically
 */
function updateFooterYear() {
    const yearElements = document.querySelectorAll('[data-year]');
    yearElements.forEach(element => {
        element.textContent = getCurrentYear();
    });
}

/**
 * Initialize page with config (run on page load)
 */
function initializePageFromConfig() {
    // Update organization name in header
    const logoName = document.querySelector('.logo h1');
    if (logoName) {
        logoName.textContent = SiteConfig.organization.name;
    }

    // Update contact information
    const emailLinks = document.querySelectorAll('a[href*="mailto:hello@communitycare.org"]');
    emailLinks.forEach(link => {
        const newEmail = SiteConfig.organization.email;
        const href = link.getAttribute('href');
        const subject = href.split('?subject=')[1] || '';
        link.href = `mailto:${newEmail}${subject ? '?subject=' + subject : ''}`;
    });

    // Update phone numbers
    const phoneLinks = document.querySelectorAll('a[href*="tel:"]');
    phoneLinks.forEach(link => {
        link.href = generatePhoneLink();
        link.textContent = SiteConfig.organization.phone;
    });

    // Update copyright year
    updateFooterYear();
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializePageFromConfig);
} else {
    initializePageFromConfig();
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SiteConfig;
}
