<?php

use CodeIgniter\Router\RouteCollection;

/**
 * @var RouteCollection $routes
 */

// ----------------------------------------------------
// User Routes
// ----------------------------------------------------

// Home
$routes->get('/', 'WebController::index');

// About & Info Pages
$routes->get('about-us', 'WebController::aboutUs');
$routes->get('client-feedback', 'WebController::clientFeedback');
$routes->get('career', 'WebController::career');
$routes->get('privacy-policy', 'WebController::privacyPolicy');
$routes->get('sitemap', 'WebController::sitemap');
$routes->get('contact-us', 'WebController::contactUs');

// Services
$routes->get('technology', 'WebController::technology');
$routes->get('wordpress-development', 'WebController::wordpressDevelopment');
$routes->get('sugarcrm-customization', 'WebController::sugarcrmCustomization');
$routes->get('suitecrm-customization', 'WebController::suitecrmCustomization');
$routes->get('web-development', 'WebController::webDevelopment');
$routes->get('android-development', 'WebController::androidDevelopment');
$routes->get('ios-development', 'WebController::iosDevelopment');
$routes->get('google-app-integration', 'WebController::googleAppIntegration');
$routes->get('digital-marketing', 'WebController::digitalMarketing');

// Products / Plugins
$routes->get('proximity-search-for-sugarcrm-suitecrm', 'WebController::proximitySearchForSugarcrmSuitecrm');
$routes->get('scan-identical-leads', 'WebController::scanIdenticalLeads');
$routes->get('quick-jump-to-subpanel-suitecrm', 'WebController::quickJumpToSubpanelSuitecrm');
$routes->get('quick-email-preview-suitecrm', 'WebController::quickEmailPreviewSuitecrm');
$routes->get('contact-form-7-database', 'WebController::contactForm7Database');
$routes->get('image-gallery-for-sugarcrm-suitecrm', 'WebController::imageGalleryForSugarcrmSuitecrm');
$routes->get('wordpress-to-sugarcrm-lead-integration', 'WebController::wordpressToSugarcrmLeadIntegration');
$routes->get('xero-suitecrm', 'WebController::xeroSuitecrm');

// ----------------------------------------------------
// Admin Routes
// ----------------------------------------------------

// Dashboard
$routes->get('admin/dashboard', 'admin\Dashboard::index');

// User Management
$routes->get('admin/users', 'admin\Users::index');
$routes->get('admin/users/create', 'admin\Users::create');
$routes->post('admin/users/store', 'admin\Users::store');
$routes->get('admin/users/edit/(:num)', 'admin\Users::edit/$1');
$routes->post('admin/users/update/(:num)', 'admin\Users::update/$1');
$routes->get('admin/users/delete/(:num)', 'admin\Users::delete/$1');

// Roles & Permissions
$routes->get('admin/roles', 'admin\Roles::index');
$routes->get('admin/roles/create', 'admin\Roles::create');
$routes->post('admin/roles/store', 'admin\Roles::store');
$routes->get('admin/roles/edit/(:num)', 'admin\Roles::edit/$1');
$routes->post('admin/roles/update/(:num)', 'admin\Roles::update/$1');
$routes->get('admin/roles/delete/(:num)', 'admin\Roles::delete/$1');

// Settings
$routes->get('admin/settings', 'admin\Settings::index');
$routes->post('admin/settings/update', 'admin\Settings::update');

// Reports
$routes->get('admin/reports', 'admin\Reports::index');
$routes->get('admin/reports/generate', 'admin\Reports::generate');

