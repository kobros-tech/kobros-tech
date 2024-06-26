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
                            <p class="my-4" style="font-size: 20px">
                                We are an ampitious entity which seeks to provide customers with the highest quality and the most recent services.
                            </p>
                            <p class="mb-4" style="font-size: 20px">
                                We can build light single page websites &amp; applications that are the most advanced to minimize loading and to give the customer interactive experience.
                                <br/>
                                Common frameworks for user interface reactivity are: Vue.js, React, and the most recent &amp; powerful &amp; light &amp; superfast framework that we use is: OWL.
                            </p>
                            <div class="read">
                                <a href="http://blog.kobros-tech.com" class="read-more-btn btn">Read More</a>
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

