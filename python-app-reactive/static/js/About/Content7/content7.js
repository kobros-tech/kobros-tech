const { Component, xml } = owl;

export class Content7 extends Component {
    static template = xml/* xml */ `
        <section class="w3l-content-12-main">
        	<!-- /content-6-section -->
	        <div class="content-12 text-left py-5">
		
                <!-- container -->
                <div class="container py-lg-5">
			        <div class="content-info-tabs">
				        <input id="tab1" type="radio" name="tabs">checked</input>
                        <label class="tabtle" for="tab1">Digital Media</label>
                        <input id="tab2" type="radio" name="tabs"/>
                        <label class="tabtle" for="tab2">Mobile Apps</label>
                        <input id="tab3" type="radio" name="tabs"/>
                        <label class="tabtle" for="tab3">Branding</label>
				
                        <!-- section -->
                        <section id="content1" class="tab-content">
                            <div class="row content12 align-items-center">
                                <div class="col-lg-6 column">
                                    <h6 class="content-heading">Customized digital media solutions</h6>
                                    <p class="content-para">Lorem ipsum dolor sit amet,Ea consequuntur illum facere aperiam
                                            sequi optio consectetur.Ea consequuntur illum facere aperiam sequi optio consectetur adipisicing elitFuga, suscipit totam animi consequatur saepe blanditiis.Lorem ipsum dolor sit amet,Ea consequuntur illum facere aperiam sequi optio consectetur adipisicing elit..</p>
                                </div>
                                <div class="col-lg-6 column">
                                    <img src="static/images/tab1.jpg" class="img-fluid" alt=""/>
                                </div>

                            </div>
                        </section><!-- end of section -->

                        <!-- section -->
                        <section id="content2" class="tab-content">
                            <div class="row content12 align-items-center">
                                <div class="col-lg-6 column">
                                    <h6 class="content-heading">Responsive web design experts</h6>
                                    <p class="content-para">Lorem ipsum dolor sit amet,Ea consequuntur illum facere aperiam
                                        sequi optio consectetur.Ea consequuntur illum facere aperiam sequi optio consectetur adipisicing elitFuga, suscipit totam animi consequatur saepe blanditiis.Lorem ipsum dolor sit amet,Ea consequuntur illum facere aperiam sequi optio consectetur adipisicing elit..</p>
                                </div>
                                <div class="col-lg-6 column">
                                    <img src="static/images/tab2.jpg" class="img-fluid" alt=""/>
                                </div>
                            </div>
                        </section><!-- end of section -->

                        <!-- section -->
                        <section id="content3" class="tab-content">
                            <div class="row content12 align-items-center">
                                <div class="col-lg-6 column">
                                    <h6 class="content-heading">Custom application development</h6>
                                    <p class="content-para">Lorem ipsum dolor sit amet,Ea consequuntur illum facere aperiam
                                            sequi optio consectetur.Ea consequuntur illum facere aperiam sequi optio consectetur adipisicing elitFuga, suscipit totam animi consequatur saepe blanditiis.Lorem ipsum dolor sit amet,Ea consequuntur illum facere aperiam sequi optio consectetur adipisicing elit..</p>
                                </div>
                                <div class="col-lg-6 column">
                                    <img src="static/images/tab3.jpg" class="img-fluid" alt=""/>
                                </div>
                            </div>
                        </section><!-- end of section -->
			
                    </div>
		        </div>
	        </div>
        </section>    
    `

}

