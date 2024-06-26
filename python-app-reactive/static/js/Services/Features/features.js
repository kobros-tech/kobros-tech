const { Component, xml } = owl;

export class Features extends Component {
    static template = xml/* xml */ `
        <div id="page">
		    <section class="features-4">
			    <div class="features4-block py-5">
				
                    <!-- container -->
                    <div class="container py-lg-5">
					    <h6>We are the best</h6>
					    <h3 class="hny-title mb-0 text-center">What We Offering <span class="dot-1">.</span></h3>
					    <p class="what-para text-center mb-5">
                            Are you looking to create an eye-catching, cutting edge
						    website &amp; ERP system for your business.
                        </p>
					    
                        <!-- row -->
                        <div class="features4-grids text-center row mt-5">
						    <div class="col-lg-4 col-md-6 features4-grid">
							    <div class="features4-grid-inn">
								    <span class="fa fa-bullhorn icon-fea4" aria-hidden="true"></span>
								    <h5><a href="#URL">Digital Campaign</a></h5>
								    <p>We can integrate your Odoo ERP with your business emails to apply automation.</p>
									<p>even more you can have your own free mail server and save money for sending dozens of mails to your target customers.</p>
							    </div>
						    </div>
						    <div class="col-lg-4 col-md-6 features4-grid sec-features4-grid">
							    <div class="features4-grid-inn">
								    <span class="fa fa-umbrella icon-fea4" aria-hidden="true"></span>
								    <h5><a href="#URL">Advanced Security</a></h5>
								    <p>Secure your webpages and provide your customers with satisfication by setting up SSL certificate and also by enabling secure HTTPS connection.</p>
									<p>Protect the web app by employing the NGINX proxy server, and also blocking all port gates from outside requests.</p>
									<p>Protect the database with highest security by blocking outside sources and enabling only the server self connection.</p>
							    </div>
						    </div>
						    <div class="col-lg-4 col-md-6 features4-grid">
							    <div class="features4-grid-inn">
								    <span class="fa fa-lightbulb-o icon-fea4" aria-hidden="true"></span>
								    <h5><a href="#URL">Easy &amp; Professional Setup</a></h5>
								    <p>We do each setup by our hand, so each of our customers get a unique and professional product, so we appreciate what we provide as much as we appreciate hand made products.</p>
									<p>We prefer to estabish a strong and clean base ground before we start doing the production, and this enables us to solve unexpected furure bugs before they arise.</p>
							    </div>
						    </div>
					    </div><!-- row -->

				    </div><!-- container -->
			    </div>
		    </section>
	    </div>    
    `
    
}

