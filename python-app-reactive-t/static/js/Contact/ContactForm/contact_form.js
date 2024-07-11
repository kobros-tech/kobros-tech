const { Component, xml, useState, onWillStart } = owl;
import { t } from "../main.js";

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
                            <p>We're here to answer any questions you may have and create an effective solution for your instructional needs.</p>
                            
                            <!-- kobros -->
                            <!-- <div class="powr-form-builder" id="f96178c1_1648331684"></div> -->

                            <t t-if="alert.IsShown">
                                <div class="alert alert-success" role="alert" >
                                    <button type="button" t-on-click="hideAlert" class="ml-2 mb-1 close" aria-label="Close">
                                        <span aria-hidden="true">&#215;</span>
                                    </button>
                                    <p><t t-out="alert.emailMessage"/></p>
                                </div>
                            </t>
                            <!-- kobros -->
                            
                            <form t-on-submit="jsonPostForm" class="signin-form mt-lg-5 mt-4">
                                <div class="input-grids">
                                    <input type="text" name="name" placeholder="Full name" class="contact-input" />
                                    <input type="email" name="email" required="" placeholder="Your email" class="contact-input" />
                                    <input type="text" name="subject" placeholder="Subject" class="contact-input" />
                                    <input type="number" name="phone" placeholder="Phone number" class="contact-input" />
                                </div>
                                <div  class="form-input">
                                    <textarea name="message" placeholder="Type your message here" required=""></textarea>
                                </div>
                                <!-- <div  class="form-input mb-5">
                                    <label class="container">
                                        <p>Send me a copy <a href="#">privacy policy.</a></p>
                                        <input type="checkbox"/>
                                        <span class="checkmark"></span>
                                    </label>
                                </div> -->
                                <button class="btn submit">Send Message</button>
                            </form>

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

    static components = {
        
    };

    setup() {
        this.alert = useState({});
        this.alert.IsShown = false;

        onWillStart(async () => {
            this.alert.emailMessage = await t("Thanks for your message");
        })
    }
    
    async jsonPostForm(ev) {
        ev.preventDefault();
        const name = ev.target.querySelector("input[name='name']");
        const email = ev.target.querySelector("input[name='email']");
        const subject = ev.target.querySelector("input[name='subject']");
        const phone = ev.target.querySelector("input[name='phone']");
        const message = ev.target.querySelector("textarea[name='message']");

        const data_sent = {
            name: name.value,
            email: email.value,
            subject: subject.value,
            phone: phone.value,
            message: message.value,
        };

        try {
            const response = await fetch("/json_post_form",{
                headers: {
                    "Content-type": "application/json",
                },
                body: JSON.stringify(data_sent),
                method: 'POST',
            });
            const data_received = await response.json();
            
            if (data_received.result) {
                this.alert.IsShown = true;
            }
            else {
                throw new Error("Couldn't send the email");
            }
        }
        catch (error) {
            console.error('An error occurred:', error);
        }
    }

    hideAlert(ev) {
        this.alert.IsShown = false;
    }
}

