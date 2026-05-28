const http = require('http');

// Данные
let users = [
    { id: 1, login: 'Admin26', password: 'Demo20', fullname: 'Администратор', phone: '+79999999999', email: 'admin@conf.ru', role: 'admin' }
];
let bookings = [];
let nextUserId = 2;
let nextBookingId = 1;

// HTML страницы
const htmlPages = {
    index: `<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Конференции.РФ</title>
    <style>
        *{margin:0;padding:0;box-sizing:border-box;}
        body{font-family:'Segoe UI',Arial,sans-serif;background:#f0f2f5;}
        .header{background:#2c3e50;color:white;padding:15px 0;position:sticky;top:0;z-index:100;}
        .nav{max-width:1200px;margin:0 auto;padding:0 20px;display:flex;justify-content:space-between;align-items:center;}
        .logo{font-size:24px;font-weight:bold;}
        .logo span{color:#3498db;}
        .nav-links a{color:white;text-decoration:none;margin-left:25px;padding:8px;transition:0.3s;}
        .nav-links a:hover{color:#3498db;}
        .container{max-width:1200px;margin:0 auto;padding:40px 20px;}
        .hero{background:#3498db;color:white;padding:60px;border-radius:20px;text-align:center;margin-bottom:40px;}
        .hero h1{font-size:48px;margin-bottom:20px;}
        .hero p{font-size:20px;margin-bottom:30px;opacity:0.9;}
        .btn{display:inline-block;padding:12px 30px;border-radius:8px;text-decoration:none;font-weight:bold;transition:0.3s;cursor:pointer;border:none;font-size:16px;}
        .btn-primary{background:#2c3e50;color:white;}
        .btn-primary:hover{background:#1a252f;transform:translateY(-2px);}
        .btn-success{background:#27ae60;color:white;}
        .btn-success:hover{background:#229954;}
        .btn-outline{background:transparent;border:2px solid white;color:white;}
        .btn-outline:hover{background:white;color:#3498db;}
        .features{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:30px;margin-bottom:40px;}
        .feature-card{background:white;padding:30px;border-radius:15px;text-align:center;box-shadow:0 2px 10px rgba(0,0,0,0.1);transition:0.3s;}
        .feature-card:hover{transform:translateY(-5px);}
        .feature-icon{font-size:48px;margin-bottom:15px;}
        .feature-card h3{margin-bottom:10px;color:#2c3e50;}
        .feature-card p{color:#666;}
        .slider-container{background:white;border-radius:15px;padding:20px;margin-bottom:40px;box-shadow:0 2px 10px rgba(0,0,0,0.1);}
        .slider-title{font-size:24px;margin-bottom:20px;color:#2c3e50;text-align:center;}
        .slider{position:relative;overflow:hidden;border-radius:10px;}
        .slides{display:flex;transition:transform 0.5s ease;}
        .slide{min-width:100%;}
        .slide img{width:100%;height:300px;object-fit:cover;}
        .slider-btn{position:absolute;top:50%;transform:translateY(-50%);background:rgba(0,0,0,0.5);color:white;border:none;padding:12px 18px;cursor:pointer;border-radius:50%;font-size:18px;transition:0.3s;}
        .slider-btn:hover{background:rgba(0,0,0,0.8);}
        .prev{left:20px;}
        .next{right:20px;}
        .dots{text-align:center;margin-top:15px;}
        .dot{display:inline-block;width:10px;height:10px;border-radius:50%;background:#bbb;margin:0 5px;cursor:pointer;}
        .dot.active{background:#3498db;}
        .footer{background:#2c3e50;color:white;text-align:center;padding:30px;margin-top:40px;}
        @media (max-width:768px){.hero h1{font-size:32px;}.hero{padding:30px;}.slide img{height:200px;}}
    </style>
</head>
<body>
    <header class="header">
        <div class="nav">
            <div class="logo">Конференции.<span>РФ</span></div>
            <div class="nav-links" id="navLinks">
                <a href="/">Главная</a>
                <a href="/login">Вход</a>
                <a href="/register">Регистрация</a>
            </div>
        </div>
    </header>

    <div class="container">
        <div class="hero">
            <h1>Бронирование помещений для конференций</h1>
            <p>Аудитории | Коворкинги | Кинозалы</p>
            <a href="/register" class="btn btn-primary">Начать бронирование</a>
            <a href="/login" class="btn btn-outline" style="margin-left:15px;">Войти в систему</a>
        </div>

        <div class="features">
            <div class="feature-card">
                <div class="feature-icon">🏢</div>
                <h3>Аудитории</h3>
                <p>Современные аудитории до 100 мест с проектором</p>
            </div>
            <div class="feature-card">
                <div class="feature-icon">💻</div>
                <h3>Коворкинги</h3>
                <p>Открытые пространства для работы до 30 мест</p>
            </div>
            <div class="feature-card">
                <div class="feature-icon">🎬</div>
                <h3>Кинозалы</h3>
                <p>Кинозалы с оборудованием до 200 мест</p>
            </div>
        </div>

        <div class="slider-container">
            <h3 class="slider-title">Наши площадки</h3>
            <div class="slider">
                <div class="slides" id="slides">
                    <div class="slide"><img src="https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=300&fit=crop" alt="Конференц-зал"></div>
                    <div class="slide"><img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=300&fit=crop" alt="Коворкинг"></div>
                    <div class="slide"><img src="https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800&h=300&fit=crop" alt="Кинозал"></div>
                    <div class="slide"><img src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&h=300&fit=crop" alt="Актовый зал"></div>
                </div>
                <button class="slider-btn prev" onclick="changeSlide(-1)">❮</button>
                <button class="slider-btn next" onclick="changeSlide(1)">❯</button>
            </div>
            <div class="dots" id="dots"></div>
        </div>
    </div>

    <footer class="footer">
        <p>2026 Конференции.РФ - Все права защищены</p>
    </footer>

    <script>
        let slideIndex = 0;
        let autoTimer;
        function initSlider(){let slides=document.querySelectorAll('.slide');let dots=document.getElementById('dots');dots.innerHTML='';for(let i=0;i<slides.length;i++){let dot=document.createElement('span');dot.className='dot';dot.onclick=()=>goToSlide(i);dots.appendChild(dot);}updateSlider();autoTimer=setInterval(()=>changeSlide(1),3000);}
        function updateSlider(){let slides=document.querySelector('.slides');let dots=document.querySelectorAll('.dot');if(slides)slides.style.transform='translateX(-'+slideIndex*100+'%)';dots.forEach((dot,i)=>{dot.classList.toggle('active',i===slideIndex);});}
        function changeSlide(n){let slides=document.querySelectorAll('.slide');slideIndex=(slideIndex+n+slides.length)%slides.length;updateSlider();resetTimer();}
        function goToSlide(n){slideIndex=n;updateSlider();resetTimer();}
        function resetTimer(){if(autoTimer)clearInterval(autoTimer);autoTimer=setInterval(()=>changeSlide(1),3000);}
        initSlider();
        
        function updateNav(){let user=localStorage.getItem('currentUser');let nav=document.getElementById('navLinks');if(user){user=JSON.parse(user);if(user.role==='admin'){nav.innerHTML='<a href="/">Главная</a><a href="/admin">Админка</a><a href="#" onclick="logout()">Выход</a>';}else{nav.innerHTML='<a href="/">Главная</a><a href="/cabinet">Кабинет</a><a href="#" onclick="logout()">Выход</a>';}}}
        function logout(){localStorage.removeItem('currentUser');localStorage.removeItem('user');window.location.href='/';}
        updateNav();
        window.changeSlide=changeSlide;window.goToSlide=goToSlide;window.logout=logout;
    </script>
</body>
</html>`,

    login: `<!DOCTYPE html>
<html lang="ru">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Вход - Конференции.РФ</title><style>
*{margin:0;padding:0;box-sizing:border-box;}body{font-family:'Segoe UI',Arial,sans-serif;background:#f0f2f5;}.header{background:#2c3e50;color:white;padding:15px 0;}.nav{max-width:1200px;margin:0 auto;padding:0 20px;display:flex;justify-content:space-between;align-items:center;}.logo{font-size:24px;font-weight:bold;}.logo span{color:#3498db;}.nav-links a{color:white;text-decoration:none;margin-left:25px;padding:8px;}.nav-links a:hover{color:#3498db;}.container{max-width:500px;margin:0 auto;padding:60px 20px;}.form-card{background:white;padding:40px;border-radius:20px;box-shadow:0 2px 10px rgba(0,0,0,0.1);}.form-card h2{text-align:center;margin-bottom:30px;color:#2c3e50;}.input-group{margin-bottom:20px;}.input-group input{width:100%;padding:14px;border:2px solid #e0e0e0;border-radius:10px;font-size:16px;transition:0.3s;}.input-group input:focus{outline:none;border-color:#3498db;}.btn{width:100%;padding:14px;background:#3498db;color:white;border:none;border-radius:10px;font-size:16px;font-weight:bold;cursor:pointer;transition:0.3s;}.btn:hover{background:#2980b9;}.error{background:#fee;color:#c33;padding:12px;border-radius:10px;margin-bottom:20px;display:none;text-align:center;}.footer-text{text-align:center;margin-top:20px;color:#666;}.footer-text a{color:#3498db;text-decoration:none;}.footer{background:#2c3e50;color:white;text-align:center;padding:30px;margin-top:40px;}
</style></head>
<body>
<header class="header"><div class="nav"><div class="logo">Конференции.<span>РФ</span></div><div class="nav-links"><a href="/">Главная</a><a href="/login">Вход</a><a href="/register">Регистрация</a></div></div></header>
<div class="container"><div class="form-card"><h2>Вход в систему</h2><div id="error" class="error"></div>
<div class="input-group"><input type="text" id="login" placeholder="Логин"></div>
<div class="input-group"><input type="password" id="password" placeholder="Пароль"></div>
<button onclick="doLogin()" class="btn">Войти</button>
<p class="footer-text">Нет аккаунта? <a href="/register">Зарегистрироваться</a></p></div></div>
<footer class="footer"><p>2026 Конференции.РФ - Все права защищены</p></footer>
<script>async function doLogin(){const login=document.getElementById('login').value;const password=document.getElementById('password').value;const res=await fetch('/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({login,password})});const data=await res.json();if(data.success){localStorage.setItem('currentUser',JSON.stringify(data.user));if(data.user.role==='admin'){window.location.href='/admin';}else{window.location.href='/cabinet';}}else{document.getElementById('error').innerText='Неверный логин или пароль';document.getElementById('error').style.display='block';}}</script>
</body></html>`,

    register: `<!DOCTYPE html>
<html lang="ru">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Регистрация - Конференции.РФ</title><style>
*{margin:0;padding:0;box-sizing:border-box;}body{font-family:'Segoe UI',Arial,sans-serif;background:#f0f2f5;}.header{background:#2c3e50;color:white;padding:15px 0;}.nav{max-width:1200px;margin:0 auto;padding:0 20px;display:flex;justify-content:space-between;align-items:center;}.logo{font-size:24px;font-weight:bold;}.logo span{color:#3498db;}.nav-links a{color:white;text-decoration:none;margin-left:25px;}.container{max-width:500px;margin:0 auto;padding:40px 20px;}.form-card{background:white;padding:40px;border-radius:20px;box-shadow:0 2px 10px rgba(0,0,0,0.1);}.form-card h2{text-align:center;margin-bottom:30px;color:#2c3e50;}.input-group{margin-bottom:15px;}.input-group input{width:100%;padding:14px;border:2px solid #e0e0e0;border-radius:10px;font-size:16px;}.input-group input:focus{outline:none;border-color:#3498db;}.btn{width:100%;padding:14px;background:#27ae60;color:white;border:none;border-radius:10px;font-size:16px;font-weight:bold;cursor:pointer;}.btn:hover{background:#229954;}.error{background:#fee;color:#c33;padding:12px;border-radius:10px;margin-bottom:20px;display:none;}.success{background:#e8f5e9;color:#27ae60;padding:12px;border-radius:10px;margin-bottom:20px;display:none;}.hint{font-size:12px;margin-top:5px;margin-bottom:5px;}.hint.error{color:#c33;}.hint.success{color:#27ae60;}.footer-text{text-align:center;margin-top:20px;}.footer{background:#2c3e50;color:white;text-align:center;padding:30px;margin-top:40px;}
</style></head>
<body>
<header class="header"><div class="nav"><div class="logo">Конференции.<span>РФ</span></div><div class="nav-links"><a href="/">Главная</a><a href="/login">Вход</a><a href="/register">Регистрация</a></div></div></header>
<div class="container"><div class="form-card"><h2>Регистрация</h2><div id="error" class="error"></div><div id="success" class="success"></div>
<div class="input-group"><input type="text" id="login" placeholder="Логин (латиница+цифры, мин6)"><div id="loginHint" class="hint"></div></div>
<div class="input-group"><input type="password" id="password" placeholder="Пароль (мин 8 символов)"><div id="passHint" class="hint"></div></div>
<div class="input-group"><input type="text" id="fullname" placeholder="ФИО"></div>
<div class="input-group"><input type="tel" id="phone" placeholder="Телефон"></div>
<div class="input-group"><input type="email" id="email" placeholder="E-mail"></div>
<button onclick="doRegister()" class="btn">Зарегистрироваться</button>
<p class="footer-text">Уже есть аккаунт? <a href="/login">Войти</a></p></div></div>
<footer class="footer"><p>2026 Конференции.РФ - Все права защищены</p></footer>
<script>
document.getElementById('login').oninput=function(){let hint=document.getElementById('loginHint');let isValid=/^[a-zA-Z0-9]{6,}$/.test(this.value);if(this.value&&!isValid){hint.innerHTML='Логин: только латиница и цифры, мин 6';hint.className='hint error';}else if(this.value&&isValid){hint.innerHTML='Логин подходит';hint.className='hint success';}else{hint.innerHTML='';}};
document.getElementById('password').oninput=function(){let hint=document.getElementById('passHint');if(this.value&&this.value.length<8){hint.innerHTML='Пароль должен быть минимум 8 символов';hint.className='hint error';}else if(this.value&&this.value.length>=8){hint.innerHTML='Пароль подходит';hint.className='hint success';}else{hint.innerHTML='';}};
async function doRegister(){const login=document.getElementById('login').value;const password=document.getElementById('password').value;const fullname=document.getElementById('fullname').value;const phone=document.getElementById('phone').value;const email=document.getElementById('email').value;
if(!/^[a-zA-Z0-9]{6,}$/.test(login)){showError('Логин: латиница и цифры, минимум 6 символов');return;}
if(password.length<8){showError('Пароль минимум 8 символов');return;}
if(!fullname||!phone||!email){showError('Заполните все поля');return;}
const res=await fetch('/api/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({login,password,fullname,phone,email})});const data=await res.json();
if(data.success){document.getElementById('success').innerText='Регистрация успешна! Перенаправление...';document.getElementById('success').style.display='block';setTimeout(()=>{window.location.href='/login';},1500);}else{showError(data.error);}}
function showError(msg){const errDiv=document.getElementById('error');errDiv.innerText=msg;errDiv.style.display='block';setTimeout(()=>errDiv.style.display='none',3000);}
</script>
</body></html>`,

    cabinet: `<!DOCTYPE html>
<html lang="ru">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Личный кабинет - Конференции.РФ</title><style>
*{margin:0;padding:0;box-sizing:border-box;}body{font-family:'Segoe UI',Arial,sans-serif;background:#f0f2f5;}.header{background:#2c3e50;color:white;padding:15px 0;position:sticky;top:0;z-index:100;}.nav{max-width:1200px;margin:0 auto;padding:0 20px;display:flex;justify-content:space-between;align-items:center;}.logo{font-size:24px;font-weight:bold;}.logo span{color:#3498db;}.nav-links a{color:white;text-decoration:none;margin-left:25px;padding:8px;transition:0.3s;}.nav-links a:hover{color:#3498db;}.container{max-width:1000px;margin:0 auto;padding:30px 20px;}.welcome-card{background:#3498db;color:white;padding:30px;border-radius:20px;margin-bottom:30px;display:flex;justify-content:space-between;align-items:center;}.welcome-card h2{margin-bottom:10px;}.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:20px;margin-bottom:30px;}.stat-card{background:white;padding:20px;border-radius:15px;text-align:center;box-shadow:0 2px 10px rgba(0,0,0,0.1);}.stat-number{font-size:32px;font-weight:bold;color:#3498db;}.card{background:white;padding:25px;border-radius:20px;margin-bottom:30px;box-shadow:0 2px 10px rgba(0,0,0,0.08);}.card h3{margin-bottom:20px;color:#2c3e50;border-left:4px solid #3498db;padding-left:15px;}.form-group{margin-bottom:15px;}.form-group input,.form-group select{width:100%;padding:12px;border:2px solid #e0e0e0;border-radius:10px;font-size:16px;transition:0.3s;}.form-group input:focus,.form-group select:focus{outline:none;border-color:#3498db;}.btn{display:inline-block;padding:12px 25px;background:#3498db;color:white;border:none;border-radius:10px;font-weight:bold;cursor:pointer;transition:0.3s;font-size:16px;}.btn-success{background:#27ae60;}.btn-success:hover{background:#229954;}.booking-item{border:2px solid #e0e0e0;border-radius:15px;padding:20px;margin-bottom:15px;transition:0.3s;}.booking-item:hover{transform:translateX(5px);border-color:#3498db;}.status{padding:4px 12px;border-radius:20px;font-size:12px;font-weight:bold;display:inline-block;margin-top:10px;}.status-new{background:#fff3cd;color:#856404;}.status-scheduled{background:#d4edda;color:#155724;}.status-completed{background:#cce5ff;color:#004085;}.empty{text-align:center;color:#999;padding:40px;}.footer{background:#2c3e50;color:white;text-align:center;padding:30px;margin-top:40px;}
@media (max-width:768px){.welcome-card{flex-direction:column;text-align:center;gap:15px;}}
</style></head>
<body>
<header class="header"><div class="nav"><div class="logo">Конференции.<span>РФ</span></div><div class="nav-links"><a href="/">Главная</a><a href="/cabinet">Кабинет</a><a href="#" onclick="logout()">Выход</a></div></div></header>
<div class="container">
<div class="welcome-card"><div><h2 id="welcomeName"></h2><p id="welcomeEmail"></p></div><button onclick="window.location.href='/'" class="btn">На главную</button></div>
<div class="stats"><div class="stat-card"><div class="stat-number" id="totalCount">0</div><div>Всего заявок</div></div><div class="stat-card"><div class="stat-number" id="newCount">0</div><div>Новых</div></div><div class="stat-card"><div class="stat-number" id="completedCount">0</div><div>Завершено</div></div></div>
<div class="card"><h3>Новая заявка на бронирование</h3><div class="form-group"><select id="room"><option value="">Выберите помещение</option><option value="Аудитория 101">Аудитория 101 (50 мест)</option><option value="Коворкинг Space">Коворкинг Space (30 мест)</option><option value="Кинозал Cinema">Кинозал Cinema (120 мест)</option><option value="Конференц-зал Premium">Конференц-зал Premium (200 мест)</option></select></div>
<div class="form-group"><input type="text" id="date" placeholder="Дата (ДД.ММ.ГГГГ)"></div>
<div class="form-group"><select id="time"><option value="10:00">10:00</option><option value="11:00">11:00</option><option value="12:00">12:00</option><option value="13:00">13:00</option><option value="14:00">14:00</option><option value="15:00">15:00</option><option value="16:00">16:00</option><option value="17:00">17:00</option></select></div>
<div class="form-group"><select id="payment"><option value="">Выберите способ оплаты</option><option value="Наличные">Наличные</option><option value="Банковская карта">Банковская карта</option><option value="Безналичный расчет">Безналичный расчет</option></select></div>
<button onclick="createBooking()" class="btn btn-success">Отправить заявку</button></div>
<div class="card"><h3>История моих заявок</h3><div id="bookingsList"></div></div></div>
<footer class="footer"><p>2026 Конференции.РФ - Все права защищены</p></footer>
<script>
let currentUser=null;
async function loadUser(){const userStr=localStorage.getItem('currentUser');if(!userStr){window.location.href='/login';return;}currentUser=JSON.parse(userStr);if(currentUser.role==='admin')window.location.href='/admin';document.getElementById('welcomeName').innerHTML='Здравствуйте, '+currentUser.fullname;document.getElementById('welcomeEmail').innerHTML=currentUser.email;await loadBookings();}
async function loadBookings(){const res=await fetch('/api/bookings?userId='+currentUser.id);const bookings=await res.json();const container=document.getElementById('bookingsList');const stats={total:bookings.length,new:bookings.filter(b=>b.status==='Новая').length,completed:bookings.filter(b=>b.status==='Мероприятие завершено').length};document.getElementById('totalCount').innerText=stats.total;document.getElementById('newCount').innerText=stats.new;document.getElementById('completedCount').innerText=stats.completed;
if(bookings.length===0){container.innerHTML='<div class="empty">У вас пока нет заявок<br><br><a href="/" style="color:#3498db">Вернуться на главную</a></div>';return;}
container.innerHTML=bookings.map(b=>{let statusClass='';if(b.status==='Новая')statusClass='status-new';else if(b.status==='Мероприятие назначено')statusClass='status-scheduled';else statusClass='status-completed';return '<div class="booking-item"><strong>'+b.room+'</strong><br>'+b.date+'<br>'+b.payment+'<br><span class="status '+statusClass+'">'+b.status+'</span>'+(b.review?'<div>Отзыв: '+b.review+'</div>':'')+'</div>';}).join('');}
async function createBooking(){const room=document.getElementById('room').value;const date=document.getElementById('date').value;const time=document.getElementById('time').value;const payment=document.getElementById('payment').value;if(!room||!date||!payment){alert('Заполните все поля');return;}
if(!/^\\d{2}\\.\\d{2}\\.\\d{4}$/.test(date)){alert('Введите дату в формате ДД.ММ.ГГГГ');return;}
const fullDate=date+' '+time;const res=await fetch('/api/bookings',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({userId:currentUser.id,room,date:fullDate,payment})});const data=await res.json();if(data.success){alert('Заявка успешно отправлена');document.getElementById('date').value='';document.getElementById('room').value='';document.getElementById('payment').value='';await loadBookings();}else{alert('Ошибка при создании заявки');}}
function logout(){localStorage.removeItem('currentUser');localStorage.removeItem('user');window.location.href='/';}
loadUser();window.logout=logout;
</script>
</body></html>`,

    admin: `<!DOCTYPE html>
<html lang="ru">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Админ-панель - Конференции.РФ</title><style>
*{margin:0;padding:0;box-sizing:border-box;}body{font-family:'Segoe UI',Arial,sans-serif;background:#f0f2f5;}.header{background:#2c3e50;color:white;padding:15px 0;position:sticky;top:0;}.nav{max-width:1200px;margin:0 auto;padding:0 20px;display:flex;justify-content:space-between;align-items:center;}.logo{font-size:24px;font-weight:bold;}.logo span{color:#3498db;}.nav-links a{color:white;text-decoration:none;margin-left:25px;}.container{max-width:1200px;margin:0 auto;padding:20px;}.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:20px;margin-bottom:30px;}.stat-card{background:white;padding:25px;border-radius:15px;text-align:center;box-shadow:0 2px 10px rgba(0,0,0,0.1);}.stat-number{font-size:36px;font-weight:bold;color:#3498db;}.filters{background:white;padding:20px;border-radius:15px;margin-bottom:20px;display:flex;gap:15px;flex-wrap:wrap;align-items:center;}.filters select,.filters input{padding:10px;border:1px solid #ddd;border-radius:8px;}.table-container{background:white;border-radius:15px;padding:20px;overflow-x:auto;box-shadow:0 2px 10px rgba(0,0,0,0.1);}table{width:100%;border-collapse:collapse;}th,td{padding:15px;text-align:left;border-bottom:1px solid #e0e0e0;}th{background:#f8f9fa;cursor:pointer;user-select:none;}th:hover{background:#e9ecef;}.status-select{padding:6px 12px;border-radius:20px;border:1px solid #ddd;cursor:pointer;}.status-badge{padding:4px 12px;border-radius:20px;font-size:12px;font-weight:bold;display:inline-block;}.status-new{background:#fff3cd;color:#856404;}.status-scheduled{background:#d4edda;color:#155724;}.status-completed{background:#cce5ff;color:#004085;}.pagination{margin-top:20px;display:flex;justify-content:center;gap:10px;}.pagination button{padding:8px 15px;border:1px solid #ddd;background:white;border-radius:8px;cursor:pointer;transition:0.3s;}.pagination button:hover{background:#3498db;color:white;}.pagination button.active{background:#3498db;color:white;}.notification{position:fixed;top:20px;right:20px;background:#27ae60;color:white;padding:15px 25px;border-radius:10px;display:none;z-index:1000;}.btn{background:#3498db;color:white;border:none;padding:10px 20px;border-radius:8px;cursor:pointer;}.footer{background:#2c3e50;color:white;text-align:center;padding:30px;margin-top:40px;}
</style></head>
<body>
<header class="header"><div class="nav"><div class="logo">Конференции.<span>РФ</span> (Админ)</div><div class="nav-links"><a href="/">Главная</a><a href="#" onclick="logout()">Выход</a></div></div></header>
<div class="container"><div class="stats" id="stats"></div>
<div class="filters"><select id="statusFilter"><option value="">Все статусы</option><option value="Новая">Новая</option><option value="Мероприятие назначено">Назначено</option><option value="Мероприятие завершено">Завершено</option></select>
<input type="text" id="searchFilter" placeholder="Поиск по помещению">
<button onclick="resetFilters()" class="btn">Сбросить</button></div>
<div class="table-container"><table id="bookingsTable"><thead><tr><th onclick="sortBy('id')">ID</th><th onclick="sortBy('userName')">Пользователь</th><th onclick="sortBy('room')">Помещение</th><th onclick="sortBy('date')">Дата</th><th onclick="sortBy('status')">Статус</th><th>Действие</th></tr></thead><tbody id="tableBody"></tbody></table></div>
<div class="pagination" id="pagination"></div></div>
<div id="notification" class="notification"></div>
<footer class="footer"><p>2026 Конференции.РФ - Панель управления</p></footer>
<script>
let allBookings=[],filteredBookings=[],currentPage=1,rowsPerPage=10,sortField='id',sortDirection='desc';
function checkAdmin(){const user=localStorage.getItem('currentUser');if(!user||JSON.parse(user).role!=='admin')window.location.href='/login';}
async function loadData(){const res=await fetch('/api/admin/bookings');allBookings=await res.json();applyFilters();}
function applyFilters(){let status=document.getElementById('statusFilter').value;let search=document.getElementById('searchFilter').value.toLowerCase();filteredBookings=allBookings.filter(b=>{if(status&&b.status!==status)return false;if(search&&!b.room.toLowerCase().includes(search))return false;return true;});sort();updateStats();renderTable();}
function sort(){filteredBookings.sort((a,b)=>{let valA=a[sortField],valB=b[sortField];if(sortField==='userName'){valA=a.userName||'';valB=b.userName||'';}if(valA<valB)return sortDirection==='asc'?-1:1;if(valA>valB)return sortDirection==='asc'?1:-1;return 0;});}
function sortBy(field){if(sortField===field){sortDirection=sortDirection==='asc'?'desc':'asc';}else{sortField=field;sortDirection='asc';}applyFilters();}
function updateStats(){let newCount=allBookings.filter(b=>b.status==='Новая').length;let scheduledCount=allBookings.filter(b=>b.status==='Мероприятие назначено').length;let completedCount=allBookings.filter(b=>b.status==='Мероприятие завершено').length;document.getElementById('stats').innerHTML='<div class="stat-card"><div class="stat-number">'+allBookings.length+'</div><div>Всего заявок</div></div><div class="stat-card"><div class="stat-number" style="color:#856404">'+newCount+'</div><div>Новые</div></div><div class="stat-card"><div class="stat-number" style="color:#155724">'+scheduledCount+'</div><div>Назначено</div></div><div class="stat-card"><div class="stat-number" style="color:#004085">'+completedCount+'</div><div>Завершено</div></div>';}
function renderTable(){let start=(currentPage-1)*rowsPerPage;let end=start+rowsPerPage;let pageBookings=filteredBookings.slice(start,end);let tbody=document.getElementById('tableBody');if(pageBookings.length===0){tbody.innerHTML='<tr><td colspan="6" style="text-align:center">Нет заявок</td></tr>';return;}
tbody.innerHTML='';pageBookings.forEach(b=>{let row=tbody.insertRow();row.insertCell(0).innerHTML=b.id;row.insertCell(1).innerHTML=b.userName;row.insertCell(2).innerHTML='<strong>'+b.room+'</strong>';row.insertCell(3).innerHTML=b.date;let statusClass='';if(b.status==='Новая')statusClass='status-new';else if(b.status==='Мероприятие назначено')statusClass='status-scheduled';else statusClass='status-completed';row.insertCell(4).innerHTML='<span class="status-badge '+statusClass+'">'+b.status+'</span>';let cell5=row.insertCell(5);let select=document.createElement('select');select.className='status-select';select.innerHTML='<option value="Новая" '+(b.status==='Новая'?'selected':'')+'>Новая</option><option value="Мероприятие назначено" '+(b.status==='Мероприятие назначено'?'selected':'')+'>Назначено</option><option value="Мероприятие завершено" '+(b.status==='Мероприятие завершено'?'selected':'')+'>Завершено</option>';select.onchange=()=>updateStatus(b.id,select.value);cell5.appendChild(select);});renderPagination();}
function renderPagination(){let totalPages=Math.ceil(filteredBookings.length/rowsPerPage);let pagination=document.getElementById('pagination');pagination.innerHTML='';if(totalPages<=1)return;for(let i=1;i<=totalPages;i++){let btn=document.createElement('button');btn.innerHTML=i;btn.className=i===currentPage?'active':'';btn.onclick=()=>{currentPage=i;renderTable();};pagination.appendChild(btn);}}
async function updateStatus(bookingId,newStatus){const res=await fetch('/api/admin/update-status',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({bookingId,status:newStatus})});const data=await res.json();if(data.success){showNotification('Статус заявки #'+bookingId+' изменен на '+newStatus);loadData();}else{showNotification('Ошибка при изменении статуса');}}
function showNotification(msg){let notif=document.getElementById('notification');notif.innerHTML=msg;notif.style.display='block';setTimeout(()=>{notif.style.display='none';},2000);}
function resetFilters(){document.getElementById('statusFilter').value='';document.getElementById('searchFilter').value='';currentPage=1;applyFilters();}
function logout(){localStorage.removeItem('currentUser');window.location.href='/';}
checkAdmin();loadData();document.getElementById('statusFilter').onchange=()=>{currentPage=1;applyFilters();};document.getElementById('searchFilter').oninput=()=>{currentPage=1;applyFilters();};window.sortBy=sortBy;window.resetFilters=resetFilters;window.logout=logout;
</script>
</body></html>`
};

