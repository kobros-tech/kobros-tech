const { Component, xml } = owl;

export class InnerHeader extends Component {
    static template = xml/* xml */ `
        <section class="w3l-inner-page-main">
            <div class="breadcrumb-infhny">
                <div class="container">
                    <nav aria-label="breadcrumb">
                        <!-- <h2 class="hny-title text-center">About Us</h2> -->
                        <h2 class="hny-title text-center"><t t-slot="title"/></h2>
                        <ol class="breadcrumb mb-0">
                            <li class="breadcrumb-item"><a href="/">Home</a></li>
                            <!-- <li class="breadcrumb-item active" aria-current="page">About Us</li> -->
                            <li class="breadcrumb-item active" aria-current="page"><t t-slot="title"/></li>
                        </ol>
                    </nav>
                </div>
            </div>
        </section>    
    `

}

