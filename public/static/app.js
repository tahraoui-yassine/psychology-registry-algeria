// JavaScript للموقع الرئيسي - سجل الأخصائيين النفسانيين الجزائري
// Main JavaScript for Psychology Registry Algeria

document.addEventListener('DOMContentLoaded', function() {
    // عناصر DOM
    const searchBtn = document.getElementById('searchBtn');
    const registerBtn = document.getElementById('registerBtn');
    const searchModal = document.getElementById('searchModal');
    const registerModal = document.getElementById('registerModal');
    const closeSearchModal = document.getElementById('closeSearchModal');
    const closeRegisterModal = document.getElementById('closeRegisterModal');
    const searchForm = document.getElementById('searchForm');
    const registerForm = document.getElementById('registerForm');
    
    // تحميل الإحصائيات عند تحميل الصفحة
    loadStats();
    
    // معالجات الأحداث للنوافذ المنبثقة
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            searchModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        });
    }
    
    if (registerBtn) {
        registerBtn.addEventListener('click', () => {
            registerModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        });
    }
    
    if (closeSearchModal) {
        closeSearchModal.addEventListener('click', closeSearchModalFn);
    }
    
    if (closeRegisterModal) {
        closeRegisterModal.addEventListener('click', closeRegisterModalFn);
    }
    
    // إغلاق النوافذ المنبثقة عند النقر خارجها
    window.addEventListener('click', (e) => {
        if (e.target === searchModal) {
            closeSearchModalFn();
        }
        if (e.target === registerModal) {
            closeRegisterModalFn();
        }
    });
    
    // معالج نموذج البحث
    if (searchForm) {
        searchForm.addEventListener('submit', handleSearch);
    }
    
    // معالج نموذج التسجيل
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegistration);
    }
    
    // دوال إغلاق النوافذ المنبثقة
    function closeSearchModalFn() {
        searchModal.classList.add('hidden');
        document.body.style.overflow = 'auto';
        // إخفاء نتائج البحث
        document.getElementById('searchResults').classList.add('hidden');
    }
    
    function closeRegisterModalFn() {
        registerModal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
    
    // تحميل الإحصائيات من API
    async function loadStats() {
        try {
            const response = await fetch('/api/stats');
            if (response.ok) {
                const stats = await response.json();
                
                // تحديث الأرقام في الصفحة
                const totalElement = document.getElementById('totalPsychologists');
                const verifiedElement = document.getElementById('verifiedPsychologists');
                const specializationsElement = document.getElementById('totalSpecializations');
                
                if (totalElement) {
                    animateNumber(totalElement, stats.total || 0);
                }
                if (verifiedElement) {
                    animateNumber(verifiedElement, stats.verified || 0);
                }
                if (specializationsElement) {
                    animateNumber(specializationsElement, stats.specializations || 8);
                }
            }
        } catch (error) {
            console.error('خطأ في تحميل الإحصائيات:', error);
        }
    }
    
    // دالة تحريك الأرقام
    function animateNumber(element, targetNumber) {
        const duration = 2000; // 2 ثانية
        const start = 0;
        const increment = targetNumber / (duration / 50);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= targetNumber) {
                current = targetNumber;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current).toLocaleString('ar-DZ');
        }, 50);
    }
    
    // معالج البحث
    async function handleSearch(e) {
        e.preventDefault();
        
        const searchName = document.getElementById('searchName').value;
        const searchWilaya = document.getElementById('searchWilaya').value;
        const searchSpecialization = document.getElementById('searchSpecialization').value;
        const verifiedOnly = document.getElementById('verifiedOnly').checked;
        
        // إظهار مؤشر التحميل
        const resultsContainer = document.getElementById('resultsContainer');
        const searchResults = document.getElementById('searchResults');
        
        resultsContainer.innerHTML = '<div class="text-center py-8"><i class="fas fa-spinner fa-spin text-2xl text-blue-600"></i><p class="mt-2 text-gray-600">جاري البحث...</p></div>';
        searchResults.classList.remove('hidden');
        
        try {
            // بناء رابط البحث
            const searchParams = new URLSearchParams();
            if (searchName) searchParams.append('name', searchName);
            if (searchWilaya) searchParams.append('wilaya', searchWilaya);
            if (searchSpecialization) searchParams.append('specialization', searchSpecialization);
            if (verifiedOnly) searchParams.append('verified', 'true');
            
            const response = await fetch(`/api/psychologists?${searchParams.toString()}`);
            
            if (response.ok) {
                const data = await response.json();
                displaySearchResults(data.psychologists || []);
            } else {
                throw new Error('خطأ في البحث');
            }
        } catch (error) {
            console.error('خطأ في البحث:', error);
            resultsContainer.innerHTML = `
                <div class="text-center py-8 text-red-600">
                    <i class="fas fa-exclamation-triangle text-2xl mb-2"></i>
                    <p>حدث خطأ أثناء البحث. يرجى المحاولة مرة أخرى.</p>
                </div>
            `;
        }
    }
    
    // عرض نتائج البحث
    function displaySearchResults(psychologists) {
        const resultsContainer = document.getElementById('resultsContainer');
        
        if (psychologists.length === 0) {
            resultsContainer.innerHTML = `
                <div class="text-center py-8 text-gray-600">
                    <i class="fas fa-search text-3xl mb-4"></i>
                    <p class="text-lg">لم يتم العثور على أي نتائج تطابق معايير البحث</p>
                    <p class="text-sm mt-2">جرب تغيير معايير البحث أو اتركها فارغة للبحث العام</p>
                </div>
            `;
            return;
        }
        
        resultsContainer.innerHTML = psychologists.map(psychologist => `
            <div class="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300">
                <div class="flex items-start justify-between mb-4">
                    <div class="flex-1">
                        <div class="flex items-center mb-2">
                            <h4 class="text-lg font-semibold text-gray-800">${psychologist.first_name_ar || psychologist.first_name} ${psychologist.last_name_ar || psychologist.last_name}</h4>
                            ${psychologist.verified ? '<i class="fas fa-check-circle text-green-500 text-sm mr-2" title="معتمد"></i>' : '<i class="fas fa-clock text-yellow-500 text-sm mr-2" title="قيد المراجعة"></i>'}
                        </div>
                        <p class="text-sm text-gray-600 mb-1">
                            <i class="fas fa-id-card text-blue-500 ml-1"></i>
                            ${psychologist.algeria_psych_id}
                        </p>
                        <p class="text-sm text-gray-600 mb-1">
                            <i class="fas fa-map-marker-alt text-red-500 ml-1"></i>
                            ${psychologist.city}, ${psychologist.wilaya}
                        </p>
                        <p class="text-sm text-gray-600 mb-3">
                            <i class="fas fa-brain text-purple-500 ml-1"></i>
                            ${psychologist.specialization}
                        </p>
                    </div>
                </div>
                
                <div class="border-t border-gray-100 pt-3">
                    <div class="flex items-center justify-between">
                        <div class="text-sm text-gray-500">
                            <span class="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                                ${psychologist.education_level}
                            </span>
                            <span class="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs mr-2">
                                ${getPracticeTypeText(psychologist.practice_type)}
                            </span>
                        </div>
                        <button class="text-blue-600 hover:text-blue-800 text-sm font-medium" onclick="viewProfile('${psychologist.algeria_psych_id}')">
                            عرض الملف الكامل
                        </button>
                    </div>
                </div>
                
                ${psychologist.bio ? `
                    <div class="mt-3 pt-3 border-t border-gray-100">
                        <p class="text-sm text-gray-700 leading-relaxed">${psychologist.bio.substring(0, 150)}${psychologist.bio.length > 150 ? '...' : ''}</p>
                    </div>
                ` : ''}
            </div>
        `).join('');
    }
    
    // ترجمة نوع الممارسة
    function getPracticeTypeText(practiceType) {
        const types = {
            'private': 'خاص',
            'public': 'عمومي',
            'academic': 'أكاديمي',
            'mixed': 'مختلط'
        };
        return types[practiceType] || practiceType;
    }
    
    // معالج تسجيل أخصائي جديد
    async function handleRegistration(e) {
        e.preventDefault();
        
        const formData = new FormData(registerForm);
        const submitButton = registerForm.querySelector('button[type=\"submit\"]');
        const originalButtonText = submitButton.innerHTML;
        
        // تعطيل الزر وإظهار مؤشر التحميل
        submitButton.disabled = true;
        submitButton.innerHTML = '<i class=\"fas fa-spinner fa-spin ml-2\"></i> جاري التسجيل...';
        
        try {
            // جمع بيانات النموذج
            const registrationData = {
                firstName: document.getElementById('firstName').value,
                lastName: document.getElementById('lastName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                city: document.getElementById('city').value,
                wilaya: document.getElementById('wilaya').value,
                educationLevel: document.getElementById('educationLevel').value,
                university: document.getElementById('university').value,
                graduationYear: document.getElementById('graduationYear').value,
                specialization: document.getElementById('specialization').value,
                practiceType: document.getElementById('practiceType').value,
                bio: document.getElementById('bio').value
            };
            
            const response = await fetch('/api/psychologists', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(registrationData)
            });
            
            if (response.ok) {
                const result = await response.json();
                
                // إظهار رسالة نجاح
                showNotification('تم تقديم طلب التسجيل بنجاح!', `رقم التعريف الخاص بك: ${result.algeriaId}\\n${result.message}`, 'success');
                
                // إعادة تعيين النموذج وإغلاق النافذة المنبثقة
                registerForm.reset();
                closeRegisterModalFn();
                
                // تحديث الإحصائيات
                setTimeout(loadStats, 1000);
                
            } else {
                const errorData = await response.json();
                throw new Error(errorData.error || 'حدث خطأ أثناء التسجيل');
            }
            
        } catch (error) {
            console.error('خطأ في التسجيل:', error);
            showNotification('خطأ في التسجيل', error.message, 'error');
        } finally {
            // إعادة تفعيل الزر
            submitButton.disabled = false;
            submitButton.innerHTML = originalButtonText;
        }
    }
    
    // دالة لإظهار الإشعارات
    function showNotification(title, message, type = 'info') {
        // إنشاء عنصر الإشعار
        const notification = document.createElement('div');
        notification.className = `fixed top-4 left-1/2 transform -translate-x-1/2 z-50 max-w-md w-full mx-4`;
        
        const bgColor = type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : 'bg-blue-500';
        const icon = type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-triangle' : 'fa-info-circle';
        
        notification.innerHTML = `
            <div class="${bgColor} text-white p-4 rounded-lg shadow-lg">
                <div class="flex items-start">
                    <i class="fas ${icon} text-xl mt-1 ml-3"></i>
                    <div class="flex-1">
                        <h4 class="font-semibold text-lg mb-1">${title}</h4>
                        <p class="text-sm opacity-90" style="white-space: pre-line;">${message}</p>
                    </div>
                    <button class="text-white opacity-70 hover:opacity-100 text-xl" onclick="this.parentElement.parentElement.parentElement.remove()">×</button>
                </div>
            </div>
        `;
        
        // إضافة الإشعار للصفحة
        document.body.appendChild(notification);
        
        // إزالة الإشعار تلقائياً بعد 8 ثوانٍ
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 8000);
    }
    
    // دالة لعرض الملف الشخصي الكامل
    window.viewProfile = function(algeriaId) {
        // في النسخة المُحدثة، يمكن إنشاء نافذة منبثقة أو صفحة منفصلة لعرض الملف الكامل
        showNotification('قريباً', `سيتم إضافة صفحة تفصيلية للملف الشخصي\\nرقم التعريف: ${algeriaId}`, 'info');
    }
    
    // معالج الضغط على مفتاح Escape لإغلاق النوافذ المنبثقة
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (!searchModal.classList.contains('hidden')) {
                closeSearchModalFn();
            }
            if (!registerModal.classList.contains('hidden')) {
                closeRegisterModalFn();
            }
        }
    });
});

// دوال مساعدة إضافية
function formatDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-DZ');
}

// تحسينات لتجربة المستخدم
document.addEventListener('DOMContentLoaded', function() {
    // تأثير hover للبطاقات
    const cards = document.querySelectorAll('.hover\\:shadow-lg');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // تحسين تجربة النماذج
    const inputs = document.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('ring-2', 'ring-blue-500');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('ring-2', 'ring-blue-500');
        });
    });
});