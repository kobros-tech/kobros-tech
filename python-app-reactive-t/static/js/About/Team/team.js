const { Component, xml } = owl;

export class Team extends Component {
    static template = xml/* xml */ `
        <section class="w3l-team-main">

            <!-- team -->
            <div class="team py-5">

                <!-- container -->
                <div class="container py-lg-5">
                    <h3 class="hny-title text-center">
                        Skilled Team <span class="dot-1">.</span>
                    </h3>
                    
                    <!-- row -->
                    <div class="row team-row mt-5">

                        <!-- team member -->
                        <div class="col-lg-4 col-md-2 team-wrap">
                            <div class="team-member text-center">
                            </div>
                        </div>
                        <!-- end team member -->
                    
                        <!-- team member -->
                        <div class="col-lg-4 col-md-8 team-wrap mt-sm-0 mt-5">
                            <div class="team-member text-center">
                                <div class="team-img">
                                    <img src="static/images/team0.jpg" alt=""/>
                                    <div class="overlay-team">
                                        <div class="team-details text-center">
                                                <div class="socials mt-20">
                                                        <a href="https://facebook.com/mohamed.alkobrosly">
                                                            <span class="fa fa-facebook-f"></span>
                                                        </a>
                                                        <!-- <a href="#">
                                                            <span class="fa fa-twitter"></span>
                                                        </a> -->
                                                        <!-- <a href="#">
                                                            <span class="fa fa-google-plus"></span>
                                                        </a> -->
                                                        <!-- <a href="#">
                                                            <span class="fa fa-instagram"></span>
                                                        </a> -->
                                                        <a href="https://github.com/kobros-tech/">
                                                            <span class="fa fa-github"></span>
                                                        </a>
                                                        <a href="https://linkedin.com/in/mohamed-alkobrosly">
                                                            <span class="fa fa-linkedin"></span>
                                                        </a>
                                                    </div>
                                        </div>
                                    </div>
                                </div>
                                <h6 class="team-title">Mohamed Alkobrosli</h6>
                                <p>web developer</p>
                            </div>
                        </div><!-- end team member -->
                    
                        <!-- team member -->
                        <div class="col-lg-4 col-md-2 team-wrap mt-md-0 mt-5">
                            <div class="team-member last text-center">
                            </div>
                        </div><!-- end team member -->
                    
                    </div><!-- end of row -->

                </div><!-- end of container -->
                
            </div><!-- end of team -->

        </section>
    `
    
}

