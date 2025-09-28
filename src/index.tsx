import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-workers'

type Bindings = {
  DB: D1Database
}

const app = new Hono<{ Bindings: Bindings }>()

// Enable CORS for API routes
app.use('/api/*', cors())

// Serve static files
app.use('/static/*', serveStatic({ root: './public' }))

// Main page - Psychology Registry Algeria
app.get('/', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="ar" dir="rtl">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>سجل الأخصائيين النفسانيين الجزائري - Psychology Registry Algeria</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <link href="/static/styles.css" rel="stylesheet">
        <meta name="description" content="المنصة الرسمية للتعريف الأكاديمي والمهني للأخصائيين النفسانيين في الجزائر">
        <meta name="keywords" content="أخصائي نفساني, علم النفس, الجزائر, سجل مهني, رقم تعريف">
    </head>
    <body class="bg-gray-100">
        <div class="hero-section bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-20">
            <div class="container mx-auto px-6 text-center">
                <div class="flex justify-center mb-8">
                    <div class="w-20 h-20 bg-blue-200 rounded-full flex items-center justify-center">
                        <i class="fas fa-user-md text-4xl text-blue-800"></i>
                    </div>
                </div>
                <h1 class="text-5xl font-bold mb-6">سجل الأخصائيين النفسانيين الجزائري</h1>
                <h2 class="text-2xl mb-4 text-blue-200">Psychology Registry Algeria</h2>
                <p class="text-xl mb-8 max-w-3xl mx-auto text-blue-100">
                    المنصة الرسمية للتعريف الأكاديمي والمهني للأخصائيين النفسانيين في الجزائر
                </p>
                <div class="flex flex-col sm:flex-row gap-4 justify-center">
                    <button id="searchBtn" class="bg-white text-blue-800 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                        <i class="fas fa-search mr-2"></i> البحث عن أخصائي
                    </button>
                    <button id="registerBtn" class="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-800 transition-colors">
                        <i class="fas fa-user-plus mr-2"></i> تسجيل جديد
                    </button>
                </div>
            </div>
        </div>

        <div class="py-16 bg-gray-50">
            <div class="container mx-auto px-6">
                <h2 class="text-3xl font-bold text-center mb-12 text-gray-800">ميزات المنصة</h2>
                <div class="grid md:grid-cols-3 gap-8">
                    <div class="bg-white p-8 rounded-lg shadow-lg text-center">
                        <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i class="fas fa-id-card text-2xl text-blue-600"></i>
                        </div>
                        <h3 class="text-xl font-semibold mb-4 text-gray-800">رقم تعريف فريد</h3>
                        <p class="text-gray-600">كل أخصائي يحصل على رقم تعريف جزائري فريد (DZ-PSY-XXXXXX) معترف به رسمياً</p>
                    </div>
                    <div class="bg-white p-8 rounded-lg shadow-lg text-center">
                        <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i class="fas fa-check-circle text-2xl text-green-600"></i>
                        </div>
                        <h3 class="text-xl font-semibold mb-4 text-gray-800">التحقق من الهوية</h3>
                        <p class="text-gray-600">نظام موثوق للتحقق من صحة المؤهلات والتراخيص المهنية للأخصائيين</p>
                    </div>
                    <div class="bg-white p-8 rounded-lg shadow-lg text-center">
                        <div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i class="fas fa-search text-2xl text-purple-600"></i>
                        </div>
                        <h3 class="text-xl font-semibold mb-4 text-gray-800">البحث المتقدم</h3>
                        <p class="text-gray-600">إمكانية البحث عن الأخصائيين حسب التخصص والمنطقة والخبرة</p>
                    </div>
                </div>
            </div>
        </div>

        <div class="py-16 bg-white">
            <div class="container mx-auto px-6">
                <h2 class="text-3xl font-bold text-center mb-12 text-gray-800">إحصائيات السجل</h2>
                <div class="grid md:grid-cols-4 gap-6">
                    <div class="text-center">
                        <div class="text-4xl font-bold text-blue-600 mb-2" id="totalPsychologists">0</div>
                        <p class="text-gray-600">أخصائي مسجل</p>
                    </div>
                    <div class="text-center">
                        <div class="text-4xl font-bold text-green-600 mb-2" id="verifiedPsychologists">0</div>
                        <p class="text-gray-600">معتمد ومُحقق</p>
                    </div>
                    <div class="text-center">
                        <div class="text-4xl font-bold text-purple-600 mb-2">48</div>
                        <p class="text-gray-600">ولاية مغطاة</p>
                    </div>
                    <div class="text-center">
                        <div class="text-4xl font-bold text-orange-600 mb-2" id="totalSpecializations">8</div>
                        <p class="text-gray-600">تخصص متاح</p>
                    </div>
                </div>
            </div>
        </div>

        <footer class="bg-gray-800 text-white py-8">
            <div class="container mx-auto px-6 text-center">
                <p class="mb-4">&copy; 2024 سجل الأخصائيين النفسانيين الجزائري. جميع الحقوق محفوظة.</p>
                <p class="text-gray-400 text-sm">Psychology Registry Algeria - Professional Registry for Psychologists</p>
            </div>
        </footer>

        <!-- Search Modal -->
        <div id="searchModal" class="hidden fixed inset-0 bg-black bg-opacity-50 z-50">
            <div class="flex items-center justify-center min-h-screen p-4">
                <div class="bg-white rounded-lg max-w-2xl w-full max-h-90vh overflow-y-auto">
                    <div class="p-6 border-b">
                        <div class="flex justify-between items-center">
                            <h3 class="text-xl font-semibold text-gray-800">البحث عن أخصائي نفساني</h3>
                            <button id="closeSearchModal" class="text-gray-500 hover:text-gray-700 text-2xl">×</button>
                        </div>
                    </div>
                    <div class="p-6">
                        <form id="searchForm" class="space-y-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">الاسم أو رقم التعريف</label>
                                <input type="text" id="searchName" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="مثال: أمينة بن عيسى أو DZ-PSY-000001">
                            </div>
                            <div class="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">الولاية</label>
                                    <select id="searchWilaya" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                        <option value="">جميع الولايات</option>
                                        <option value="الجزائر">الجزائر</option>
                                        <option value="وهران">وهران</option>
                                        <option value="قسنطينة">قسنطينة</option>
                                        <option value="عنابة">عنابة</option>
                                        <option value="سطيف">سطيف</option>
                                    </select>
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">التخصص</label>
                                    <select id="searchSpecialization" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                        <option value="">جميع التخصصات</option>
                                        <option value="علم النفس العيادي">علم النفس العيادي</option>
                                        <option value="علم النفس التربوي">علم النفس التربوي</option>
                                        <option value="علم النفس الاجتماعي">علم النفس الاجتماعي</option>
                                        <option value="علم النفس النمائي">علم النفس النمائي</option>
                                    </select>
                                </div>
                            </div>
                            <div class="flex items-center">
                                <input type="checkbox" id="verifiedOnly" class="ml-2">
                                <label for="verifiedOnly" class="text-sm text-gray-700">المعتمدون فقط</label>
                            </div>
                            <button type="submit" class="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                                <i class="fas fa-search mr-2"></i> بحث
                            </button>
                        </form>
                        <div id="searchResults" class="mt-6 hidden">
                            <h4 class="font-semibold mb-4">نتائج البحث:</h4>
                            <div id="resultsContainer" class="space-y-4"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Registration Modal -->
        <div id="registerModal" class="hidden fixed inset-0 bg-black bg-opacity-50 z-50">
            <div class="flex items-center justify-center min-h-screen p-4">
                <div class="bg-white rounded-lg max-w-4xl w-full max-h-90vh overflow-y-auto">
                    <div class="p-6 border-b">
                        <div class="flex justify-between items-center">
                            <h3 class="text-xl font-semibold text-gray-800">تسجيل أخصائي نفساني جديد</h3>
                            <button id="closeRegisterModal" class="text-gray-500 hover:text-gray-700 text-2xl">×</button>
                        </div>
                    </div>
                    <div class="p-6">
                        <div class="mb-6 p-4 bg-blue-50 rounded-lg">
                            <p class="text-sm text-blue-800">
                                <strong>ملاحظة:</strong> هذا نموذج تجريبي. في النسخة المُنتجة، سيتم التحقق من جميع المعلومات والمؤهلات قبل الموافقة على التسجيل.
                            </p>
                        </div>
                        <form id="registerForm" class="space-y-6">
                            <div class="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">الاسم</label>
                                    <input type="text" id="firstName" required class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="الاسم الأول">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">اللقب</label>
                                    <input type="text" id="lastName" required class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="اللقب">
                                </div>
                            </div>
                            <div class="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">البريد الإلكتروني</label>
                                    <input type="email" id="email" required class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="example@email.dz">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">رقم الهاتف</label>
                                    <input type="tel" id="phone" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="+213XXXXXXXXX">
                                </div>
                            </div>
                            <div class="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">الولاية</label>
                                    <select id="wilaya" required class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                        <option value="">اختر الولاية</option>
                                        <option value="الجزائر">الجزائر</option>
                                        <option value="وهران">وهران</option>
                                        <option value="قسنطينة">قسنطينة</option>
                                        <option value="عنابة">عنابة</option>
                                        <option value="سطيف">سطيف</option>
                                    </select>
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">المدينة</label>
                                    <input type="text" id="city" required class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="اسم المدينة">
                                </div>
                            </div>
                            <div class="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">المستوى التعليمي</label>
                                    <select id="educationLevel" required class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                        <option value="">اختر المستوى</option>
                                        <option value="ليسانس">ليسانس</option>
                                        <option value="ماستر">ماستر</option>
                                        <option value="دكتوراه">دكتوراه</option>
                                    </select>
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">الجامعة</label>
                                    <input type="text" id="university" required class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="اسم الجامعة">
                                </div>
                            </div>
                            <div class="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">التخصص الرئيسي</label>
                                    <select id="specialization" required class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                        <option value="">اختر التخصص</option>
                                        <option value="علم النفس العيادي">علم النفس العيادي</option>
                                        <option value="علم النفس التربوي">علم النفس التربوي</option>
                                        <option value="علم النفس الاجتماعي">علم النفس الاجتماعي</option>
                                        <option value="علم النفس النمائي">علم النفس النمائي</option>
                                        <option value="علم النفس المعرفي">علم النفس المعرفي</option>
                                    </select>
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">سنة التخرج</label>
                                    <input type="number" id="graduationYear" required min="1990" max="2024" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="2020">
                                </div>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">نوع الممارسة</label>
                                <select id="practiceType" required class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                    <option value="">اختر نوع الممارسة</option>
                                    <option value="private">خاص</option>
                                    <option value="public">عمومي</option>
                                    <option value="academic">أكاديمي</option>
                                    <option value="mixed">مختلط</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">نبذة شخصية (اختياري)</label>
                                <textarea id="bio" rows="3" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="نبذة مختصرة عن الخبرات والمهارات..."></textarea>
                            </div>
                            <button type="submit" class="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors font-semibold">
                                <i class="fas fa-paper-plane mr-2"></i> تقديم طلب التسجيل
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>

        <script src="/static/app.js"></script>
    </body>
    </html>
  `)
})

// API Routes
app.get('/api/psychologists', async (c) => {
  try {
    const { name, wilaya, specialization, verified } = c.req.query()
    
    let query = `
      SELECT p.*, COUNT(ps.id) as specialization_count
      FROM psychologists p
      LEFT JOIN psychologist_specializations ps ON p.id = ps.psychologist_id
      WHERE 1=1
    `
    const params: any[] = []

    if (name) {
      query += ` AND (p.first_name LIKE ? OR p.last_name LIKE ? OR p.first_name_ar LIKE ? OR p.last_name_ar LIKE ? OR p.algeria_psych_id LIKE ?)`
      const searchTerm = `%${name}%`
      params.push(searchTerm, searchTerm, searchTerm, searchTerm, searchTerm)
    }

    if (wilaya) {
      query += ` AND p.wilaya = ?`
      params.push(wilaya)
    }

    if (specialization) {
      query += ` AND p.specialization = ?`
      params.push(specialization)
    }

    if (verified === 'true') {
      query += ` AND p.verified = TRUE`
    }

    query += ` GROUP BY p.id ORDER BY p.created_at DESC LIMIT 20`

    const { results } = await c.env.DB.prepare(query).bind(...params).all()
    return c.json({ psychologists: results })
  } catch (error) {
    console.error('Database error:', error)
    return c.json({ error: 'خطأ في استرجاع البيانات' }, 500)
  }
})

app.get('/api/stats', async (c) => {
  try {
    const totalQuery = await c.env.DB.prepare('SELECT COUNT(*) as count FROM psychologists').first()
    const verifiedQuery = await c.env.DB.prepare('SELECT COUNT(*) as count FROM psychologists WHERE verified = TRUE').first()
    const specializationsQuery = await c.env.DB.prepare('SELECT COUNT(DISTINCT name) as count FROM specializations').first()

    return c.json({
      total: totalQuery?.count || 0,
      verified: verifiedQuery?.count || 0,
      specializations: specializationsQuery?.count || 8
    })
  } catch (error) {
    console.error('Stats error:', error)
    return c.json({ 
      total: 0, 
      verified: 0, 
      specializations: 8 
    })
  }
})

app.post('/api/psychologists', async (c) => {
  try {
    const body = await c.req.json()
    
    // Generate unique Algeria Psychology ID
    const countResult = await c.env.DB.prepare('SELECT COUNT(*) as count FROM psychologists').first()
    const nextId = String((countResult?.count || 0) + 1).padStart(6, '0')
    const algeriaId = `DZ-PSY-${nextId}`

    const insertQuery = `
      INSERT INTO psychologists (
        algeria_psych_id, first_name, last_name, first_name_ar, last_name_ar,
        email, phone, city, wilaya, education_level, university, graduation_year,
        specialization, practice_type, bio, status, verified
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'active', FALSE)
    `

    const result = await c.env.DB.prepare(insertQuery).bind(
      algeriaId,
      body.firstName,
      body.lastName,
      body.firstName, // In a real app, you'd have separate Arabic fields
      body.lastName,
      body.email,
      body.phone,
      body.city,
      body.wilaya,
      body.educationLevel,
      body.university,
      parseInt(body.graduationYear),
      body.specialization,
      body.practiceType,
      body.bio
    ).run()

    return c.json({ 
      success: true, 
      algeriaId,
      message: 'تم تقديم طلب التسجيل بنجاح. سيتم مراجعته والموافقة عليه خلال 5-7 أيام عمل.' 
    })
  } catch (error) {
    console.error('Registration error:', error)
    return c.json({ error: 'خطأ في التسجيل، يرجى المحاولة مرة أخرى' }, 500)
  }
})

export default app