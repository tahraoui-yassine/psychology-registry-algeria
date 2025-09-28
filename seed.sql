-- بيانات تجريبية لسجل الأخصائيين النفسانيين الجزائري
-- Sample data for Psychology Registry Algeria

-- إدراج التخصصات النفسية
INSERT OR IGNORE INTO specializations (name, name_ar, description, description_ar) VALUES 
('Clinical Psychology', 'علم النفس العيادي', 'Diagnosis and treatment of mental health disorders', 'تشخيص وعلاج اضطرابات الصحة النفسية'),
('Educational Psychology', 'علم النفس التربوي', 'Psychology in educational settings', 'علم النفس في البيئات التعليمية'),
('Social Psychology', 'علم النفس الاجتماعي', 'Study of social behavior and group dynamics', 'دراسة السلوك الاجتماعي وديناميات الجماعة'),
('Developmental Psychology', 'علم النفس النمائي', 'Study of psychological development across lifespan', 'دراسة النمو النفسي عبر مراحل الحياة'),
('Cognitive Psychology', 'علم النفس المعرفي', 'Study of mental processes and cognition', 'دراسة العمليات العقلية والإدراك'),
('Forensic Psychology', 'علم النفس الجنائي', 'Application of psychology in legal contexts', 'تطبيق علم النفس في السياقات القانونية'),
('Health Psychology', 'علم النفس الصحي', 'Psychology of health and illness behavior', 'علم النفس للصحة وسلوك المرض'),
('Neuropsychology', 'علم النفس العصبي', 'Study of brain-behavior relationships', 'دراسة العلاقات بين الدماغ والسلوك');

-- إدراج أخصائيين نفسانيين تجريبيين
INSERT OR IGNORE INTO psychologists (
    algeria_psych_id, first_name, last_name, first_name_ar, last_name_ar, 
    email, phone, birth_date, gender, city, wilaya, 
    education_level, university, graduation_year, specialization,
    license_number, license_date, practice_type, workplace, position_title,
    status, verified, bio, languages
) VALUES 
(
    'DZ-PSY-000001', 'Amina', 'Benaissa', 'أمينة', 'بن عيسى',
    'amina.benaissa@email.dz', '+213555123456', '1985-03-15', 'female', 'الجزائر', 'الجزائر',
    'دكتوراه', 'جامعة الجزائر 2', 2012, 'علم النفس العيادي',
    'PSY-ALG-2015-001', '2015-06-01', 'mixed', 'مستشفى مصطفى باشا الجامعي', 'رئيسة قسم علم النفس',
    'active', TRUE, 'أخصائية نفسانية عيادية متخصصة في اضطرابات القلق والاكتئاب مع خبرة 12 سنة في المجال.', '["العربية", "الفرنسية", "الإنجليزية"]'
),
(
    'DZ-PSY-000002', 'Mohamed', 'Cherif', 'محمد', 'شريف',
    'mohamed.cherif@email.dz', '+213661234567', '1980-08-22', 'male', 'وهران', 'وهران',
    'ماستر', 'جامعة وهران 2', 2008, 'علم النفس التربوي',
    'PSY-ORA-2010-002', '2010-09-01', 'public', 'مديرية التربية لولاية وهران', 'مستشار نفسي تربوي',
    'active', TRUE, 'مختص في صعوبات التعلم والتوجيه المدرسي والمهني للطلاب.', '["العربية", "الفرنسية"]'
),
(
    'DZ-PSY-000003', 'Fatima', 'Khelifi', 'فاطمة', 'خليفي',
    'fatima.khelifi@email.dz', '+213777345678', '1987-12-10', 'female', 'قسنطينة', 'قسنطينة',
    'ماستر', 'جامعة الأمير عبد القادر للعلوم الإسلامية', 2013, 'علم النفس الاجتماعي',
    'PSY-CON-2016-003', '2016-01-15', 'private', 'عيادة خاصة للاستشارات النفسية', 'أخصائية نفسانية',
    'active', TRUE, 'متخصصة في العلاج الأسري والاستشارات الزوجية والنمو النفسي للأطفال.', '["العربية", "الفرنسية"]'
),
(
    'DZ-PSY-000004', 'Karim', 'Boudiaf', 'كريم', 'بوضياف',
    'karim.boudiaf@email.dz', '+213551987654', '1982-05-18', 'male', 'عنابة', 'عنابة',
    'دكتوراه', 'جامعة باجي مختار عنابة', 2015, 'علم النفس المعرفي',
    'PSY-ANN-2017-004', '2017-03-20', 'academic', 'جامعة باجي مختار عنابة', 'أستاذ محاضر',
    'active', TRUE, 'باحث في علم النفس المعرفي والذكاء الاصطناعي مع التركيز على التعلم والذاكرة.', '["العربية", "الإنجليزية", "الفرنسية"]'
),
(
    'DZ-PSY-000005', 'Aicha', 'Hamdi', 'عائشة', 'حمدي',
    'aicha.hamdi@email.dz', '+213662456789', '1989-11-03', 'female', 'سطيف', 'سطيف',
    'ليسانس', 'جامعة فرحات عباس سطيف 1', 2014, 'علم النفس النمائي',
    'PSY-SET-2018-005', '2018-07-12', 'public', 'مركز الطفولة المسعفة', 'أخصائية نفسانية للأطفال',
    'active', FALSE, 'تعمل مع الأطفال ذوي الاحتياجات الخاصة والأطفال في وضعيات صعبة.', '["العربية", "الأمازيغية"]'
);

