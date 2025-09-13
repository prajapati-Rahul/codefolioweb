<?php
namespace App\Controllers\Admin;
use App\Controllers\BaseController;

class Settings extends BaseController
{
    public function index()
    {
        return load_admin_layout('admin/settings/index');
    }

    public function update()
    {
        // Save settings logic
    }
}
