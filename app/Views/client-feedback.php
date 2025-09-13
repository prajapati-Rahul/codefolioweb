<section class="home-banner">
    <div class="container-fluid">
        <div class="row align-items-center">
            <div>
                <div class="innerpage-banner-img">
                    <!-- <img loading="lazy" src="<?= base_url('public/website_assets/images/testimonial-banner.png')?>" class="img-fluid innerpage-banner-img" alt="Testimonial main banner image"> -->
                    <img loading="lazy" src="<?= base_url('public/website_assets/images/crm.jpg')?>" class="img-fluid innerpage-banner-img" alt="Testimonial main banner image">
                </div>
            </div>
        </div>
    </div>
</section>

<section class="customer-review" id="customer-review">
    <div class="container-fluid">
        <div class="row">
            <div class="col-md-12">
                <div class="testimonial-content leftbox">
                    <p>Working with this team was an excellent experience. They understood our requirements clearly and delivered beyond expectations. The entire process was smooth, and their ability to adapt to changes was outstanding. Highly recommended!</p>
                    <h6> John Doe </h6>
                    <img loading="lazy" src="<?= base_url('public/website_assets/images/5-star-rating.svg')?>" class="img-fluid" alt="5 star rating">
                </div>
            </div>
            <div class="col-md-12">
                <div class="testimonial-content leftbox">
                    <p>Professional, skilled, and very responsive. The project was completed on time with great attention to detail. A truly pleasant experience working with this company.</p>
                    <h6> Jane Smith </h6>
                    <img loading="lazy" src="<?= base_url('public/website_assets/images/4.5-star-rating.svg')?>" class="img-fluid" alt="4.5 star rating">
                </div>
            </div>
        </div>
    </div>
</section>

<img loading="lazy" src="<?= base_url('public/website_assets/images/our-solution-lines-left.svg')?>" class="img-fluid divider-lines" alt="Double divider lines">

<section class="contact-us wordpresspage-contact">
    <div class="row">
        <div class="col-md-3">
            <div class="solution-title">
                <img loading="lazy" src="<?= base_url('public/website_assets/images/contact-details-bg.svg')?>" class="img-fluid" alt="Contact us background black">
                <h1> Contact Us</h1>
            </div>
        </div>
        <div class="col-md-9">
            <div class="contact-us-content">
                <form method="post" name="oepl-contact-form" id="oepl-contact-form">
                    <div class="message-response"></div>
                    <div class="contact-form">
                        <div class="row">
                            <div class="col-md-6">
                                <input type="text" class="form-control custom-textbox oepl_required_field" name="contact_name" id="contact_name" placeholder="Your Name *" required="">
                            </div>
                            <div class="col-md-6">
                                <input type="email" class="form-control custom-textbox oepl_required_field" name="contact_email" id="contact_email" placeholder="Your Email *" required="">
                            </div>
                            <div class="col-md-6">
                                <input type="text" class="form-control custom-textbox oepl_required_field" name="contact_subject" id="contact_subject" placeholder="Your Subject *" required="">
                            </div>
                            <div class="col-md-6">
                                <input type="text" class="form-control custom-textbox" name="instance_messenger_id" id="instance_messenger_id" placeholder="Instance Messenger ID">
                            </div>
                            <div class="col-sm-12">
                                <textarea class="form-control custom-textbox custom-textarea oepl_required_field" name="contact_message" id="contact_message" placeholder="Your Message *" required=""></textarea>
                            </div>
                            <div class="col-sm-3">
                                <button type="button" class="contact-btn button6 oepl_contact_btn">Submit</button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    </div>
</section>
