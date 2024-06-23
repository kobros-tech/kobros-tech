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
						    <p>
                                Aliquam blandit vel sapien eget aliquam. Phasellus eget volutpat et, libero justo
							    pulvinar et. Lorem ipsum dolor sit amet,Ea consequuntur .Ea consequuntur illum
							    facere aperiam sequi optio elit.
                            </p>
						
                            <!-- row -->
                            <div class="row sub-hny-grids mt-lg-5 mt-4">
							    <div class="col-md-6 subhny-gd mt-md-0 mt-4">
								    <h5>Strategy &amp; Research.</h5>
								    <p>Dolor sed amet illum ut facere sed aperiam sequi optio consectetur.</p>
							    </div>
							    <div class="col-md-6 subhny-gd mt-md-0 mt-4">
								    <h5>Design &amp; Development.</h5>
								    <p>Aperiam sequi init consequuntur illum, libero justo pulvinar et.</p>
							    </div>
						    </div><!-- end of row -->

						    <a href="#" class="read-more-btn btn mt-lg-5 mt-4">Read More</a>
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

