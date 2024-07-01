const { Component, xml } = owl;
import { useStore } from "../store.js";

export class Specification6 extends Component {
    static template = xml/* xml */ `
        <section class="w3l-specification-6">
	        <!-- /specification-6-->
	        <div class="specification-6-mian">

                <!-- container -->
                <div class="container-fluid">

                    <!-- row -->
					<div class="align-counter-6-inf-cols row">

                        <!-- col -->
						<div class="counter-6-inf-left2 col-lg-6">
						</div><!-- end of col -->
						
                        <!-- col -->
                        <div class="counter-6-inf-right counter-6-inf-right2 col-lg-6">
                            <h3 class="hny-title">ERP System Design &amp; Development</h3>
                            <p class="pr-lg-5" style="font-size: 20px">
                                Install your Odoo ERP system on the cloud for both versions: 
                            </p>
                            <p class="pr-lg-5" style="font-size: 18px">
                                <div class="row">
                                    <div class="col-lg-6 column">🔷 Community</div>
                                    <div class="col-lg-6 column">🔶 Enterprise</div>
                                </div>
                            </p>
    
                            <p class="pr-lg-5" style="font-size: 20px">
                                Create two virtual environments for your business app: 
                            </p>
                            <p class="pr-lg-5" style="font-size: 18px">
                                <div class="row">
                                    <div class="col-lg-6 column">🧚 a real one for production</div>
                                    <div class="col-lg-6 column">🧞 a copy staging one for testing</div>
                                </div>
                            </p>

                            <p class="pr-lg-5" style="font-size: 20px">
                                In addition, because our team members contribute to Odoo Community development, we can handle challenges that your ERP system face and we can solve any bugs with your system including: 
                            </p>
                            <p class="pr-lg-5" style="font-size: 18px">
                                <div class="row">
                                    <div class="col-lg-6 column">
                                        <span>🚧 frontend issues</span><br/>
                                        <span>🚧 backend issues</span><br/>
                                        <span>🚧 operating system issues</span><br/>
                                    </div>
                                    <div class="col-lg-6 column">
                                        <span>🚧 cybersecurity issues</span><br/>
                                        <span>🚧 loading time issues</span><br/>
                                    </div>
                                </div>
                            </p>

                            <div class="calltoaction-text-info mt-lg-4 mt-3">
                                <div class="column-1">
                                    <a href="#content_container" t-att-data-for_input_id="sections[1].id" t-on-click="checkInput">
                                        <span class="fa fa-snowflake-o" aria-hidden="true"></span> Operating System Adinistration
                                    </a>
                                    <a href="#content_container" t-att-data-for_input_id="sections[0].id" t-on-click="checkInput">
                                        <span class="fa fa-snowflake-o" aria-hidden="true"></span> Installing &amp; Upgrading &amp; Creating Modules
                                    </a>
                                    <a href="#content_container"><span class="fa fa-snowflake-o" aria-hidden="true"></span> Digital Marketing Tools</a>
                                </div>
                                <div class="column-1">
                                    <a href="#content_container" t-att-data-for_input_id="sections[0].id" t-on-click="checkInput">
                                        <span class="fa fa-snowflake-o" aria-hidden="true"></span> Report Analysis &amp; Report Design 
                                    </a>
                                    <a href="#content_container" t-att-data-for_input_id="sections[0].id" t-on-click="checkInput">
                                        <span class="fa fa-snowflake-o" aria-hidden="true"></span> Data Analysis with Interactive Dashboard
                                    </a>
                                    <a href="#content_container" t-att-data-for_input_id="sections[2].id" t-on-click="checkInput">
                                        <span class="fa fa-snowflake-o" aria-hidden="true"></span> Bug Fixing &amp; Issue Solving
                                    </a>
                                </div>
                            </div>
                            <div class="buttons">
                                <a href="http://blog.kobros-tech.com" class="read-more-btn btn">Read More</a>
                                <a href="http://blog.kobros-tech.com" class="read-more-btn2 btn">More Info</a>
                            </div>
						</div><!-- end of col -->
					
                    </div><!-- end of row -->

                </div><!-- end of container -->
                
            </div>
        </section>
    `

    setup() {
        this.store = useStore();
        this.sections = this.store.storeSections;
    }

    checkInput(ev) {
        let id = ev.target.dataset.for_input_id;
        this.store.checkInput(id);
    }
}

