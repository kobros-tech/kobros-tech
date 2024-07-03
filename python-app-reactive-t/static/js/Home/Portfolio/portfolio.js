const { Component, xml, useState, onWillStart, onWillPatch } = owl;
import { DialogModal } from "../../DialogModal/dialog_modal.js";
import { t } from "../main.js";

// categories
const Categories = [
    {
        id: 1,
        description: "Mail server",
        active: false,
    },
    {
        id: 2,
        description: "Web Apps",
        active: false,
    },
    {
        id: 3,
        description: "SSL Encryption",
        active: false,
    },
    {
        id: 4,
        description: "Custom Modules",
        active: false,
    },
    {
        id: 5,
        description: "Integration between Technologies",
        active: false,
    },
]


// all portfolio images are here
const Images = [
    {
        id: 0,
        src: "static/images/p7.png",
        description: "Create Mail Server",
        cat_id: 1,
    },
    {
        id: 1,
        src: "static/images/p8.png",
        description: "Encrypt Connection",
        cat_id: 3,
    },
    {
        id: 2,
        src: "static/images/p10.png",
        description: "Encrypt Connection",
        cat_id: 3,
    },
    {
        id: 3,
        src: "static/images/p9.png",
        description: "Host Web Apps",
        cat_id: 2,
    },
    {
        id: 4,
        src: "static/images/p11.png",
        description: "Customize Odoo Code",
        cat_id: 4,
    },
    {
        id: 5,
        src: "static/images/p12.png",
        description: "Create Custom Modules",
        cat_id: 4,
    },
    {
        id: 6,
        src: "static/images/p13_1.png",
        description: "Connect Odoo with your business email via SMTP/IMAP, to send emails with sale orders/invoices and receive emails with signed invoices from customers",
        cat_id: 5,
    },
    {
        id: 7,
        src: "static/images/p13_2.png",
        description: "Connect Odoo with your business email via SMTP/IMAP, to send emails with sale orders/invoices and receive emails with signed invoices from customers",
        cat_id: 5,
    },
    {
        id: 8,
        src: "static/images/p14_1.png",
        description: "Start your merchandising compaign with email marketing",
        cat_id: 5,
    },
    {
        id: 9,
        src: "static/images/p14_2.png",
        description: "Start your merchandising compaign with email marketing",
        cat_id: 5,
    },
];


export class Portfolio extends Component {
    static template = xml/* xml */ `
        <section class="w3-gallery">
	        <div class="porfolio-inf py-5">
		        
                <!-- container -->
                <div class="container py-lg-5">
                    <h3 class="hny-title text-center">Our Portfolio <span class="dot-1">.</span></h3>
                    <ul class="portfolio-categ filter my-md-5 my-4 p-0 text-center">
                        <li t-attf-class="port-filter all {{ all_categs ? 'active': '' }}">
                            <a t-on-click="resetImages" type="button">All</a>
                        </li>
                        <t t-foreach="categories" t-as="category" t-key="category.id">
                            <li t-attf-class="cat-item-1 port-filter all {{ category.active ? 'active': '' }}">
                                <a t-att-data-cat_id="category.id" t-on-click="filterSingleCat" type="button" t-attf-title="Category {{ category.id }}"><t t-out="category.description"/></a>
                            </li>
                        </t>
                    </ul>
                    <ul class="portfolio-area clearfix p-0 m-0 row">
                        
                        <!-- loop through all images -->
                        <t t-foreach="images" t-as="image" t-key="image.id">

                            <li class="portfolio-item2 content" t-attf-data-id="id-{{ image.id }}" t-attf-data-type="cat-item-{{ image.cat_id }}">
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
                                <t t-set-slot="dialog_header">
                                    <label class="control-label"><t t-out="image.description"/></label>
                                </t>
                                <t t-set-slot="dialog_body">
                                    <div>
                                        <img t-att-src="image.src" class="img-fluid" alt="portfolio-img"/>
                                    </div>
                                </t>
                            </DialogModal>
                        
                        </t><!-- end of loop -->

                    </ul>
			        <!--end portfolio-area -->
		        </div><!-- end of container -->
	        </div>
        </section>
        
    `

    static components = { 
        DialogModal, 
    }
    
    images = useState(Images.slice(0));
    categories = useState(Categories.slice(0));
    
    setup() {
        this.all_categs = true;

        onWillStart(async () => {

            // Translate categories 
            this.categories.map(async (c) => {
                c.description = await t(c.description);
            });

            // Translate image titles 
            this.images.map(async (i) => {
                i.description = await t(i.description);
            });
        });

        // onWillPatch();
    }

    filterSingleCat(ev) {
        this.resetImages();

        let cat_id = ev.target.dataset.cat_id
        cat_id = Number(cat_id);
        const index = this.categories.findIndex((c) => c.id === cat_id);
        
        // reset category active state
        for (let i in this.categories) {
            this.categories[i].active = false;
            this.all_categs = false;
        } 

        this.categories[index].active = true;

        // reset images to default then filter them
        let filtered_images = [];

        for (let i in this.images) {
            if (this.images[i].cat_id === cat_id) {
                
                filtered_images.push(this.images[i]);
            }
        }
        
        this.images.splice(0, this.images.length);

        for (let i in filtered_images) {
            this.images.push(filtered_images[i]);
        }
        
    }

    resetImages() {
        // reset category active state
        for (let i in this.categories) {
            this.categories[i].active = false;
        }

        this.all_categs = true;

        // reset images to default
        this.images.splice(0, this.images.length);

        for (let i in Images) {
            this.images.push(Images[i]);
        }
    }
}

