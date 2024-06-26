console.log("Service worker is called...!");

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open('kobros-tech-cache')
        .then((cache) => {
            return cache.addAll([
                '/',
                '/static/css/style-starter.css',
                '/static/js/bootstrap.min.js',
                '/static/js/owl.js',
                '/static/js/Home/main.js',
                '/static/js/jquery-3.3.1.min.js',
                '/static/js/Home/home.js',
                '/static/js/Top_Header_Content/top_header_content.js',
                '/static/js/Home/W3l_Banner_Slider_Main/w3l_banner_slider_main.js',
                '/static/js/Home/Brief_Section_6/brief_section_6.js',
                '/static/js/Home/Specification6/specification6.js',
                '/static/js/Home/Specification7/specification7.js',
                '/static/js/Home/Counter6/counter6.js',
                '/static/js/Home/Portfolio/portfolio.js',
                '/static/js/Home/Counter7/counter7.js',
                '/static/js/Footer/footer.js',
                '/static/css/style-starter.css.map',
                '/static/js/DialogModal/dialog_modal.js',
                '/static/images/icon_large.png',
                '/static/images/grid1.jpg',
                '/static/images/p7.png',
                '/static/images/p8.png',
                '/static/images/p10.png',
                '/static/images/p9.png',
                '/static/images/p13_1.png',
                '/static/images/p11.png',
                '/static/images/p12.png',
                '/static/images/p13_2.png',
                '/static/images/p14_1.png',
                '/static/images/p14_2.png',
                '/static/images/bg1.jpg',
                '/static/images/bg2.jpg',
                '/static/images/bg5.jpg',
                '/static/images/bg.jpg',
                '/static/fonts/fontawesome-webfont.woff2?v=4.7.0',
                '/manifest.json',
                '/static/images/icon_small.png',
                '/service-worker.js',
                '/static/images/bg3.jpg',
            ]);
        })
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
        .then((response) => {
            return response || fetch(event.request);
        })
    );
});
