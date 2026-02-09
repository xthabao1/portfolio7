// Admin password (in production, this should be handled by backend)
const ADMIN_PASSWORD = 'admin123';
let isAdmin = false;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Show welcome modal
    showWelcomeModal();
    
    // Load data from storage
    loadAllData();
    
    // Setup event listeners
    setupEventListeners();
});

// Welcome Modal
function showWelcomeModal() {
    const modal = document.getElementById('welcomeModal');
    modal.style.display = 'flex';
    
    setTimeout(() => {
        modal.style.animation = 'fadeOut 0.5s ease';
        setTimeout(() => {
            modal.style.display = 'none';
        }, 500);
    }, 2000);
}

// Setup Event Listeners
function setupEventListeners() {
    // Admin login
    document.getElementById('adminLoginBtn').addEventListener('click', showLoginModal);
    document.getElementById('loginBtn').addEventListener('click', login);
    document.getElementById('logoutBtn').addEventListener('click', logout);
    
    // Close modals
    document.querySelectorAll('.close').forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
        });
    });
    
    // Tab navigation
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            switchTab(this.dataset.tab);
        });
    });
    
    // Profile section
    document.getElementById('changeAvatarBtn').addEventListener('click', () => {
        document.getElementById('avatarInput').click();
    });
    
    document.getElementById('avatarInput').addEventListener('change', handleAvatarChange);
    document.getElementById('saveProfileBtn').addEventListener('click', saveProfile);
    
    // About section
    document.getElementById('saveAboutBtn').addEventListener('click', saveAbout);
    
    // Contact section
    document.getElementById('saveContactIntroBtn').addEventListener('click', saveContactIntro);
    document.getElementById('contactForm').addEventListener('submit', handleContactSubmit);
    
    // Resume section
    document.getElementById('addResumeItemBtn').addEventListener('click', showResumeModal);
    document.getElementById('resumeForm').addEventListener('submit', handleResumeSubmit);
    document.getElementById('deleteResumeItemBtn').addEventListener('click', deleteResumeItem);
    
    // Close resume modal
    document.querySelector('.close-resume').addEventListener('click', () => {
        document.getElementById('resumeModal').style.display = 'none';
    });
    
    // Close detail modal
    document.querySelector('.close-detail').addEventListener('click', () => {
        document.getElementById('detailModal').style.display = 'none';
    });
    
    // Resume image preview
    document.getElementById('resumeImage').addEventListener('change', previewResumeImage);
}

// Admin Functions
function showLoginModal() {
    document.getElementById('loginModal').style.display = 'flex';
}

async function login() {
    const password = document.getElementById('adminPassword').value;
    
    if (password === ADMIN_PASSWORD) {
        isAdmin = true;
        enableAdminMode();
        document.getElementById('loginModal').style.display = 'none';
        document.getElementById('adminPassword').value = '';
        alert('Welcome Admin!');
    } else {
        alert('Incorrect password!');
    }
}

function logout() {
    isAdmin = false;
    disableAdminMode();
    document.getElementById('loginModal').style.display = 'none';
}

function enableAdminMode() {
    // Show admin buttons
    document.getElementById('logoutBtn').style.display = 'block';
    document.getElementById('loginBtn').style.display = 'none';
    document.getElementById('changeAvatarBtn').style.display = 'block';
    document.getElementById('saveProfileBtn').style.display = 'block';
    document.getElementById('saveAboutBtn').style.display = 'block';
    document.getElementById('saveContactIntroBtn').style.display = 'block';
    document.getElementById('addResumeItemBtn').style.display = 'block';
    
    // Enable content editing
    document.getElementById('profileName').contentEditable = true;
    document.getElementById('profileBio').contentEditable = true;
    document.getElementById('profileEmail').contentEditable = true;
    document.getElementById('profilePhone').contentEditable = true;
    document.getElementById('profileBirthday').contentEditable = true;
    document.getElementById('profileAddress').contentEditable = true;
    document.getElementById('aboutContent').contentEditable = true;
    document.getElementById('contactIntro').contentEditable = true;
    
    // Enable tab text editing
    document.getElementById('tabAboutText').contentEditable = true;
    document.getElementById('tabResumeText').contentEditable = true;
    document.getElementById('tabContactText').contentEditable = true;
    document.getElementById('aboutTitleText').contentEditable = true;
    document.getElementById('resumeTitleText').contentEditable = true;
    document.getElementById('contactTitleText').contentEditable = true;
    document.getElementById('labelFullName').contentEditable = true;
    document.getElementById('labelEmail').contentEditable = true;
    document.getElementById('labelMessage').contentEditable = true;
    document.getElementById('sendBtnText').contentEditable = true;
    
    // Reload resume items to show edit buttons
    loadResumeItems();
}

