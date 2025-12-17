# Personal-Website-Django# Personal Website - Django REST Framework

Shaxsiy veb-sayt loyihasi Django REST Framework va zamonaviy frontend texnologiyalari bilan qurilgan.

## 📋 Mundarija

- [Loyiha haqida](#loyiha-haqida)
- [Texnologiyalar](#texnologiyalar)
- [O'rnatish va sozlash](#ornatish-va-sozlash)
- [Loyiha strukturasi](#loyiha-strukturasi)
- [API Endpoints](#api-endpoints)
- [Frontend](#frontend)
- [Deployment](#deployment)

## 🎯 Loyiha haqida

Bu shaxsiy portfolio veb-sayti bo'lib, quyidagi imkoniyatlarni taqdim etadi:
- Portfolio loyihalarini ko'rsatish
- Blog yozuvlari
- Kontakt shakli
- Admin panel orqali kontentni boshqarish
- RESTful API

## 🛠 Texnologiyalar

### Backend
- Python 3.10+
- Django 4.2+
- Django REST Framework 3.14+
- SQLite (development) / PostgreSQL (production)
- Pillow (rasmlar bilan ishlash uchun)

### Frontend
- HTML5, CSS3, JavaScript (ES6+)
- Bootstrap 5 / Tailwind CSS
- Axios (API so'rovlar uchun)

## 📦 O'rnatish va sozlash

### 1. Repozitoriyani klonlash

```bash
git clone <repository-url>
cd personal-website
```

### 2. Virtual muhit yaratish

**Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**Linux/MacOS:**
```bash
python3 -m venv venv
source venv/bin/activate
```

### 3. Kerakli paketlarni o'rnatish

```bash
pip install --upgrade pip
pip install django==4.2.7
pip install djangorestframework==3.14.0
pip install django-cors-headers==4.3.1
pip install Pillow==10.1.0
pip install python-dotenv==1.0.0
pip install django-filter==23.5
```

Yoki `requirements.txt` faylidan:

```bash
pip install -r requirements.txt
```

### 4. requirements.txt fayl yaratish

Loyiha ildiz papkasida `requirements.txt` fayl yarating:

```txt
Django==4.2.7
djangorestframework==3.14.0
django-cors-headers==4.3.1
Pillow==10.1.0
python-dotenv==1.0.0
django-filter==23.5
```

### 5. Django loyihasini yaratish

```bash
django-admin startproject config .
python manage.py startapp portfolio
python manage.py startapp blog
python manage.py startapp contact
```

### 6. settings.py sozlash

`config/settings.py` faylida quyidagi o'zgarishlarni qiling:

```python
INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    
    # Third party apps
    'rest_framework',
    'corsheaders',
    'django_filters',
    
    # Local apps
    'portfolio',
    'blog',
    'contact',
]

MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'corsheaders.middleware.CorsMiddleware',  # CORS uchun
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

# CORS sozlamalari
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

# REST Framework sozlamalari
REST_FRAMEWORK = {
    'DEFAULT_PAGINATION_CLASS': 'rest_framework.pagination.PageNumberPagination',
    'PAGE_SIZE': 10,
    'DEFAULT_FILTER_BACKENDS': ['django_filters.rest_framework.DjangoFilterBackend'],
}

# Static va Media fayllar
STATIC_URL = '/static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'
STATICFILES_DIRS = [BASE_DIR / 'static']

MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'
```

### 7. Ma'lumotlar bazasini yaratish

```bash
python manage.py makemigrations
python manage.py migrate
```

### 8. Superuser yaratish

```bash
python manage.py createsuperuser
```

Email va parol kiriting.

### 9. Serverni ishga tushirish

```bash
python manage.py runserver
```

Brauzerda `http://127.0.0.1:8000/` manzilini oching.

## 📁 Loyiha strukturasi

```
personal-website/
├── config/
│   ├── __init__.py
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
├── portfolio/
│   ├── migrations/
│   ├── __init__.py
│   ├── models.py
│   ├── serializers.py
│   ├── views.py
│   ├── urls.py
│   └── admin.py
├── blog/
│   ├── migrations/
│   ├── __init__.py
│   ├── models.py
│   ├── serializers.py
│   ├── views.py
│   ├── urls.py
│   └── admin.py
├── contact/
│   ├── migrations/
│   ├── __init__.py
│   ├── models.py
│   ├── serializers.py
│   ├── views.py
│   ├── urls.py
│   └── admin.py
├── static/
│   ├── css/
│   ├── js/
│   └── images/
├── media/
├── templates/
│   └── index.html
├── manage.py
├── requirements.txt
└── README.md
```

## 🔌 API Endpoints

### Portfolio API
- `GET /api/portfolio/projects/` - Barcha loyihalar ro'yxati
- `GET /api/portfolio/projects/{id}/` - Bitta loyiha tafsiloti
- `GET /api/portfolio/skills/` - Ko'nikmalar ro'yxati

### Blog API
- `GET /api/blog/posts/` - Barcha blog postlar
- `GET /api/blog/posts/{id}/` - Bitta post tafsiloti
- `GET /api/blog/categories/` - Kategoriyalar

### Contact API
- `POST /api/contact/` - Xabar yuborish

## 🎨 Frontend

Frontend qismi `templates/` va `static/` papkalarida joylashgan.

### index.html yaratish

`templates/index.html` faylini yarating va quyidagi asosiy strukturani qo'shing:

```html
<!DOCTYPE html>
<html lang="uz">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Shaxsiy Website</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="{% static 'css/style.css' %}">
</head>
<body>
    <!-- Navbar -->
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
        <div class="container">
            <a class="navbar-brand" href="#">Mening Portfolio</a>
        </div>
    </nav>

    <!-- Hero Section -->
    <section id="hero" class="py-5 bg-light">
        <div class="container">
            <h1>Salom, Men [Ismingiz]</h1>
            <p>Full Stack Developer</p>
        </div>
    </section>

    <!-- Projects Section -->
    <section id="projects" class="py-5">
        <div class="container">
            <h2>Loyihalarim</h2>
            <div id="projects-list" class="row"></div>
        </div>
    </section>

    <!-- Contact Section -->
    <section id="contact" class="py-5 bg-light">
        <div class="container">
            <h2>Bog'lanish</h2>
            <form id="contact-form">
                <input type="text" name="name" placeholder="Ismingiz" required>
                <input type="email" name="email" placeholder="Email" required>
                <textarea name="message" placeholder="Xabar" required></textarea>
                <button type="submit">Yuborish</button>
            </form>
        </div>
    </section>

    <script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>
    <script src="{% static 'js/main.js' %}"></script>
</body>
</html>
```

### JavaScript (main.js)

`static/js/main.js` faylida API bilan ishlash:

```javascript
// Loyihalarni yuklash
async function loadProjects() {
    try {
        const response = await axios.get('/api/portfolio/projects/');
        const projects = response.data.results;
        const projectsList = document.getElementById('projects-list');
        
        projects.forEach(project => {
            projectsList.innerHTML += `
                <div class="col-md-4">
                    <div class="card">
                        <img src="${project.image}" class="card-img-top">
                        <div class="card-body">
                            <h5>${project.title}</h5>
                            <p>${project.description}</p>
                        </div>
                    </div>
                </div>
            `;
        });
    } catch (error) {
        console.error('Xatolik:', error);
    }
}

// Kontakt formani yuborish
document.getElementById('contact-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    try {
        await axios.post('/api/contact/', {
            name: formData.get('name'),
            email: formData.get('email'),
            message: formData.get('message')
        });
        alert('Xabar yuborildi!');
        e.target.reset();
    } catch (error) {
        alert('Xatolik yuz berdi!');
    }
});

// Sahifa yuklanganda
document.addEventListener('DOMContentLoaded', () => {
    loadProjects();
});
```

## 🚀 Deployment

### Production uchun sozlash

1. `.env` fayl yarating:
```
SECRET_KEY=your-secret-key-here
DEBUG=False
ALLOWED_HOSTS=yourdomain.com,www.yourdomain.com
```

2. Static fayllarni to'plash:
```bash
python manage.py collectstatic
```

3. PostgreSQL o'rnatish (ixtiyoriy):
```bash
pip install psycopg2-binary
```

## 📝 Foydali buyruqlar

```bash
# Yangi app yaratish
python manage.py startapp app_name

# Migration yaratish
python manage.py makemigrations

# Migrationlarni qo'llash
python manage.py migrate

# Admin yaratish
python manage.py createsuperuser

# Server ishga tushirish
python manage.py runserver

# Static fayllar to'plash
python manage.py collectstatic

# Shell ochish
python manage.py shell
```

## 🤝 Yordam

Savol yoki muammo bo'lsa:
1. Django dokumentatsiyasi: https://docs.djangoproject.com/
2. DRF dokumentatsiyasi: https://www.django-rest-framework.org/

## 📄 Litsenziya

MIT License

---

**Ishlab chiqildi:** [Ismingiz]  
**Email:** your-email@example.com  
**GitHub:** github.com/username