const { Component, xml } = owl;

export class TopHeaderContent extends Component {
    static template = xml/* xml */ `
        <section class="w3l-top-header-content">
            <div class="hny-top-menu">
                <div class="top-hd">
                    <div class="container-fluid">
                        <div class="row">
                            <div class="social-top col-lg-6">
                                <li><a href="https://www.facebook.com/people/kobros-tech/61561209673066/"><span class="fa fa-facebook"></span></a></li>
                                <li>
                                    <a href="https://www.linkedin.com/company/kobros-tech/">
                                        <span class="fa fa-linkedin"></span>
                                    </a>
                                </li>
                                <li><a href="https://x.com/kobros_tech"><span class="fa fa-twitter"></span></a></li>
                                <li><a href="https://github.com/kobros-tech/" ><span class="fa fa-github"></span></a></li>
                                <!-- <li><a href="#"><span class="fa fa-instagram"></span></a> </li> -->
                                
                                <!-- <li><a href="#"><span class="fa fa-vimeo"></span></a> </li> -->
                                
                                <li><a href="https://youtube.com/@kobros-tech/"><span class="fa fa-youtube-play"></span></a> </li>
                                <li><a href="https://wa.me/254704836522"><span class="fa fa-whatsapp"></span></a> </li>
                            </div>
                            <div class="accounts col-lg-6">
                                <li class="top_li"><span class="fa fa-mobile"></span><a href="tel:+254 704836522">+254
                                    704836522</a>
                                </li>

                                <li class="top_li"><span class="fa fa-envelope-o"></span><a href="mailto:info@kobros-tech.com">Need help? Contact us via email</a>
                                </li>

                                <li class="top_li1"><span class="fa fa-map-marker"></span> 37 Al-Mosatahat Street | Port-Said </li>

                                <li class="top_li1">
                                    <div class="btn-group dropleft">
                                        <a class="btn btn-sm btn-secondary btn-outline-secondary dropdown-toggle" 
                                            role="button" id="dropdownMenuLink" 
                                            data-toggle="dropdown" aria-haspopup="true" 
                                            aria-expanded="false">
                                            <span class="fa fa-language"></span>
                                        </a>

                                        <div class="dropdown-menu" style="background: #212529" aria-labelledby="dropdownMenuLink">
                                            <a class="dropdown-item" href="#">Action</a>
                                            <a class=" dropdown-item" href="#">Reaction</a>
                                        </div>
                                    </div>
                                </li>
                                
                            </div>
                        </div>
                    </div>
                </div>
                <!--/nav-->
                <nav class="navbar navbar-expand-lg navbar-light">
                    <div class="container-fluid">
                        <!-- if logo is image enable this    -->
                        <a class="navbar-brand" href="/">
                            <img src="static/images/icon_large.png" alt="kobros-tech" title="kobros-tech" style="height:35px;" />
                        </a>
                        <a class="navbar-brand" href="/">
                            <!-- <span class="fa fa-podcast" aria-hidden="true"></span> -->
                            <label class="lohny">K</label>obros-tech
                        </a>
                        <button class="navbar-toggler" type="button" data-toggle="collapse"
                            data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false"
                            aria-label="Toggle navigation">
                            <span class="navbar-toggler-icon"></span>
                        </button>

                        <div class="collapse navbar-collapse" id="navbarSupportedContent">
                            <ul class="navbar-nav ml-auto">
                                <li t-attf-class="nav-item {{ props.homeIsActive ? 'active' : '' }}">
                                    <a class="nav-link" href="/">Home</a>
                                </li>
                                <li t-attf-class="nav-item {{ props.aboutIsActive ? 'active' : '' }}">
                                    <a class="nav-link" href="/about">About</a>
                                </li>
                                <li t-attf-class="nav-item {{ props.servicesIsActive ? 'active' : '' }}">
                                    <a class="nav-link" href="/services">Services</a>
                                </li>
                                <li t-attf-class="nav-item {{ props.checkoutIsActive ? 'active' : '' }}">
                                    <a class="nav-link" href="/checkout">Checkout</a>
                                </li>

                            
                                <li t-attf-class="nav-item {{ props.contactIsActive ? 'active' : '' }}">
                                    <a class="nav-link" href="/contact">Contact</a>
                                </li>
                            </ul>

                        </div>
                    </div>
                </nav>
                <!--//nav-->
            </div>

        </section>
    `

    static props = {
        homeIsActive: { 
            type: Boolean, optional: true,
        }, 
        aboutIsActive: { 
            type: Boolean, optional: true,
        }, 
        servicesIsActive: { 
            type: Boolean, optional: true,
        }, 
        checkoutIsActive: { 
            type: Boolean, optional: true,
        }, 
        contactIsActive: { 
            type: Boolean, optional: true,
        }, 
    };
}