-- ربط الأخصائيين بالتخصصات
INSERT OR IGNORE INTO psychologist_specializations (psychologist_id, specialization_id, proficiency_level, years_experience) VALUES 
(1, 1, 'expert', 12), -- أمينة - علم النفس العيادي
(1, 7, 'advanced', 8), -- أمينة - علم النفس الصحي
(2, 2, 'expert', 15), -- محمد - علم النفس التربوي
(2, 5, 'intermediate', 5), -- محمد - علم النفس المعرفي
(3, 3, 'advanced', 10), -- فاطمة - علم النفس الاجتماعي
(3, 4, 'advanced', 8), -- فاطمة - علم النفس النمائي
(4, 5, 'expert', 10), -- كريم - علم النفس المعرفي
(4, 8, 'intermediate', 6), -- كريم - علم النفس العصبي
(5, 4, 'intermediate', 7); -- عائشة - علم النفس النمائي

-- إدراج شهادات ومؤهلات
INSERT OR IGNORE INTO certifications (psychologist_id, title, title_ar, institution, issue_date, verified) VALUES 
(1, 'Certificate in Cognitive Behavioral Therapy', 'شهادة في العلاج المعرفي السلوكي', 'المعهد الوطني للصحة النفسية', '2016-09-15', TRUE),
(2, 'Educational Psychology Specialist', 'اختصاصي في علم النفس التربوي', 'وزارة التربية الوطنية', '2011-06-30', TRUE),
(3, 'Family Therapy Certificate', 'شهادة العلاج الأسري', 'الجمعية الجزائرية لعلم النفس', '2017-04-20', TRUE),
(4, 'Research Methods in Psychology', 'طرق البحث في علم النفس', 'الجامعة الافتراضية الجزائرية', '2018-12-10', FALSE);

-- إدراج خبرات مهنية
INSERT OR IGNORE INTO experiences (psychologist_id, position, position_ar, organization, organization_ar, start_date, end_date, city, wilaya) VALUES 
(1, 'Clinical Psychologist', 'أخصائية نفسانية عيادية', 'Hospital Mustapha Bacha', 'مستشفى مصطفى باشا', '2015-07-01', NULL, 'الجزائر', 'الجزائر'),
(1, 'Psychology Intern', 'متدربة في علم النفس', 'CHU Beni Messous', 'المستشفى الجامعي بني مسوس', '2012-01-15', '2015-06-30', 'الجزائر', 'الجزائر'),
(2, 'School Counselor', 'مستشار نفسي مدرسي', 'Education Directorate Oran', 'مديرية التربية وهران', '2010-10-01', NULL, 'وهران', 'وهران'),
(3, 'Private Practice', 'عيادة خاصة', 'Khelifi Psychology Clinic', 'عيادة خليفي للاستشارات النفسية', '2016-02-01', NULL, 'قسنطينة', 'قسنطينة'),
(4, 'Lecturer', 'أستاذ محاضر', 'Badji Mokhtar University', 'جامعة باجي مختار', '2017-09-01', NULL, 'عنابة', 'عنابة');

-- إدراج منشورات وأبحاث
INSERT OR IGNORE INTO publications (psychologist_id, title, title_ar, journal, publication_date, publication_type) VALUES 
(1, 'Anxiety Disorders in Algerian Youth: A Clinical Study', 'اضطرابات القلق لدى الشباب الجزائري: دراسة عيادية', 'المجلة الجزائرية لعلم النفس', '2019-06-15', 'journal'),
(4, 'Cognitive Processes in Bilingual Students', 'العمليات المعرفية لدى الطلاب ثنائيي اللغة', 'مجلة العلوم النفسية والتربوية', '2020-03-20', 'journal'),
(2, 'Learning Difficulties in Primary Education', 'صعوبات التعلم في التعليم الابتدائي', 'مؤتمر التربية الحديثة', '2018-11-10', 'conference');