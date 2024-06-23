const { Component, xml } = owl;
import { DialogModal } from "../../DialogModal/dialog_modal.js";


export class Portfolio extends Component {
    static template = xml/* xml */ `
        <section class="w3-gallery">
	        <div class="porfolio-inf py-5">
		        
                <!-- container -->
                <div class="container py-lg-5">
                    <h3 class="hny-title text-center">Our Portfolio <span class="dot-1">.</span></h3>
                    <ul class="portfolio-categ filter my-md-5 my-4 p-0 text-center">
                        <li class="port-filter all active">
                            <a href="#">All</a>
                        </li>
                        <li class="cat-item-1">
                            <a href="#" title="Category 1">Mail Server</a>
                        </li>
                        <li class="cat-item-2">
                            <a href="#" title="Category 2">Web APPs</a>
                        </li>
                        <li class="cat-item-3">
                            <a href="#" title="Category 3">SSL Encryption</a>
                        </li>
                        <li class="cat-item-4">
                            <a href="#" title="Category 4">Custom Modules</a>
                        </li>
                    </ul>
                    <ul class="portfolio-area clearfix p-0 m-0 row">
                        
                        <!-- loop through all images -->
                        <t t-foreach="images" t-as="image" t-key="image.id">

                        <li class="portfolio-item2 content" t-attf-data-id="id-{{ image.id }}" t-attf-data-type="cat-item-{{ image.id }}">
                            <span class="image-block">
                                <a class="image-zoom" type="button" data-toggle="modal" t-att-href="image.src" t-attf-data-target=".dialog_modal_component_{{ image.id }}" data-gal="prettyPhoto[gallery]">
                                    <div class="content-overlay"></div>
                                    <img t-att-src="image.src" class="img-fluid" alt="portfolio-img"/>
                                
                                    <div class="content-details fadeIn-bottom">
                                        <h3 class="content-title"><t t-out="image.description"/></h3>
                                    </div>
                                </a>
                            </span>
                        </li>
                        <DialogModal data_obj="image">
                            <t t-set-slot="dialog_body">
                                <img t-att-src="image.src" class="img-fluid" alt="portfolio-img"/>
                                <div class="content-details fadeIn-bottom">
                                    <label class="control-label"><t t-out="image.description"/></label>
                                </div>
                            </t>
                        </DialogModal>
                        <!-- <li class="portfolio-item2 content" data-id="id-2" data-type="cat-item-3">
                            <span class="image-block">
                                <a class="image-zoom" type="button" data-toggle="modal" t-attf-data-target=".dialog_modal_component_{{ images[0].id }}" data-gal="prettyPhoto[gallery]">
                                    <div class="content-overlay"></div>
                                    <img src="static/images/p8.png" class="img-fluid" alt="portfolio-img"/>
                                    <div class="content-details fadeIn-bottom">
                                        <h3 class="content-title">Encrypt Connection</h3>
                                    </div>
                                </a>
                            </span>
                        </li>
                        <li class="portfolio-item2 content" data-id="id-3" data-type="cat-item-3">
                            <span class="image-block">
                                <a class="image-zoom" href="static/images/p10.png" data-gal="prettyPhoto[gallery]">
                                    <div class="content-overlay"></div>
                                    <img src="static/images/p10.png" class="img-fluid" alt="portfolio-img"/>
                                    <div class="content-details fadeIn-bottom">
                                        <h3 class="content-title">Encrypt Connection</h3>
                                    </div>
                                </a>
                            </span>
                        </li>
                        <li class="portfolio-item2 content" data-id="id-4" data-type="cat-item-2">
                            <span class="image-block">
                                <a class="image-zoom" href="static/images/p9.png" data-gal="prettyPhoto[gallery]">
                                    <div class="content-overlay"></div>
                                    <img src="static/images/p9.png" class="img-fluid" alt="portfolio-img"/>
                                    <div class="content-details fadeIn-bottom">
                                        <h3 class="content-title">Host Web Apps</h3>
                                    </div>
                                </a>
                            </span>
                        </li>
                        <li class="portfolio-item2 content" data-id="id-5" data-type="cat-item-4">
                            <span class="image-block">
                            
                                <a class="image-zoom" href="static/images/p11.png" data-gal="prettyPhoto[gallery]">
                                    <div class="content-overlay"></div>
                                    <img src="static/images/p11.png" class="img-fluid" alt="portfolio-img"/>
                                    <div class="content-details fadeIn-bottom">
                                        <h3 class="content-title">Customize Odoo Code</h3>
                                    </div>
                                </a>
                            </span>
                        </li>
                        <li class="portfolio-item2 content" data-id="id-2" data-type="cat-item-4">
                            <span class="image-block">
                                <a class="image-zoom" href="static/images/p12.png" data-gal="prettyPhoto[gallery]">
                                    <div class="content-overlay"></div>
                                    <img src="static/images/p12.png" class="img-fluid" alt="portfolio-img"/>
                                    <div class="content-details fadeIn-bottom">
                                        <h3 class="content-title">Create Custom Modules</h3>
                                    </div>
                                </a>
                            </span>
                        </li> -->
                    </t>
                    </ul>
			        <!--end portfolio-area -->
		        </div><!-- end of container -->
	        </div>
        </section>


        <t t-foreach="images" t-as="data_obj" t-key="data_obj.id">
            

            <p><t t-out="data_obj.id"/></p>
        </t>
    `

    static components = { 
        DialogModal, 
    }
    
    setup() {
        
        // all portfolio images are here
        this.images = [
            {
                id: 1,
                src: "static/images/p7.png",
                description: "Create Mail Server",   
            },
            {
                id: 2,
                src: "static/images/p8.png",
                description: "Encrypt Connection",   
            },
            {
                id: 3,
                src: "static/images/p10.png",
                description: "Encrypt Connection",
            }
        ];
    
    }
}