// Сервер
const server = http.createServer((req, res) => {
    const url = req.url.split('?')[0];
    
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }
    
    if (req.method === 'GET') {
        if (url === '/' || url === '/index') {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(htmlPages.index);
        }
        else if (url === '/login') {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(htmlPages.login);
        }
        else if (url === '/register') {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(htmlPages.register);
        }
        else if (url === '/cabinet') {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(htmlPages.cabinet);
        }
        else if (url === '/admin') {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(htmlPages.admin);
        }
        else if (url === '/api/bookings') {
            const userId = parseInt(req.url.split('userId=')[1]);
            const userBookings = bookings.filter(b => b.userId === userId);
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(userBookings));
        }
        else if (url === '/api/admin/bookings') {
            const allBookings = bookings.map(b => {
                const user = users.find(u => u.id === b.userId);
                return { ...b, userName: user ? user.fullname : 'Неизвестно' };
            }).sort((a,b) => b.id - a.id);
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(allBookings));
        }
        else {
            res.writeHead(404);
            res.end('Not found');
        }
    }
    else if (req.method === 'POST') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', () => {
            const data = JSON.parse(body);
            
            if (url === '/api/register') {
                if (users.find(u => u.login === data.login)) {
                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ success: false, error: 'Логин уже существует' }));
                    return;
                }
                users.push({
                    id: nextUserId++,
                    login: data.login,
                    password: data.password,
                    fullname: data.fullname,
                    phone: data.phone,
                    email: data.email,
                    role: 'user'
                });
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: true }));
            }
            else if (url === '/api/login') {
                const user = users.find(u => u.login === data.login && u.password === data.password);
                if (user) {
                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({
                        success: true,
                        user: { id: user.id, login: user.login, fullname: user.fullname, email: user.email, role: user.role }
                    }));
                } else {
                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ success: false }));
                }
            }
            else if (url === '/api/bookings') {
                bookings.push({
                    id: nextBookingId++,
                    userId: data.userId,
                    room: data.room,
                    date: data.date,
                    payment: data.payment,
                    status: 'Новая',
                    review: ''
                });
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: true }));
            }
            else if (url === '/api/admin/update-status') {
                const booking = bookings.find(b => b.id === data.bookingId);
                if (booking) {
                    booking.status = data.status;
                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ success: true }));
                } else {
                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ success: false }));
                }
            }
            else {
                res.writeHead(404);
                res.end();
            }
        });
    }
    else {
        res.writeHead(405);
        res.end();
    }
});

let port = 3000;
function tryPort() {
    server.listen(port, () => {
        console.log('\n========================================');
        console.log('SERVER STARTED');
        console.log('Open browser: http://localhost:' + port);
        console.log('Admin: Admin26 / Demo20');
        console.log('========================================\n');
    });
    server.on('error', (err) => {
        if (err.code === 'EADDRINUSE') {
            port++;
            tryPort();
        } else {
            console.error('Error:', err);
        }
    });
}
tryPort();