function disableAdminMode() {
    // Hide admin buttons
    document.getElementById('logoutBtn').style.display = 'none';
    document.getElementById('loginBtn').style.display = 'block';
    document.getElementById('changeAvatarBtn').style.display = 'none';
    document.getElementById('saveProfileBtn').style.display = 'none';
    document.getElementById('saveAboutBtn').style.display = 'none';
    document.getElementById('saveContactIntroBtn').style.display = 'none';
    document.getElementById('addResumeItemBtn').style.display = 'none';
    
    // Disable content editing
    document.getElementById('profileName').contentEditable = false;
    document.getElementById('profileBio').contentEditable = false;
    document.getElementById('profileEmail').contentEditable = false;
    document.getElementById('profilePhone').contentEditable = false;
    document.getElementById('profileBirthday').contentEditable = false;
    document.getElementById('profileAddress').contentEditable = false;
    document.getElementById('aboutContent').contentEditable = false;
    document.getElementById('contactIntro').contentEditable = false;
    
    // Disable tab text editing
    document.getElementById('tabAboutText').contentEditable = false;
    document.getElementById('tabResumeText').contentEditable = false;
    document.getElementById('tabContactText').contentEditable = false;
    document.getElementById('aboutTitleText').contentEditable = false;
    document.getElementById('resumeTitleText').contentEditable = false;
    document.getElementById('contactTitleText').contentEditable = false;
    document.getElementById('labelFullName').contentEditable = false;
    document.getElementById('labelEmail').contentEditable = false;
    document.getElementById('labelMessage').contentEditable = false;
    document.getElementById('sendBtnText').contentEditable = false;
    
    // Reload resume items to hide edit buttons
    loadResumeItems();
}

// Tab Switching
function switchTab(tabName) {
    // Remove active class from all tabs
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    // Add active class to selected tab
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    document.getElementById(`${tabName}Tab`).classList.add('active');
}

// Storage Functions
async function saveToStorage(key, value) {
    try {
        await window.storage.set(key, JSON.stringify(value), true);
        return true;
    } catch (error) {
        console.error('Storage error:', error);
        return false;
    }
}

async function getFromStorage(key) {
    try {
        const result = await window.storage.get(key, true);
        return result ? JSON.parse(result.value) : null;
    } catch (error) {
        console.error('Storage error:', error);
        return null;
    }
}

async function deleteFromStorage(key) {
    try {
        await window.storage.delete(key, true);
        return true;
    } catch (error) {
        console.error('Storage error:', error);
        return false;
    }
}

// Load All Data
async function loadAllData() {
    await loadProfile();
    await loadAbout();
    await loadContactIntro();
    await loadResumeItems();
    await loadUITexts();
}

// Profile Functions
async function loadProfile() {
    const profile = await getFromStorage('profile');
    if (profile) {
        document.getElementById('profileName').textContent = profile.name || 'Your Name';
        document.getElementById('profileBio').textContent = profile.bio || 'Your short bio here';
        document.getElementById('profileEmail').textContent = profile.email || 'email@example.com';
        document.getElementById('profilePhone').textContent = profile.phone || '+84 123 456 789';
        document.getElementById('profileBirthday').textContent = profile.birthday || '01/01/2000';
        document.getElementById('profileAddress').textContent = profile.address || 'Your address';
        
        if (profile.avatar) {
            document.getElementById('avatarImg').src = profile.avatar;
        }
    }
}

async function saveProfile() {
    const profile = {
        name: document.getElementById('profileName').textContent,
        bio: document.getElementById('profileBio').textContent,
        email: document.getElementById('profileEmail').textContent,
        phone: document.getElementById('profilePhone').textContent,
        birthday: document.getElementById('profileBirthday').textContent,
        address: document.getElementById('profileAddress').textContent,
        avatar: document.getElementById('avatarImg').src
    };
    
    const success = await saveToStorage('profile', profile);
    if (success) {
        alert('Profile saved successfully!');
    } else {
        alert('Failed to save profile!');
    }
}

function handleAvatarChange(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            document.getElementById('avatarImg').src = event.target.result;
        };
        reader.readAsDataURL(file);
    }
}

