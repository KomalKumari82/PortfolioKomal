// JavaScript for handling the mobile menu and contact modal

// Get elements
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const showContactBtn = document.getElementById('show-contact-btn');
const contactModal = document.getElementById('contact-modal');
const closeModalBtn = document.getElementById('close-modal');
const modalEmailSpan = document.getElementById('modal-email');
const modalPhoneSpan = document.getElementById('modal-phone');
const copyEmailBtn = document.getElementById('copy-email-btn');

// Toggle mobile menu visibility
mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when a link is clicked
const mobileLinks = mobileMenu.querySelectorAll('a');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// Open the contact modal and populate with info
showContactBtn.addEventListener('click', () => {
    // Replace with your actual email and phone number
    const myEmail = "nitishkumar6023@gmail.com";
    const myPhone = "7903120054";

    modalEmailSpan.textContent = myEmail;
    modalPhoneSpan.textContent = myPhone;
    contactModal.classList.remove('hidden');
});

// Close the contact modal
closeModalBtn.addEventListener('click', () => {
    contactModal.classList.add('hidden');
});

// Close the modal when clicking outside
contactModal.addEventListener('click', (e) => {
    if (e.target === contactModal) {
        contactModal.classList.add('hidden');
    }
});

// Copy email to clipboard
copyEmailBtn.addEventListener('click', () => {
    const emailText = modalEmailSpan.textContent;
    
    // This is a reliable method for copying text within the iframe environment
    const tempInput = document.createElement('input');
    document.body.appendChild(tempInput);
    tempInput.value = emailText;
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);

    // Give user feedback
    copyEmailBtn.textContent = 'Copied!';
    setTimeout(() => {
        copyEmailBtn.textContent = 'Copy Email';
    }, 2000);
});
