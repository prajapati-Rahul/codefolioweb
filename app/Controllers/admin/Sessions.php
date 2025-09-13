<?php
namespace App\Controllers\Admin;
use App\Controllers\BaseController;

class Sessions extends BaseController
{
    public function login()
    {
        return load_assets_layout('admin/login');
    }

    public function attemptLogin()
    {
        // Handle login process
        // return load_admin_layout('admin/index');
    }

    public function register()
    {
        return load_assets_layout('admin/register');
    }

    public function logout()
    {
        // Handle logout process
        return load_assets_layout('admin/login');
    }
}