// About Functions
async function loadAbout() {
    const about = await getFromStorage('about');
    if (about) {
        document.getElementById('aboutContent').textContent = about;
    }
}

async function saveAbout() {
    const content = document.getElementById('aboutContent').textContent;
    const success = await saveToStorage('about', content);
    if (success) {
        alert('About section saved successfully!');
    } else {
        alert('Failed to save about section!');
    }
}

// Contact Functions
async function loadContactIntro() {
    const intro = await getFromStorage('contactIntro');
    if (intro) {
        document.getElementById('contactIntro').textContent = intro;
    }
}

async function saveContactIntro() {
    const content = document.getElementById('contactIntro').textContent;
    const success = await saveToStorage('contactIntro', content);
    if (success) {
        alert('Contact intro saved successfully!');
    } else {
        alert('Failed to save contact intro!');
    }
}

async function handleContactSubmit(e) {
    e.preventDefault();
    
    const fullName = document.getElementById('fullName').value;
    const emailAddress = document.getElementById('emailAddress').value;
    const yourMessage = document.getElementById('yourMessage').value;
    
    // Create mailto link
    const subject = encodeURIComponent('Contact from Portfolio Website');
    const body = encodeURIComponent(`Name: ${fullName}\nEmail: ${emailAddress}\n\nMessage:\n${yourMessage}`);
    const mailtoLink = `mailto:xthavan@gmail.com?subject=${subject}&body=${body}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Reset form
    document.getElementById('contactForm').reset();
    alert('Opening your email client...');
}

// Resume Functions
async function loadResumeItems() {
    try {
        const result = await window.storage.list('resume:', true);
        const items = [];
        
        if (result && result.keys) {
            for (const key of result.keys) {
                const item = await getFromStorage(key);
                if (item) {
                    items.push(item);
                }
            }
        }
        
        // Sort by date (newest first)
        items.sort((a, b) => {
            // Simple date comparison, assuming format "YYYY - YYYY" or similar
            return b.id - a.id;
        });
        
        displayResumeItems(items);
    } catch (error) {
        console.error('Error loading resume items:', error);
    }
}

function displayResumeItems(items) {
    const timeline = document.getElementById('resumeTimeline');
    timeline.innerHTML = '';
    
    items.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'timeline-item';
        itemDiv.dataset.id = item.id;
        
        let thumbnailHTML = '';
        if (item.image) {
            thumbnailHTML = `<img src="${item.image}" alt="Thumbnail" class="timeline-thumbnail">`;
        }
        
        let actionsHTML = '';
        if (isAdmin) {
            actionsHTML = `
                <div class="timeline-actions">
                    <button onclick="editResumeItem(${item.id})"><i class="fas fa-edit"></i> Edit</button>
                    <button onclick="viewResumeDetail(${item.id})"><i class="fas fa-eye"></i> View Detail</button>
                </div>
            `;
        } else {
            actionsHTML = `
                <div class="timeline-actions">
                    <button onclick="viewResumeDetail(${item.id})"><i class="fas fa-eye"></i> View Detail</button>
                </div>
            `;
        }
        
        itemDiv.innerHTML = `
            <div class="timeline-date"><i class="fas fa-calendar"></i> ${item.date}</div>
            <div class="timeline-title">${item.title}</div>
            <div class="timeline-description">${item.description}</div>
            ${thumbnailHTML}
            ${actionsHTML}
        `;
        
        timeline.appendChild(itemDiv);
    });
}

function showResumeModal(editId = null) {
    document.getElementById('resumeModal').style.display = 'flex';
    document.getElementById('resumeForm').reset();
    document.getElementById('resumeImagePreview').style.display = 'none';
    
    if (editId) {
        document.getElementById('resumeModalTitle').textContent = 'Edit Resume Item';
        document.getElementById('deleteResumeItemBtn').style.display = 'block';
        loadResumeItemForEdit(editId);
    } else {
        document.getElementById('resumeModalTitle').textContent = 'Add Resume Item';
        document.getElementById('deleteResumeItemBtn').style.display = 'none';
        document.getElementById('resumeItemId').value = '';
    }
}

async function loadResumeItemForEdit(id) {
    const item = await getFromStorage(`resume:${id}`);
    if (item) {
        document.getElementById('resumeItemId').value = item.id;
        document.getElementById('resumeTitle').value = item.title;
        document.getElementById('resumeDate').value = item.date;
        document.getElementById('resumeDescription').value = item.description;
        
        if (item.image) {
            document.getElementById('resumeImagePreview').src = item.image;
            document.getElementById('resumeImagePreview').style.display = 'block';
        }
    }
}

async function handleResumeSubmit(e) {
    e.preventDefault();
    
    const id = document.getElementById('resumeItemId').value || Date.now();
    const title = document.getElementById('resumeTitle').value;
    const date = document.getElementById('resumeDate').value;
    const description = document.getElementById('resumeDescription').value;
    
    let image = null;
    const imageFile = document.getElementById('resumeImage').files[0];
    
    if (imageFile) {
        image = await readFileAsDataURL(imageFile);
    } else if (document.getElementById('resumeImagePreview').style.display !== 'none') {
        image = document.getElementById('resumeImagePreview').src;
    }
    
    const item = { id, title, date, description, image };
    
    const success = await saveToStorage(`resume:${id}`, item);
    if (success) {
        alert('Resume item saved successfully!');
        document.getElementById('resumeModal').style.display = 'none';
        await loadResumeItems();
    } else {
        alert('Failed to save resume item!');
    }
}

async function deleteResumeItem() {
    const id = document.getElementById('resumeItemId').value;
    if (!id) return;
    
    if (confirm('Are you sure you want to delete this item?')) {
        const success = await deleteFromStorage(`resume:${id}`);
        if (success) {
            alert('Resume item deleted successfully!');
            document.getElementById('resumeModal').style.display = 'none';
            await loadResumeItems();
        } else {
            alert('Failed to delete resume item!');
        }
    }
}

function editResumeItem(id) {
    showResumeModal(id);
}

async function viewResumeDetail(id) {
    const item = await getFromStorage(`resume:${id}`);
    if (!item) return;
    
    let imageHTML = '';
    if (item.image) {
        imageHTML = `<img src="${item.image}" alt="Detail Image" class="detail-image">`;
    }
    
    const detailContent = `
        <h2>${item.title}</h2>
        <div class="detail-date"><i class="fas fa-calendar"></i> ${item.date}</div>
        <div class="detail-description">${item.description}</div>
        ${imageHTML}
    `;
    
    document.getElementById('detailContent').innerHTML = detailContent;
    document.getElementById('detailModal').style.display = 'flex';
}

function previewResumeImage(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            document.getElementById('resumeImagePreview').src = event.target.result;
            document.getElementById('resumeImagePreview').style.display = 'block';
        };
        reader.readAsDataURL(file);
    }
}

// UI Text Functions
async function loadUITexts() {
    const texts = await getFromStorage('uiTexts');
    if (texts) {
        document.getElementById('tabAboutText').textContent = texts.tabAbout || 'About';
        document.getElementById('tabResumeText').textContent = texts.tabResume || 'Resume';
        document.getElementById('tabContactText').textContent = texts.tabContact || 'Contact';
        document.getElementById('aboutTitleText').textContent = texts.aboutTitle || 'About Me';
        document.getElementById('resumeTitleText').textContent = texts.resumeTitle || 'My Resume';
        document.getElementById('contactTitleText').textContent = texts.contactTitle || 'Get In Touch';
        document.getElementById('labelFullName').textContent = texts.labelFullName || 'Full Name';
        document.getElementById('labelEmail').textContent = texts.labelEmail || 'Email Address';
        document.getElementById('labelMessage').textContent = texts.labelMessage || 'Your Message';
        document.getElementById('sendBtnText').textContent = texts.sendBtn || 'Send Message';
    }
}

async function saveUITexts() {
    const texts = {
        tabAbout: document.getElementById('tabAboutText').textContent,
        tabResume: document.getElementById('tabResumeText').textContent,
        tabContact: document.getElementById('tabContactText').textContent,
        aboutTitle: document.getElementById('aboutTitleText').textContent,
        resumeTitle: document.getElementById('resumeTitleText').textContent,
        contactTitle: document.getElementById('contactTitleText').textContent,
        labelFullName: document.getElementById('labelFullName').textContent,
        labelEmail: document.getElementById('labelEmail').textContent,
        labelMessage: document.getElementById('labelMessage').textContent,
        sendBtn: document.getElementById('sendBtnText').textContent
    };
    
    await saveToStorage('uiTexts', texts);
}

// Auto-save UI texts on blur
document.addEventListener('blur', function(e) {
    if (isAdmin && e.target.contentEditable === 'true') {
        saveUITexts();
    }
}, true);

// Helper Functions
function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = (e) => reject(e);
        reader.readAsDataURL(file);
    });
}

// Close modals on outside click
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}
