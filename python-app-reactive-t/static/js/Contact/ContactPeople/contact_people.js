const { Component, xml } = owl;

export class ContactPeople extends Component {
    static template = xml/* xml */ `
        <!-- /contact-form -->
	    <section class="w3l-contact-main">
		    <div class="contact-infhny py-2">
			    
                <!-- container -->
                <div class="container">
				
                    <!-- row -->
                    <div class="contact-grids row py-lg-2">
					
                        <!-- col -->
                        <div class="contact-gridhny col-lg-4">
                            <!-- <div class="con-gridhny-inf">
                                <h6>Bisiness</h6>
                                <p>#302, 5th Floor, ALHK-2247 ek, Settlers Lane, New York.</p>
                                <a href="mailto:alkobroslymohamed@gmail.com" class="link1 btn">alkobroslymohamed@gmail.com</a>
                            </div> -->
                        </div>
                        <!-- end of col -->

                        <!-- col -->
                        <div class="contact-gridhny col-lg-4 my-lg-0 my-4">
                            <div class="con-gridhny-inf text-center">
                                <h6>Mohamed Alkobrosli</h6>
                                <!-- <p>#37, 5th Floor, Al-Mosatahat St., Port-Said, Egypt.</p> -->
                                <p>CRM Manager</p>
                                <a href="mailto:mohamed@kobros-tech.com" class="link1 btn">mohamed@kobros-tech.com</a>
                            </div>
                        </div>
                        <!-- end of col -->

                        <!-- col -->
                        <div class="contact-gridhny col-lg-4">
                            <!-- <div class="con-gridhny-inf">
                                <h6>Career</h6>
                                <p>#302, 5th Floor, ALHK-2247 ek, Settlers Lane, New York.</p>
                                <a href="mailto:alkobroslymohamed@gmail.com" class="link1 btn">alkobroslymohamed@gmail.com</a>
                            </div> -->
                        </div>
                        <!-- end of col -->

				    </div><!-- end of row -->
			
                </div><!-- container -->
	    
            </div>
        </section>
	<!-- //contact-form -->    
    `
    
}

