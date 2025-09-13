<?php
namespace App\Controllers\Admin;
use App\Controllers\BaseController;

class Admin extends BaseController
{
    public function __construct(){
        // Initialization code
    }

    public function index()
    {
        return load_admin_layout('admin/index');
    }
}
