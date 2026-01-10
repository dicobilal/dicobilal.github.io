document.addEventListener('DOMContentLoaded', () => {
    
    // 1. القائمة في الموبايل
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    if(menuToggle){
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if(navLinks.classList.contains('active')){
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // إغلاق القائمة عند النقر على رابط
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // 2. تفعيل أزرار الشراء عبر واتساب
    const orderButtons = document.querySelectorAll('.btn-order');
    const myPhone = "212778172879"; // رقمك

    orderButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const name = this.getAttribute('data-name');
            const price = this.getAttribute('data-price');
            
            // نص الرسالة
            const msg = `السلام عليكم Dico Bilal، عجبني هاد المنتج:
📦 *${name}*
💰 الثمن: ${price} د.م

ممكن معلومات أكثر على التوصيل؟`;
            
            const url = `https://wa.me/${myPhone}?text=${encodeURIComponent(msg)}`;
            window.open(url, '_blank');
        });
    });

    // 3. تأثير ظهور الهيدر عند السكرول
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if(window.scrollY > 50){
            header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.1)";
            header.style.padding = "10px 0";
        } else {
            header.style.boxShadow = "0 5px 15px rgba(0,0,0,0.08)";
            header.style.padding = "15px 0";
        }
    });

});
