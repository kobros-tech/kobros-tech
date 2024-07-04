const { Component, xml } = owl;

export class ServicesInBrief extends Component {
    static template = xml/* xml */ `
        <section class="w3l-services-sec-6">
		    <div class="services-sec-6-main py-5">
			
                <!-- container -->
			    <div class="container py-lg-5">
				
                    <!-- row -->
                    <div class="row services-second-part">

                        <!-- col -->
					    <div class="col-lg-6 ser-hny-grids">
						    <h3 class="hny-title">What We Do <span class="dot-1">.</span></h3>
						    <p>We can build light single page websites &amp; applications that are the most advanced to minimize loading and to give the customer interactive experience. Common frameworks for user interface reactivity are: Vue.js, React, and the most recent &amp; powerful &amp; light &amp; superfast framework that we use is: OWL.</p>
						
                            <!-- row -->
                            <div class="row sub-hny-grids mt-lg-5 mt-4">
							    <div class="col-md-6 subhny-gd mt-md-0 mt-4">
								    <h5>Customization &amp; Development</h5>
								    <p>We focus mainly on ERP customers who need most of our services, and especially who are using Odoo ERP, as we can build custom modules, implement, and install Odoo app ERP on the cloud.</p>
							    </div>
							    <div class="col-md-6 subhny-gd mt-md-0 mt-4">
								    <h5>Systems Administration &amp; Bug Fixing</h5>
								    <p>We can solve any bugs with your system including:</p>
									<p><span>🔸 </span>frontend issues</p>
									<p><span>🔸 </span>backend issues</p>
									<p><span>🔸 </span>operating system issues</p>
									<p><span>🔸 </span>cybersecurity issues</p>
									<p><span>🔸 </span>loading time issues</p>
							    </div>
						    </div><!-- end of row -->

						    <a href="http://blog.kobros-tech.com" class="read-more-btn btn mt-lg-5 mt-4">Read More</a>
					    </div><!-- end of col -->

                        <!-- col -->
					    <div class="col-lg-6 ser-hny-img mt-lg-0 mt-5">
						    <img src="static/images/bg.jpg" class="img-fluid" alt=""/>
					    </div><!-- end of col -->
				
                    </div><!-- end of row -->
			
                </div><!-- end of container -->
		
            </div>
	    </section>    
    `

}

