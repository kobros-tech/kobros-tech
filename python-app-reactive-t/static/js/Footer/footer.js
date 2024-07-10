const { Component, xml, onWillStart, useState, loadFile } = owl;


function scrollFunction() {
    if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
        document.getElementById("movetop").style.display = "block";
    } else {
        document.getElementById("movetop").style.display = "none";
    }
}


export class Footer extends Component {

    static template = xml/* xml */ `
        <section class="w3l-footer-22-main">

            <!-- toast -->
            <div aria-live="polite" aria-atomic="true" style="position: relative; min-height: 400px;">
                <div class="toast" data-autohide="true" data-delay="1000" style="position: absolute; top: 0; right: 0;">
                    <div class="toast-header">
                    <strong class="mr-auto">Success</strong>
                    <button type="button" class="ml-2 mb-1 close" data-dismiss="toast" aria-label="Close">
                        <span aria-hidden="true">&#215;</span>
                    </button>
                    </div>
                    <div class="toast-body">
                        <p><t t-out="this.toast.content"/></p>
                    </div>
                </div>
            </div><!-- end of toast -->
            
            <!-- footer-22 -->
            <div class="footer-hny py-5">
        
                <!-- container -->
                <div class="container py-lg-4">

                    <!-- row  -->
                    <div class="sub-columns row">
                        
                        <!-- col -->
                        <div class="sub-one-left col-lg-4 col-md-6">
                            <h6>About </h6>
                            <p>We are technology entity which is interested in fixing bugs and issues, applying ideas, administrating systems, building web apps and custom modules for Odoo ERP and Django.</p>

                        </div><!-- end of col -->

                        <!-- col -->
                        <div class="sub-two-right col-lg-4 col-md-6 my-md-0 my-5">
                            <h6>Quick links</h6>
                            <div class="footer-hny-ul">
                                <ul>
                                    <li><a href="/">Home</a></li>
                                    <li><a href="/about">About</a></li>
                                    <li><a href="/services">Services</a></li>
                                    <li><a href="/checkout">Checkout</a></li>
                                    <li><a href="/contact">Contact</a></li>
                                </ul>
                                <ul>
                                    <li><a href="#">Careers</a></li>
                                    <li><a href="#">Privacy Policy</a></li>
                                    <li><a href="#">Terms and Conditions</a></li>
                                    <li><a href="/contact">Support</a></li>
                                </ul>
                           </div>
                        </div><!-- end of col -->

                        <!-- col -->
                        <div class="sub-one-left col-lg-4 col-md-6 mt-lg-0 mt-md-5">
                            <h6>Subscribe to our Newsletter </h6>
                            
                            <form t-on-submit="newsletterSubscribtion" class="footer-newsletter">
                                <div class="">
                                    <input type="email" name="email" class="form-input" placeholder="Enter your email.." />
                                </div>
                                <button type="submit" class="btn">Subscribe</button>
                            </form>

                            <!-- <div class="powr-form-builder" id="bbab5bfa_1719361430"></div><script src="https://www.powr.io/powr.js?platform=html"></script> -->
                        </div><!-- end of col -->
                    
                    </div><!-- end of row -->
                
                </div><!-- end of container -->
         
            </div><!-- end of footer   -->
        
            <div class="below-section">
            
                <!-- container -->
                <div class="container">
                
                    <!-- row -->
                    <div class="copyright-footer row">
                
                        <!-- col -->
                        <div class="columns col-lg-6">
                            <ul class="social footer">
                                <li><a href="https://www.facebook.com/people/kobros-tech/61561209673066/"><span class="fa fa-facebook" aria-hidden="true"></span></a></li>
                                <li><a href="https://www.linkedin.com/company/kobros-tech/"><span class="fa fa-linkedin" aria-hidden="true"></span></a></li>
                                <li><a href="https://x.com/kobros_tech"><span class="fa fa-twitter" aria-hidden="true"></span></a></li>
                                <li><a href="https://github.com/kobros-tech/"><span class="fa fa-github" aria-hidden="true"></span></a></li>
                                <li><a href="https://youtube.com/@kobros-tech/"><span class="fa fa-youtube-play"></span></a> </li>
                                <li><a href="https://wa.me/254704836522"><span class="fa fa-whatsapp"></span></a> </li>
                                <!-- <li><a href="#"><span class="fa fa-google" aria-hidden="true"></span></a></li> -->
                                
                            </ul>
                        </div><!-- end of col -->
                
                        <!-- col -->
                        <div class="columns copy-right col-lg-6">
                            <p>© 2024 kobros-tech. All rights reserved. Design by <a href="https://w3layouts.com/" target="_blank">W3Layouts</a></p>
                        </div><!-- end of col -->
                    
                    </div><!-- end of row -->
                
                </div><!-- end of container -->
            </div>
    
            <!-- //titels-5 -->
            <!-- move top -->
            <button t-on-click="() => topFunction()" id="movetop" title="Go to top">
                    <span class="fa fa-long-arrow-up"></span>
            </button>
            <!-- /move top -->
            
        </section>
    `

    setup() {
        this.toast = useState({});

        onWillStart(() => {
            // When the user scrolls down 20px from the top of the document, show the button
            window.onscroll = function () {
                scrollFunction();
            };
        });
    }

    // When the user clicks on the button, scroll to the top of the document
    topFunction() {
        document.body.scrollTop = 0;
        document.documentElement.scrollTop = 0;
    }

    async newsletterSubscribtion(ev) {
        ev.preventDefault();
        const input = ev.target.querySelector("input[name='email']");
        const toast = document.querySelector("div[class='toast']");

        try {
            const response = await fetch("/subscribe/" + input.value);
            const data = await response.json();
            
            if (data.toast_type === "success") {
                this.toast.content = data.toast_content;
                $('.toast').toast('show');
            }
            else {
                throw new Error("Couldn't save the email");
            }
        }
        catch (error) {
            console.error('An error occurred:', error);
        }
        
    }
}
        