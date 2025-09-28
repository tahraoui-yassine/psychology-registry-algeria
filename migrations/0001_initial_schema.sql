-- سجل الأخصائيين النفسانيين الجزائري
-- Psychology Registry Algeria Database Schema

-- جدول الأخصائيين النفسانيين
CREATE TABLE IF NOT EXISTS psychologists (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    algeria_psych_id TEXT UNIQUE NOT NULL, -- رقم التعريف الجزائري (مثل: DZ-PSY-000001)
    
    -- المعلومات الشخصية
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    first_name_ar TEXT NOT NULL, -- الاسم بالعربية
    last_name_ar TEXT NOT NULL,  -- اللقب بالعربية
    email TEXT UNIQUE NOT NULL,
    phone TEXT,
    birth_date DATE,
    gender TEXT CHECK(gender IN ('male', 'female')) NOT NULL,
    
    -- العنوان
    address TEXT,
    city TEXT NOT NULL,
    wilaya TEXT NOT NULL, -- الولاية
    postal_code TEXT,
    
    -- المؤهلات الأكاديمية
    education_level TEXT NOT NULL, -- ليسانس، ماستر، دكتوراه
    university TEXT NOT NULL,
    graduation_year INTEGER,
    specialization TEXT NOT NULL, -- التخصص النفسي
    
    -- معلومات مهنية
    license_number TEXT UNIQUE, -- رقم الترخيص المهني
    license_date DATE,
    practice_type TEXT NOT NULL CHECK(practice_type IN ('private', 'public', 'academic', 'mixed')), -- نوع الممارسة
    workplace TEXT, -- مكان العمل
    position_title TEXT, -- المنصب الوظيفي
    
    -- معلومات التسجيل
    registration_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    status TEXT DEFAULT 'active' CHECK(status IN ('active', 'inactive', 'suspended')),
    verified BOOLEAN DEFAULT FALSE, -- تم التحقق من الهوية
    verification_date DATETIME,
    
    -- معلومات إضافية
    bio TEXT, -- نبذة شخصية
    languages TEXT, -- اللغات المتحدث بها (JSON array)
    website TEXT,
    linkedin_url TEXT,
    
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- جدول التخصصات النفسية
CREATE TABLE IF NOT EXISTS specializations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE NOT NULL,
    name_ar TEXT UNIQUE NOT NULL,
    description TEXT,
    description_ar TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- جدول ربط الأخصائيين بالتخصصات (علاقة many-to-many)
CREATE TABLE IF NOT EXISTS psychologist_specializations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    psychologist_id INTEGER NOT NULL,
    specialization_id INTEGER NOT NULL,
    proficiency_level TEXT CHECK(proficiency_level IN ('beginner', 'intermediate', 'advanced', 'expert')) DEFAULT 'intermediate',
    years_experience INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (psychologist_id) REFERENCES psychologists(id) ON DELETE CASCADE,
    FOREIGN KEY (specialization_id) REFERENCES specializations(id) ON DELETE CASCADE,
    UNIQUE(psychologist_id, specialization_id)
);

-- جدول المؤهلات والشهادات
CREATE TABLE IF NOT EXISTS certifications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    psychologist_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    title_ar TEXT NOT NULL,
    institution TEXT NOT NULL,
    institution_ar TEXT,
    issue_date DATE NOT NULL,
    expiry_date DATE,
    certificate_number TEXT,
    verified BOOLEAN DEFAULT FALSE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (psychologist_id) REFERENCES psychologists(id) ON DELETE CASCADE
);

-- جدول الخبرات المهنية
CREATE TABLE IF NOT EXISTS experiences (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    psychologist_id INTEGER NOT NULL,
    position TEXT NOT NULL,
    position_ar TEXT,
    organization TEXT NOT NULL,
    organization_ar TEXT,
    start_date DATE NOT NULL,
    end_date DATE, -- NULL if current position
    description TEXT,
    description_ar TEXT,
    city TEXT,
    wilaya TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (psychologist_id) REFERENCES psychologists(id) ON DELETE CASCADE
);

-- جدول المنشورات والأبحاث
CREATE TABLE IF NOT EXISTS publications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    psychologist_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    title_ar TEXT,
    journal TEXT,
    journal_ar TEXT,
    publication_date DATE,
    doi TEXT,
    abstract TEXT,
    abstract_ar TEXT,
    publication_type TEXT CHECK(publication_type IN ('journal', 'conference', 'book', 'chapter', 'thesis')) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (psychologist_id) REFERENCES psychologists(id) ON DELETE CASCADE
);

-- جدول جلسات البحث والاستعلام (لإحصائيات)
CREATE TABLE IF NOT EXISTS search_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    search_query TEXT,
    filter_criteria TEXT, -- JSON object with search filters
    result_count INTEGER,
    search_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    ip_address TEXT,
    user_agent TEXT
);

-- الفهارس للأداء الأفضل
CREATE INDEX IF NOT EXISTS idx_psychologists_algeria_psych_id ON psychologists(algeria_psych_id);
CREATE INDEX IF NOT EXISTS idx_psychologists_email ON psychologists(email);
CREATE INDEX IF NOT EXISTS idx_psychologists_license_number ON psychologists(license_number);
CREATE INDEX IF NOT EXISTS idx_psychologists_city ON psychologists(city);
CREATE INDEX IF NOT EXISTS idx_psychologists_wilaya ON psychologists(wilaya);
CREATE INDEX IF NOT EXISTS idx_psychologists_specialization ON psychologists(specialization);
CREATE INDEX IF NOT EXISTS idx_psychologists_status ON psychologists(status);
CREATE INDEX IF NOT EXISTS idx_psychologists_verified ON psychologists(verified);
CREATE INDEX IF NOT EXISTS idx_psychologist_specializations_psychologist_id ON psychologist_specializations(psychologist_id);
CREATE INDEX IF NOT EXISTS idx_certifications_psychologist_id ON certifications(psychologist_id);
CREATE INDEX IF NOT EXISTS idx_experiences_psychologist_id ON experiences(psychologist_id);
CREATE INDEX IF NOT EXISTS idx_publications_psychologist_id ON publications(psychologist_id);