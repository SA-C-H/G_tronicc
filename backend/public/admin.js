class AdminPanel {
    constructor() {
        this.token = localStorage.getItem('adminToken');
        this.currentTab = 'services';
        this.init();
    }

    init() {
        this.setupEventListeners();
        
        if (this.token) {
            this.showDashboard();
            this.loadDashboardData();
        } else {
            this.showLogin();
        }
    }

    setupEventListeners() {
        // Login form
        document.getElementById('loginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.login();
        });

        // Logout
        document.getElementById('logoutBtn').addEventListener('click', () => {
            this.logout();
        });

        // Tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchTab(e.target.dataset.tab);
            });
        });

        // Add service button
        document.getElementById('addServiceBtn').addEventListener('click', () => {
            this.showServiceModal();
        });
    }

    async login() {
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const errorDiv = document.getElementById('loginError');

        try {
            const response = await fetch('/api/admin/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password })
            });

            const data = await response.json();

            if (response.ok) {
                this.token = data.token;
                localStorage.setItem('adminToken', this.token);
                this.showDashboard();
                this.loadDashboardData();
            } else {
                errorDiv.textContent = data.error || 'Erreur de connexion';
                errorDiv.classList.remove('hidden');
            }
        } catch (error) {
            errorDiv.textContent = 'Erreur de connexion au serveur';
            errorDiv.classList.remove('hidden');
        }
    }

    logout() {
        localStorage.removeItem('adminToken');
        this.token = null;
        this.showLogin();
    }

    showLogin() {
        document.getElementById('loginScreen').classList.remove('hidden');
        document.getElementById('dashboard').classList.add('hidden');
    }

    showDashboard() {
        document.getElementById('loginScreen').classList.add('hidden');
        document.getElementById('dashboard').classList.remove('hidden');
    }

    async loadDashboardData() {
        try {
            // Load stats
            const statsResponse = await fetch('/api/admin/dashboard', {
                headers: {
                    'Authorization': `Bearer ${this.token}`
                }
            });

            if (statsResponse.ok) {
                const stats = await statsResponse.json();
                document.getElementById('servicesCount').textContent = stats.services;
                document.getElementById('testimonialsCount').textContent = stats.testimonials;
                document.getElementById('contactsCount').textContent = stats.contacts;
                document.getElementById('pendingCount').textContent = stats.pendingTestimonials + stats.unprocessedContacts;
            }

            // Load tab data
            await this.loadTabData(this.currentTab);
        } catch (error) {
            console.error('Error loading dashboard data:', error);
        }
    }

    switchTab(tabName) {
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('border-blue-500', 'text-blue-600');
            btn.classList.add('border-transparent', 'text-gray-500');
        });

        document.querySelector(`[data-tab="${tabName}"]`).classList.remove('border-transparent', 'text-gray-500');
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('border-blue-500', 'text-blue-600');

        // Update tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.add('hidden');
        });

        document.getElementById(`${tabName}Tab`).classList.remove('hidden');

        this.currentTab = tabName;
        this.loadTabData(tabName);
    }

    async loadTabData(tabName) {
        switch (tabName) {
            case 'services':
                await this.loadServices();
                break;
            case 'testimonials':
                await this.loadTestimonials();
                break;
            case 'contacts':
                await this.loadContacts();
                break;
        }
    }

    async loadServices() {
        try {
            const response = await fetch('/api/services', {
                headers: {
                    'Authorization': `Bearer ${this.token}`
                }
            });

            if (response.ok) {
                const services = await response.json();
                this.renderServices(services);
            }
        } catch (error) {
            console.error('Error loading services:', error);
        }
    }

    renderServices(services) {
        const container = document.getElementById('servicesList');
        
        if (services.length === 0) {
            container.innerHTML = '<p class="text-gray-500 text-center py-8">Aucun service trouvé</p>';
            return;
        }

        container.innerHTML = services.map(service => `
            <div class="border rounded-lg p-4 hover:bg-gray-50">
                <div class="flex justify-between items-start">
                    <div class="flex-1">
                        <h3 class="text-lg font-semibold text-gray-800">${service.title}</h3>
                        <p class="text-gray-600 text-sm mt-1">${service.short_description}</p>
                        <div class="flex items-center mt-2 space-x-4">
                            <span class="text-sm text-gray-500">
                                <i class="fas fa-link mr-1"></i>${service.slug}
                            </span>
                            <span class="text-sm ${service.is_active ? 'text-green-600' : 'text-red-600'}">
                                <i class="fas fa-circle mr-1"></i>${service.is_active ? 'Actif' : 'Inactif'}
                            </span>
                        </div>
                    </div>
                    <div class="flex space-x-2">
                        <button onclick="adminPanel.editService('${service.id}')" 
                                class="text-blue-600 hover:text-blue-800">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button onclick="adminPanel.deleteService('${service.id}')" 
                                class="text-red-600 hover:text-red-800">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    async loadTestimonials() {
        try {
            const response = await fetch('/api/testimonials/all', {
                headers: {
                    'Authorization': `Bearer ${this.token}`
                }
            });

            if (response.ok) {
                const testimonials = await response.json();
                this.renderTestimonials(testimonials);
            }
        } catch (error) {
            console.error('Error loading testimonials:', error);
        }
    }

    renderTestimonials(testimonials) {
        const container = document.getElementById('testimonialsList');
        
        if (testimonials.length === 0) {
            container.innerHTML = '<p class="text-gray-500 text-center py-8">Aucun témoignage trouvé</p>';
            return;
        }

        container.innerHTML = testimonials.map(testimonial => `
            <div class="border rounded-lg p-4 hover:bg-gray-50">
                <div class="flex justify-between items-start">
                    <div class="flex-1">
                        <div class="flex items-center mb-2">
                            <h3 class="text-lg font-semibold text-gray-800">${testimonial.name}</h3>
                            <div class="ml-3">
                                ${this.renderStars(testimonial.rating)}
                            </div>
                            <span class="ml-3 px-2 py-1 text-xs rounded-full ${
                                testimonial.is_approved 
                                    ? 'bg-green-100 text-green-800' 
                                    : 'bg-yellow-100 text-yellow-800'
                            }">
                                ${testimonial.is_approved ? 'Approuvé' : 'En attente'}
                            </span>
                        </div>
                        <p class="text-gray-600">${testimonial.comment}</p>
                        ${testimonial.service ? `<p class="text-sm text-gray-500 mt-2">Service: ${testimonial.service}</p>` : ''}
                        <p class="text-sm text-gray-400 mt-2">${new Date(testimonial.created_at).toLocaleDateString('fr-FR')}</p>
                    </div>
                    <div class="flex space-x-2">
                        ${!testimonial.is_approved ? `
                            <button onclick="adminPanel.approveTestimonial('${testimonial.id}')" 
                                    class="text-green-600 hover:text-green-800">
                                <i class="fas fa-check"></i>
                            </button>
                        ` : ''}
                        <button onclick="adminPanel.deleteTestimonial('${testimonial.id}')" 
                                class="text-red-600 hover:text-red-800">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    async loadContacts() {
        try {
            const response = await fetch('/api/contacts', {
                headers: {
                    'Authorization': `Bearer ${this.token}`
                }
            });

            if (response.ok) {
                const contacts = await response.json();
                this.renderContacts(contacts);
            }
        } catch (error) {
            console.error('Error loading contacts:', error);
        }
    }

    renderContacts(contacts) {
        const container = document.getElementById('contactsList');
        
        if (contacts.length === 0) {
            container.innerHTML = '<p class="text-gray-500 text-center py-8">Aucun contact trouvé</p>';
            return;
        }

        container.innerHTML = contacts.map(contact => `
            <div class="border rounded-lg p-4 hover:bg-gray-50">
                <div class="flex justify-between items-start">
                    <div class="flex-1">
                        <div class="flex items-center mb-2">
                            <h3 class="text-lg font-semibold text-gray-800">${contact.name}</h3>
                            <span class="ml-3 px-2 py-1 text-xs rounded-full ${
                                contact.is_processed 
                                    ? 'bg-green-100 text-green-800' 
                                    : 'bg-yellow-100 text-yellow-800'
                            }">
                                ${contact.is_processed ? 'Traité' : 'En attente'}
                            </span>
                        </div>
                        <p class="text-gray-600"><strong>Sujet:</strong> ${contact.subject}</p>
                        <p class="text-gray-600 mt-2">${contact.message}</p>
                        <div class="mt-3 text-sm text-gray-500">
                            <p><i class="fas fa-envelope mr-2"></i>${contact.email}</p>
                            ${contact.phone ? `<p><i class="fas fa-phone mr-2"></i>${contact.phone}</p>` : ''}
                            ${contact.service_interest ? `<p><i class="fas fa-wrench mr-2"></i>Intéressé par: ${contact.service_interest}</p>` : ''}
                        </div>
                        <p class="text-sm text-gray-400 mt-2">${new Date(contact.created_at).toLocaleDateString('fr-FR')}</p>
                    </div>
                    <div class="flex space-x-2">
                        ${!contact.is_processed ? `
                            <button onclick="adminPanel.processContact('${contact.id}')" 
                                    class="text-green-600 hover:text-green-800">
                                <i class="fas fa-check"></i>
                            </button>
                        ` : ''}
                        <button onclick="adminPanel.deleteContact('${contact.id}')" 
                                class="text-red-600 hover:text-red-800">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    renderStars(rating) {
        return Array.from({ length: 5 }, (_, i) => 
            `<i class="fas fa-star ${i < rating ? 'text-yellow-400' : 'text-gray-300'}"></i>`
        ).join('');
    }

    async approveTestimonial(id) {
        if (!confirm('Approuver ce témoignage ?')) return;

        try {
            const response = await fetch(`/api/testimonials/${id}/approve`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${this.token}`
                }
            });

            if (response.ok) {
                await this.loadTestimonials();
                this.loadDashboardData();
            }
        } catch (error) {
            console.error('Error approving testimonial:', error);
        }
    }

    async processContact(id) {
        if (!confirm('Marquer ce contact comme traité ?')) return;

        try {
            const response = await fetch(`/api/contacts/${id}/process`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${this.token}`
                }
            });

            if (response.ok) {
                await this.loadContacts();
                this.loadDashboardData();
            }
        } catch (error) {
            console.error('Error processing contact:', error);
        }
    }

    async deleteTestimonial(id) {
        if (!confirm('Supprimer ce témoignage ?')) return;

        try {
            const response = await fetch(`/api/testimonials/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${this.token}`
                }
            });

            if (response.ok) {
                await this.loadTestimonials();
                this.loadDashboardData();
            }
        } catch (error) {
            console.error('Error deleting testimonial:', error);
        }
    }

    async deleteContact(id) {
        if (!confirm('Supprimer ce contact ?')) return;

        try {
            const response = await fetch(`/api/contacts/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${this.token}`
                }
            });

            if (response.ok) {
                await this.loadContacts();
                this.loadDashboardData();
            }
        } catch (error) {
            console.error('Error deleting contact:', error);
        }
    }

    async deleteService(id) {
        if (!confirm('Supprimer ce service ?')) return;

        try {
            const response = await fetch(`/api/services/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${this.token}`
                }
            });

            if (response.ok) {
                await this.loadServices();
                this.loadDashboardData();
            }
        } catch (error) {
            console.error('Error deleting service:', error);
        }
    }
}

// Initialize the admin panel
const adminPanel = new AdminPanel();