// ----------------------------------------------------
// Authentication (Login, Register, Logout)
// ----------------------------------------------------
$routes->get('admin/login', 'admin\Sessions::login');
$routes->post('admin/login', 'admin\Sessions::attemptLogin');
$routes->get('admin/register', 'admin\Sessions::register');
$routes->post('admin/register', 'admin\Sessions::storeUser');
$routes->get('admin/logout', 'admin\Sessions::logout');


 /* 
// ----------------------------------------------------
// User (Frontend) Routes
// ----------------------------------------------------
$routes->group('', ['namespace' => 'App\Controllers'], function($routes) {
    
    // Home
    $routes->get('/', 'WebController::index');

    // About & Info Pages
    $routes->get('about-us', 'WebController::aboutUs');
    $routes->get('client-feedback', 'WebController::clientFeedback');
    $routes->get('career', 'WebController::career');
    $routes->get('privacy-policy', 'WebController::privacyPolicy');
    $routes->get('sitemap', 'WebController::sitemap');
    $routes->get('contact-us', 'WebController::contactUs');
    
    // Services
    $routes->get('technology', 'WebController::technology');
    $routes->get('wordpress-development', 'WebController::wordpressDevelopment');
    $routes->get('sugarcrm-customization', 'WebController::sugarcrmCustomization');
    $routes->get('suitecrm-customization', 'WebController::suitecrmCustomization');
    $routes->get('web-development', 'WebController::webDevelopment');
    $routes->get('android-development', 'WebController::androidDevelopment');
    $routes->get('ios-development', 'WebController::iosDevelopment');
    $routes->get('google-app-integration', 'WebController::googleAppIntegration');
    $routes->get('digital-marketing', 'WebController::digitalMarketing');

    // Products / Plugins
    $routes->get('proximity-search-for-sugarcrm-suitecrm', 'WebController::proximitySearchForSugarcrmSuitecrm');
    $routes->get('scan-identical-leads', 'WebController::scanIdenticalLeads');
    $routes->get('quick-jump-to-subpanel-suitecrm', 'WebController::quickJumpToSubpanelSuitecrm');
    $routes->get('quick-email-preview-suitecrm', 'WebController::quickEmailPreviewSuitecrm');
    $routes->get('contact-form-7-database', 'WebController::contactForm7Database');
    $routes->get('image-gallery-for-sugarcrm-suitecrm', 'WebController::imageGalleryForSugarcrmSuitecrm');
    $routes->get('wordpress-to-sugarcrm-lead-integration', 'WebController::wordpressToSugarcrmLeadIntegration');
    $routes->get('xero-suitecrm', 'WebController::xeroSuitecrm');
});


// ----------------------------------------------------
// Admin Routes
// ----------------------------------------------------
$routes->group('admin', ['namespace' => 'App\Controllers\Admin'], function($routes) {
    
    // Dashboard
    $routes->get('/', 'Dashboard::index');
    
    // User Management
    $routes->get('users', 'Users::index');
    $routes->get('users/create', 'Users::create');
    $routes->post('users/store', 'Users::store');
    $routes->get('users/edit/(:num)', 'Users::edit/$1');
    $routes->post('users/update/(:num)', 'Users::update/$1');
    $routes->get('users/delete/(:num)', 'Users::delete/$1');

    // Roles & Permissions
    $routes->get('roles', 'Roles::index');
    $routes->get('roles/create', 'Roles::create');
    $routes->post('roles/store', 'Roles::store');
    $routes->get('roles/edit/(:num)', 'Roles::edit/$1');
    $routes->post('roles/update/(:num)', 'Roles::update/$1');
    $routes->get('roles/delete/(:num)', 'Roles::delete/$1');

    // Settings
    $routes->get('settings', 'Settings::index');
    $routes->post('settings/update', 'Settings::update');

    // Reports
    $routes->get('reports', 'Reports::index');
    $routes->get('reports/generate', 'Reports::generate');

    // ----------------------------------------------------
    // Authentication (Login, Register, Logout)
    // ----------------------------------------------------
    $routes->get('login', 'Sessions::login');
    $routes->post('login', 'Sessions::attemptLogin');
    $routes->get('register', 'Sessions::register');
    $routes->post('register', 'Sessions::storeUser');
    $routes->get('logout', 'Sessions::logout');
});
*/
