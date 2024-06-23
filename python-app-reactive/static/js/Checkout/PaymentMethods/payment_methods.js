const { Component, xml, onWillStart, onMounted } = owl;

export class DialogWindow extends Component {
    static template = xml/* xml */ `
        <dialog class="rounded" id="dialog_europe">
            <div>
                <h4>Banking Circle S.A.</h4>
                <h5><strong>BIC: </strong>BCIRLULL</h5>
                <h5><strong>IBAN: </strong>LU444080000097803951</h5>
                <h5><strong>Beneficiary name: </strong>Mohamed Alkobrosli</h5>
            </div>
            <div>
                <button id="close_europe" value="close" class="btn btn-secondary">close</button>
            </div>
        </dialog>
    `
}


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
                                        <button class="btn btn-primary">mohamedalkobrosli1</button>
                                    </a>
                                </div>
                            </div>
                        </div><!-- end of col -->

                        <!-- col -->
                        <div class="contact-gridhny col-lg-4 my-lg-0 my-4">
                            <div class="con-gridhny-inf">
                                <div class="specification-icon">
                                    <h6>Bank Transfer in Europe <span class="fa fa-bank"></span></h6>
                                </div>
                                <div class="specification-info">
                                    <p>If you have a bank account in Europe click on this button</p>
                                    
                                    <DialogWindow/>
                                    
                                    <button id="show_europe" class="show btn btn-info">Show Bank Details</button>
                                </div>
                            </div>
                        </div><!-- end of col -->

                        <!-- col -->
                        <div class="contact-gridhny col-lg-4 my-lg-0 my-4">
                            <div class="con-gridhny-inf">
                                <div class="specification-icon">
                                    <h6>Bank Transfer in USA <span class="fa fa-bank"></span></h6>
                                </div>
                                <div class="specification-info">
                                    <p>If you have a bank account in USA click on this button</p>
                                    <dialog class="rounded" id="dialog_usa">
                                        <div>
                                            <h4>First Century Bank</h4>
                                            <h5><strong>Routing (ABA): </strong>061120084</h5>
                                            <h5><strong>Account number: </strong>4030000015411</h5>
                                            <h5><strong>Beneficiary name: </strong>Mohamed Alkobrosli</h5>
                                        </div>
                                        <div>
                                            <button id="close_usa" value="close" class="btn btn-secondary">close</button>
                                        </div>
                                    </dialog>
                                    
                                    <button id="show_usa" class="show btn btn-info">Show Bank Details</button>
                                </div>
                            </div>
                        </div><!-- end of col -->

                        <!-- col -->
                        <div class="contact-gridhny col-lg-4 my-lg-0 my-4">
                            <div class="con-gridhny-inf">
                                <div class="specification-icon">
                                    <h6>Bank Transfer in UK <span class="fa fa-bank"></span></h6>
                                </div>
                                <div class="specification-info">
                                    <p>If you have a bank account in United Kingdom click on this button</p>
                                    <dialog class="rounded" id="dialog_uk">
                                        <div>
                                            <h4>Barclays</h4>
                                            <h5><strong>Sort code: </strong>231486</h5>
                                            <h5><strong>Account number: </strong>14745159</h5>
                                            <h5><strong>Beneficiary name: </strong>Mohamed Alkobrosli</h5>
                                        </div>
                                        <div>
                                            <button id="close_uk" value="close" class="btn btn-secondary">close</button>
                                        </div>
                                    </dialog>
                                    
                                    <button id="show_uk" class="show btn btn-info">Show Bank Details</button>
                                </div>
                            </div>
                        </div><!-- end od col -->

                        <!-- kobros -->
                        <!-- block for Google Pay button -->
                        <div class="contact-gridhny col-lg-12 py-2">
                            <!-- <div id="container"></div> -->
                        </div>
                        <!-- kobros -->

				    </div><!-- end of row -->

			    </div><!-- end of container -->
            
		    </div>
	    </section>    
    `

    static components = { 
        DialogWindow,
    }

    setup() {
        
        onMounted(() => {
            // Europe
            const dialogEurope = document.getElementById("dialog_europe");
            const showBtnEurope = document.getElementById("show_europe");
            const closeBtnEurope = document.getElementById("close_europe");

            showBtnEurope.addEventListener("click", () => {
                dialogEurope.showModal();
            });

            closeBtnEurope.addEventListener("click", () => {
                dialogEurope.close();
            });

            // USA
            const dialogUSA = document.getElementById("dialog_usa");
            const showBtnUSA = document.getElementById("show_usa");
            const closeBtnUSA = document.getElementById("close_usa");

            showBtnUSA.addEventListener("click", () => {
                dialogUSA.showModal();
            });

            closeBtnUSA.addEventListener("click", () => {
                dialogUSA.close();
            });

            // UK
            const dialogUK = document.getElementById("dialog_uk");
            const showBtnUK = document.getElementById("show_uk");
            const closeBtnUK = document.getElementById("close_uk");

            showBtnUK.addEventListener("click", () => {
                dialogUK.showModal();
            });

            closeBtnUK.addEventListener("click", () => {
                dialogUK.close();
            }); 
        });
    }
}

