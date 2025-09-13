<?php
namespace App\Controllers\Admin;
use App\Controllers\BaseController;

class Reports extends BaseController
{
    public function index()
    {
        return load_admin_layout('admin/reports/index');
    }

    public function generate()
    {
        // Report generation logic
        return load_admin_layout('admin/reports/generate');
    }
}
