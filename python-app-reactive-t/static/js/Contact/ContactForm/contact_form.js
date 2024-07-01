const { Component, xml } = owl;

export class ContactForm extends Component {
    static template = xml/* xml */ `
        <!-- /contact-form -->
	    <section class="w3l-contact-main">
		    <div class="contact-infhny py-2">
			
                <!-- container -->
                <div class="container">

                    <!-- row -->
                    <div class="contact-grids row py-lg-2">
                        
                        <!-- col -->
                        <div class="contact-left col-lg-6">
                            <img src="static/images/contact-sec.jpg" alt="" class="img-fluid"/>
                        </div><!-- end of col -->
                        
                        <!-- col -->
                        <div class="contact-right col-lg-6 pl-lg-4">
                            <h3>Contact</h3>
                            <h4>Everything Start With A Hello!</h4>
                            <p>We’re here to answer any questions you may have and create an effective solution for your instructional needs.</p>
                            
                            <!-- kobros -->
                            <div class="powr-form-builder" id="f96178c1_1648331684"></div>
                            <!-- kobros -->
                            
                            <!-- <form action="https://sendmail.w3layouts.com/submitForm" method="post" class="signin-form mt-lg-5 mt-4">
                                <div class="input-grids">
                                    <input type="text" name="w3lName" placeholder="Full name" class="contact-input" />
                                    <input type="email" name="w3lSender" placeholder="Your email" class="contact-input" />
                                    <input type="text" name="w3lSubect" placeholder="Subject" class="contact-input" />
                                    <input type="number" name="w3lPhone" placeholder="Phone number" class="contact-input" />
                                </div>
                                <div  class="form-input">
                                    <textarea name="w3lMessage" placeholder="Type your message here" required=""></textarea>
                                </div>
                                <div  class="form-input mb-5">
                                    <label class="container"><p>Send me a copy <a href="#">privacy policy.</a></p>
                                        <input type="checkbox">
                                        <span class="checkmark"></span>
                                    </label>
                                    </div>
                                <button class="btn submit">Send Message</button>
                            </form> -->

                        </div><!-- end of col -->

                    </div><!-- end of row -->

                </div><!-- end of container -->

		    </div>
		
            <!-- <div class="map-hny">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3411.0851347730663!2d32.27158021466705!3d31.246066467762635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xd73ebc1faa02e235!2zMzHCsDE0JzQ1LjgiTiAzMsKwMTYnMjUuNiJF!5e0!3m2!1sen!2sus!4v1648345726438!5m2!1sen!2sus" style="border:0" allowfullscreen=""></iframe>
            </div> -->
	    </section>
	    <!-- //contact-form -->
    `
    
}

