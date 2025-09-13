<?php
namespace App\Controllers;

class WebController extends BaseController
{
    public function __construct(){
        // Initialization code, like loading helpers, models, etc.
    }

    // Home
    public function index(): string
    {
        return load_user_layout('index');
    }

    // About & Info Pages
    public function aboutUs(): string
    {
        return load_user_layout('about-us');
    }

    public function clientFeedback(): string
    {
        return load_user_layout('client-feedback');
    }

    public function career(): string
    {
        return load_user_layout('career');
    }

    public function privacyPolicy(): string
    {
        return load_user_layout('privacy-policy');
    }

    public function sitemap(): string
    {
        return load_user_layout('sitemap');
    }

    public function contactUs(): string
    {
        return load_user_layout('contact-us');
    }

    // Services
    public function technology(): string
    {
        return load_user_layout('technology');
    }

    public function wordpressDevelopment(): string
    {
        return load_user_layout('wordpress-development');
    }

    public function sugarcrmCustomization(): string
    {
        return load_user_layout('sugarcrm-customization');
    }

    public function suitecrmCustomization(): string
    {
        return load_user_layout('suitecrm-customization');
    }

    public function webDevelopment(): string
    {
        return load_user_layout('web-development');
    }

    public function androidDevelopment(): string
    {
        return load_user_layout('page-under-construction');
    }

    public function iosDevelopment(): string
    {
        return load_user_layout('page-under-construction');
    }

    public function googleAppIntegration(): string
    {
        return load_user_layout('google-app-integration');
    }

    public function digitalMarketing(): string
    {
        return load_user_layout('page-under-construction');
    }

    // Products / Plugins
    public function proximitySearchForSugarcrmSuitecrm(): string
    {
        return load_user_layout('proximity-search-for-sugarcrm-suitecrm');
    }

    public function scanIdenticalLeads(): string
    {
        return load_user_layout('scan-identical-leads');
    }

    public function quickJumpToSubpanelSuitecrm(): string
    {
        return load_user_layout('quick-jump-to-subpanel-suitecrm');
    }

    public function quickEmailPreviewSuitecrm(): string
    {
        return load_user_layout('quick-email-preview-suitecrm');
    }

    public function contactForm7Database(): string
    {
        return load_user_layout('contact-form-7-database');
    }

    public function imageGalleryForSugarcrmSuitecrm(): string
    {
        return load_user_layout('image-gallery-for-sugarcrm-suitecrm');
    }

    public function wordpressToSugarcrmLeadIntegration(): string
    {
        return load_user_layout('wordpress-to-sugarcrm-lead-integration');
    }

    public function xeroSuitecrm(): string
    {
        return load_user_layout('page-under-construction');
    }
}
