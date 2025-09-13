<?php

namespace App\Models;

use CodeIgniter\Model;

class WebModel extends Model
{
    protected $table = 'speakers';
    protected $primaryKey = 'id';
    protected $allowedFields = [
        'first_name','last_name','prefix','email','company','title','code','event_id','contact_id','biography','profile_picture_url','visibility','featured','created_at','created_by','modified_at','modified_by'
    ];
}
