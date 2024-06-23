const { Component, xml } = owl;

export class Content6 extends Component {
    static template = xml/* xml */ `
        <section class="w3l-wecome-content-6">
	        <!-- /content-6-section -->
	        <div class="ab-content-6-mian py-5">

                <!-- container -->
                <div class="container py-lg-5">
					<div class="welcome-grids row">
                        <div class="col-lg-6 mb-lg-0 mb-5">
                            <h3 class="hny-title">Hello Buddy..!<br/>Welcome to kobros-tech<span class="dot-1">.</span></h3>
                            <p class="my-4">
                                Excepteur sint occaecat non proident, sunt in culpa quis. Phasellus lacinia id erat eu ullamcorper. Nunc id ipsum fringilla,
                                gravida felis vitae. Phasellus lacinia id, sunt in culpa quis. Phasellus lacinia
                            </p>
                            <p class="mb-4">Excepteur sint occaecat non proident, sunt in culpa quis. Phasellus lacinia id erat eu ullamcorper. Nunc id ipsum fringilla.</p>
                            <div class="read">
                                <a href="/about" class="read-more-btn btn">Read More</a>
                            </div>	
                        </div>
                        <div class="col-lg-3 col-md-4 col-6 welcome-image">
                            <img src="static/images/ab1.jpg" class="img-fluid" alt="" />
                        </div>	
                        <div class="col-lg-3 col-md-4 col-6 welcome-image">
                            <img src="static/images/ab2.jpg" class="img-fluid" alt="" />
                        </div>
                    </div>	
                </div><!-- end of container -->

            </div>
        </section>
    `

}

