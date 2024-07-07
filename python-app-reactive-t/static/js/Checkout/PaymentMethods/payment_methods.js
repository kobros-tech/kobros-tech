const { Component, xml, onWillStart, onMounted } = owl;
import { DialogModal } from "../../DialogModal/dialog_modal.js";
import { loadJS } from "../../loadJS.js";

export class PaymentMethods extends Component {
    static template = xml/* xml */ `
        <section class="w3l-contact-main">
		    <div class="contact-infhny py-5">
			
                <!-- container -->
                <div class="container">
				
                    <!-- row -->
                    <div class="contact-grids row py-lg-5">
                        <div class="col-lg-6 pl-lg-4">
                            <h3>Pay for our services</h3>
                            <h4>Thanks for dealing with us!</h4>
                        </div>
                    </div><!-- end of row -->

                    <!-- row -->
                    <div class="contact-grids row">
                        <div class="col-lg-6 pl-lg-4">
                            <h5>Our available payment methods:</h5>
                        </div>
                    </div><!-- end of row -->

                    <!-- row -->
                    <div class="contact-grids row text-center">

                        <!-- col -->
                        <div class="contact-gridhny col-lg-12 py-2">
                            <div class="con-gridhny-inf">
                                <div class="specification-icon">
                                    <h6>PayPal <span class="fa fa-paypal"></span></h6>
                                </div>
                                <div class="specification-info">
                                    <p>If you are using PayPal click on this button</p>
                                    <a href="https://www.paypal.me/mohamedalkobrosli1" target="_blank">
                                        <button class="btn btn-lg btn-link btn-outline-light">mohamedalkobrosli1</button>
                                    </a>
                                </div>
                            </div>
                        </div><!-- end of col -->

                        <!-- col -->
                        <div class="contact-gridhny col-lg-12 my-lg-2 my-2">
                            <div class="con-gridhny-inf">
                                <div class="specification-icon">
                                    <h6>Bank Transfer in Europe <span class="fa fa-bank"></span></h6>
                                </div>
                                <div class="specification-info">
                                    <p>If you have a bank account in European Union click on this button</p>
                                    
                                    <DialogModal data_obj="bank_EU">
                                        <t t-set-slot="dialog_header">
                                            <label class="control-label"><span class="fa fa-bank"></span> <strong>European Union</strong> Bank Details:</label>
                                        </t>
                                        <t t-set-slot="dialog_body">
                                            <div>
                                                <h4>Banking Circle S.A.</h4>
                                                <h5><strong>BIC:</strong><span class="ml-1">BCIRLULL</span></h5>
                                                <h5><strong>IBAN:</strong><span class="ml-1">LU444080000097803951</span></h5>
                                                <h5><strong>Beneficiary name:</strong><span class="ml-1">Mohamed Alkobrosli</span></h5>
                                            </div>
                                        </t>
                                    </DialogModal>
                                    
                                    <button data-toggle="modal" t-attf-data-target=".dialog_modal_component_{{ bank_EU.id }}" class="show btn btn-outline-dark">Show Bank Details</button>
                                </div>
                            </div>
                        </div><!-- end of col -->

                        <!-- col -->
                        <div class="contact-gridhny col-lg-12 my-lg-2 my-2">
                            <div class="con-gridhny-inf">
                                <div class="specification-icon">
                                    <h6>Bank Transfer in USA <span class="fa fa-bank"></span></h6>
                                </div>
                                <div class="specification-info">
                                    <p>If you have a bank account in United States click on this button</p>
                                    
                                    <DialogModal data_obj="bank_USA">
                                        <t t-set-slot="dialog_header">
                                            <label class="control-label"><span class="fa fa-bank"></span> <strong>United States</strong> Bank Details:</label>
                                        </t>
                                        <t t-set-slot="dialog_body">
                                            <div>
                                                <h4>First Century Bank</h4>
                                                <h5><strong>Routing (ABA):</strong><span class="ml-1">061120084</span></h5>
                                                <h5><strong>Account number:</strong><span class="ml-1">4030000015411</span></h5>
                                                <h5><strong>Beneficiary name:</strong><span class="ml-1">Mohamed Alkobrosli</span></h5>
                                            </div>
                                        </t>
                                    </DialogModal>
                                    
                                    <button data-toggle="modal" t-attf-data-target=".dialog_modal_component_{{ bank_USA.id }}" class="show btn btn-outline-dark">Show Bank Details</button>
                                </div>
                            </div>
                        </div><!-- end of col -->

                        <!-- col -->
                        <div class="contact-gridhny col-lg-12 my-lg-2 my-2">
                            <div class="con-gridhny-inf">
                                <div class="specification-icon">
                                    <h6>Bank Transfer in UK <span class="fa fa-bank"></span></h6>
                                </div>
                                <div class="specification-info">
                                    <p>If you have a bank account in United Kingdom click on this button</p>

                                    <DialogModal data_obj="bank_UK">
                                        <t t-set-slot="dialog_header">
                                            <label class="control-label"><span class="fa fa-bank"></span> <strong>United Kingdom</strong> Bank Details:</label>
                                        </t>
                                        <t t-set-slot="dialog_body">
                                            <div>
                                                <h4>Barclays</h4>
                                                <h5><strong>Sort code:</strong><span class="ml-1">231486</span></h5>
                                                <h5><strong>Account number:</strong><span class="ml-1">14745159</span></h5>
                                                <h5><strong>Beneficiary name:</strong><span class="ml-1">Mohamed Alkobrosli</span></h5>
                                            </div>
                                        </t>
                                    </DialogModal>
                                    
                                    <button data-toggle="modal" t-attf-data-target=".dialog_modal_component_{{ bank_UK.id }}" class="show btn btn-outline-dark">Show Bank Details</button>
                                </div>
                            </div>
                        </div><!-- end od col -->

                        <!-- kobros -->
                        <!-- block for Google Pay button -->
                        <div class="contact-gridhny col-lg-12 py-2">
                            <div id="container"></div>
                        </div>
                        <!-- kobros -->

				    </div><!-- end of row -->

			    </div><!-- end of container -->
            
		    </div>
	    </section>

        <!-- <script async=""
        src="https://pay.google.com/gp/p/js/pay.js"
        onload="onGooglePayLoaded()"></script> -->

        <!-- <script src="static/js/app.js"></script> -->
    `

    static components = {
        DialogModal,
    }

    bank_EU = { id: 1 };
    bank_USA = { id: 2 };
    bank_UK = { id: 3 };

    banks = [
        {
            id: 0,
            region: {
                zone: "",
                bank_name: "",
            },
            keyword: {
                key: "",
                code: "",
            },
            target: {
                key: "",
                name: "",
            },
        },
    ]

    setup() {
        onMounted(() => {

            // Define files URLs
            const googlePayURL = 'https://pay.google.com/gp/p/js/pay.js';
            const googlePayApp = 'static/js/app.js';

            // Load Google module first
            loadJS(`${googlePayURL}`);

            // Once module is loaded, load our payment app
            document.querySelector(`script[src="${googlePayURL}"]`).addEventListener("load", () => {
                loadJS(`${googlePayApp}`);

                // Once payment app is loaded call onGooglePayLoaded function
                document.querySelector(`script[src="${googlePayApp}"]`).addEventListener("load", () => {
                    onGooglePayLoaded();
                });
            });

        });
    }
}

