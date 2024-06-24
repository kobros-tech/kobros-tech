const { Component, xml } = owl;

export class W3lBannerSliderMain extends Component {
    static template = xml/* xml */ `
        <section class="w3l-banner-slider-main">
            <div class="bannerhny-content">
                <div class="content-baner-inf">
                    <div id="carouselExampleIndicators" class="carousel slide" data-ride="carousel">
                        <ol class="carousel-indicators">
                            <li data-target="#carouselExampleIndicators" data-slide-to="0" class="active"></li>
                            <li data-target="#carouselExampleIndicators" data-slide-to="1"></li>
                            <li data-target="#carouselExampleIndicators" data-slide-to="2"></li>
                            <li data-target="#carouselExampleIndicators" data-slide-to="3"></li>
                        </ol>
                        <div class="carousel-inner">
                            <div class="carousel-item active">
                                <div class="container">
                                    <div class="carousel-caption">
                                        
                                            <h3>Creative <span class="b-ck">Agency </span></h3>
                                            <p>We are always up-to-date to the most recent technologies</p>
                                            <a href="/about" class="banner-btn btn">Read More</a>
                                    </div>
                                </div>
                            </div>
                            <div class="carousel-item item2">
                                <div class="container">
                                    <div class="carousel-caption">
                                        <h3>Smart <span class="b-ck"> Selection </span></h3>
                                        <p>We are experts in system design, development &amp; implementation</p>
                                        <a href="/about" class="banner-btn btn">Read More</a>
                                    </div>
                                </div>
                            </div>
                            <div class="carousel-item item3">
                                <div class="container">
                                    <div class="carousel-caption">
                                        <h3>Grow <span class="b-ck">Business</span></h3>
                                        <p>We will turn your problems into your advantages</p>
                                        <a href="/about" class="banner-btn btn">Read More</a>
                                    </div>
                                </div>
                            </div>
                            <div class="carousel-item item4">
                                <div class="container">
                                    <div class="carousel-caption">
                                            <h3>Digital <span class="b-ck">Solutions</span></h3>
                                            <p>Overcome blocks in your path to success by applying the smartest &amp; the most affordable solutions</p>
                                            <a href="/about" class="banner-btn btn">Read More</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <a class="carousel-control-prev" href="#carouselExampleIndicators" role="button" data-slide="prev">
                            <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                            <span class="sr-only">Previous</span>
                        </a>
                        <a class="carousel-control-next" href="#carouselExampleIndicators" role="button" data-slide="next">
                            <span class="carousel-control-next-icon" aria-hidden="true"></span>
                            <span class="sr-only">Next</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    `
}

