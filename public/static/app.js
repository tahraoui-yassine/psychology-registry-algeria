// Psychology Registry Algeria - Frontend JavaScript
// سجل الأخصائيين النفسانيين الجزائري

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const searchBtn = document.getElementById('searchBtn');
    const registerBtn = document.getElementById('registerBtn');
    const searchModal = document.getElementById('searchModal');
    const registerModal = document.getElementById('registerModal');
    const closeSearchModal = document.getElementById('closeSearchModal');
    const closeRegisterModal = document.getElementById('closeRegisterModal');
    const searchForm = document.getElementById('searchForm');
    const registerForm = document.getElementById('registerForm');

    // Load initial stats
    loadStats();

    // Modal controls
    searchBtn.addEventListener('click', () => {
        searchModal.classList.remove('hidden');
    });

    registerBtn.addEventListener('click', () => {
        registerModal.classList.remove('hidden');
    });

    closeSearchModal.addEventListener('click', () => {
        searchModal.classList.add('hidden');
    });

    closeRegisterModal.addEventListener('click', () => {
        registerModal.classList.add('hidden');
    });

    // Close modal when clicking outside
    searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) {
            searchModal.classList.add('hidden');
        }
    });

    registerModal.addEventListener('click', (e) => {
        if (e.target === registerModal) {
            registerModal.classList.add('hidden');
        }
    });

    // Search form submission
    searchForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        await performSearch();
    });

    // Registration form submission
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        await submitRegistration();
    });

    async function loadStats() {
        try {
            const response = await fetch('/api/stats');
            const stats = await response.json();
            
            document.getElementById('totalPsychologists').textContent = stats.total;
            document.getElementById('verifiedPsychologists').textContent = stats.verified;
            document.getElementById('totalSpecializations').textContent = stats.specializations;
        } catch (error) {
            console.error('Error loading stats:', error);
        }
    }

    async function performSearch() {
        const formData = new FormData(searchForm);
        const params = new URLSearchParams();

        const name = document.getElementById('searchName').value;
        const wilaya = document.getElementById('searchWilaya').value;
        const specialization = document.getElementById('searchSpecialization').value;
        const verifiedOnly = document.getElementById('verifiedOnly').checked;

        if (name) params.append('name', name);
        if (wilaya) params.append('wilaya', wilaya);
        if (specialization) params.append('specialization', specialization);
        if (verifiedOnly) params.append('verified', 'true');

        try {
            const response = await fetch(`/api/psychologists?${params.toString()}`);
            const data = await response.json();
            
            displaySearchResults(data.psychologists);
        } catch (error) {
            console.error('Search error:', error);
            showNotification('خطأ في البحث، يرجى المحاولة مرة أخرى', 'error');
        }
    }

    function displaySearchResults(psychologists) {
        const resultsContainer = document.getElementById('resultsContainer');
        const searchResults = document.getElementById('searchResults');

        if (!psychologists || psychologists.length === 0) {
            resultsContainer.innerHTML = `
                <div class="text-center py-8 text-gray-500">
                    <p>لم يتم العثور على نتائج مطابقة لبحثك</p>
                    <p class="text-sm mt-2">جرب تغيير معايير البحث</p>
                </div>
            `;
        } else {
            resultsContainer.innerHTML = psychologists.map(psychologist => `
                <div class="bg-gray-50 p-4 rounded-lg">
                    <div class="flex justify-between items-start mb-2">
                        <div>
                            <h5 class="font-semibold text-lg text-gray-800">
                                ${psychologist.first_name_ar} ${psychologist.last_name_ar}
                            </h5>
                            <p class="text-sm text-gray-600">${psychologist.first_name} ${psychologist.last_name}</p>
                        </div>
                        <div class="flex items-center gap-2">
                            <span class="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                                ${psychologist.algeria_psych_id}
                            </span>
                            ${psychologist.verified ? 
                                '<span class="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">معتمد ✓</span>' : 
                                '<span class="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">في انتظار التحقق</span>'
                            }
                        </div>
                    </div>
                    <div class="grid md:grid-cols-2 gap-2 text-sm text-gray-600 mb-2">
                        <p><strong>التخصص:</strong> ${psychologist.specialization}</p>
                        <p><strong>المنطقة:</strong> ${psychologist.city}، ${psychologist.wilaya}</p>
                        <p><strong>المستوى:</strong> ${psychologist.education_level}</p>
                        <p><strong>نوع الممارسة:</strong> ${translatePracticeType(psychologist.practice_type)}</p>
                    </div>
                    ${psychologist.bio ? `
                        <p class="text-sm text-gray-700 bg-white p-3 rounded border-r-4 border-blue-500">
                            ${psychologist.bio}
                        </p>
                    ` : ''}
                    ${psychologist.email ? `
                        <div class="mt-3 pt-3 border-t">
                            <p class="text-sm text-gray-600">
                                <strong>للتواصل:</strong> 
                                <a href="mailto:${psychologist.email}" class="text-blue-600 hover:underline">
                                    ${psychologist.email}
                                </a>
                                ${psychologist.phone ? ` | ${psychologist.phone}` : ''}
                            </p>
                        </div>
                    ` : ''}
                </div>
            `).join('');
        }

        searchResults.classList.remove('hidden');
    }

    async function submitRegistration() {
        const formData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            wilaya: document.getElementById('wilaya').value,
            city: document.getElementById('city').value,
            educationLevel: document.getElementById('educationLevel').value,
            university: document.getElementById('university').value,
            specialization: document.getElementById('specialization').value,
            graduationYear: document.getElementById('graduationYear').value,
            practiceType: document.getElementById('practiceType').value,
            bio: document.getElementById('bio').value
        };

        try {
            const response = await fetch('/api/psychologists', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (response.ok) {
                showNotification(`تم تقديم طلبك بنجاح! رقم التعريف المؤقت: ${result.algeriaId}`, 'success');
                registerModal.classList.add('hidden');
                registerForm.reset();
                loadStats(); // Refresh stats
            } else {
                showNotification(result.error || 'حدث خطأ في التسجيل', 'error');
            }
        } catch (error) {
            console.error('Registration error:', error);
            showNotification('خطأ في التسجيل، يرجى المحاولة مرة أخرى', 'error');
        }
    }

    function translatePracticeType(type) {
        const translations = {
            'private': 'خاص',
            'public': 'عمومي',
            'academic': 'أكاديمي',
            'mixed': 'مختلط'
        };
        return translations[type] || type;
    }

    function showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm ${
            type === 'success' ? 'bg-green-500 text-white' :
            type === 'error' ? 'bg-red-500 text-white' :
            'bg-blue-500 text-white'
        }`;
        notification.style.transform = 'translateX(400px)';
        notification.style.transition = 'transform 0.3s ease-in-out';
        
        notification.innerHTML = `
            <div class="flex justify-between items-center">
                <p>${message}</p>
                <button onclick="this.parentElement.parentElement.remove()" class="ml-2 text-white hover:text-gray-200">
                    ✕
                </button>
            </div>
        `;

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, 300);
        }, 5000);
    }

    // Add some smooth animations on page load
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.bg-white').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
});