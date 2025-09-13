  <?php
    $session = session();
    if (!isset($data)) {
      $data = $session->getFlashdata('data');
    }
  ?>
  <meta charset="utf-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
  <meta name="description" content="Responsive Admin &amp; Dashboard Template based on Bootstrap 5">
  <meta name="author" content="AdminKit">
  <meta name="keywords" content="">

  <link rel="preconnect" href="https://fonts.gstatic.com">
  <link rel="shortcut icon" href="<?= base_url('public/admin_assets/img/icons/icon-48x48.png');?>" />

  <link rel="canonical" href="https://demo-basic.adminkit.io/" />

  <title> <?= isset($data['title']) ? esc($data['title']) : 'Cvent';?> </title>

  <!-- ################################# JS ####################################### -->

  <!-- jQuery -->
  <script src="<?= base_url('public/admin_assets/js/jquery-3.7.1.min.js');?>"></script>
  <!-- <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script> -->
  <!-- DataTables JS -->
  <script src="<?= base_url('public/admin_assets/js/jquery.dataTables.min.js');?>"></script>
  <!-- <script src="https://cdn.datatables.net/1.13.5/js/jquery.dataTables.min.js"></script> -->


  <!-- ################################# CSS ####################################### -->

  <link href="<?= base_url('public/admin_assets/css/app.css');?>" rel="stylesheet">
   <!-- DataTables CSS -->
  <link href="<?= base_url('public/admin_assets/css/jquery.dataTables.min.css');?>" rel="stylesheet">
  <!-- <link rel="stylesheet" href="https://cdn.datatables.net/1.13.5/css/jquery.dataTables.min.css"> -->

  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600&display=swap" rel="stylesheet">



<div class="wrapper">
  <nav id="sidebar" class="sidebar js-sidebar">
    <div class="sidebar-content js-simplebar">
      <a class="sidebar-brand" href="<?= base_url();?>">
        <span class="align-middle"><?= $session->get('usertype') ?></span>
      </a>

      <ul class="sidebar-nav">
        <li class="sidebar-header">
          Pages
        </li>

        <li class="sidebar-item <?= (isset($data['page']) && $data['page'] == 'dashboard') ? 'active' : '';?>">
          <a class="sidebar-link" href="<?= base_url();?>">
            <i class="align-middle" data-feather="activity"></i> <span lass="align-middle">Dashboard</span>
          </a>
        </li>

        <li class="sidebar-item <?= (isset($data['page']) && $data['page'] == 'users') ? 'active' : '';?>">
          <a class="sidebar-link" href="<?= base_url('admissions');?>">
            <i class="align-middle" data-feather="user-plus"></i> <span class="align-middle">Users</span>
          </a>
        </li>

        <li class="sidebar-item <?= (isset($data['page']) && $data['page'] == 'products') ? 'active' : '';?>">
          <a class="sidebar-link" href="<?= base_url('products');?>">
            <i class="align-middle" data-feather="users"></i> <span class="align-middle">Products</span>
          </a>
        </li>

        <li class="sidebar-item <?= (isset($data['page']) && $data['page'] == 'plugins') ? 'active' : '';?>">
          <a class="sidebar-link" href="<?= base_url('plugins');?>">
            <i class="align-middle" data-feather="log-in"></i> <span class="align-middle">Plugins</span>
          </a>
        </li>

        <li class="sidebar-item <?= (isset($data['page']) && $data['page'] == 'enquiry') ? 'active' : '';?>">
          <a class="sidebar-link" href="<?= base_url('enquiry');?>">
            <i class="align-middle" data-feather="sunset"></i> <span class="align-middle">Enquiry</span>
          </a>
        </li>

        <li class="sidebar-header">
          Tools & Components
        </li>

        <li class="sidebar-item">
          <a class="sidebar-link" href="<?= base_url('settings');?>">
            <i class="align-middle" data-feather="settings"></i> <span class="align-middle">Settings</span>
          </a>
        </li>
      </ul>
    </div>
  </nav>

  <div class="main">
    <nav class="navbar navbar-expand navbar-light navbar-bg">
      <a class="sidebar-toggle js-sidebar-toggle">
        <i class="hamburger align-self-center"></i>
      </a>

      <div class="navbar-collapse collapse">
        <ul class="navbar-nav navbar-align">
          <li class="nav-item dropdown">
            <a class="nav-icon dropdown-toggle" href="#" id="alertsDropdown" data-bs-toggle="dropdown">
              <div class="position-relative">
                <i class="align-middle" data-feather="bell"></i>
                <span class="indicator">4</span>
              </div>
            </a>
            <div class="dropdown-menu dropdown-menu-lg dropdown-menu-end py-0"
              aria-labelledby="alertsDropdown">
              <div class="dropdown-menu-header">
                4 New Notifications
              </div>
              <div class="list-group">
                <a href="#" class="list-group-item">
                  <div class="row g-0 align-items-center">
                    <div class="col-2">
                      <i class="text-danger" data-feather="alert-circle"></i>
                    </div>
                    <div class="col-10">
                      <div class="text-dark">Update completed</div>
                      <div class="text-muted small mt-1">
                        Restart server 12 to complete the update.
                      </div>
                      <div class="text-muted small mt-1">30m ago</div>
                    </div>
                  </div>
                </a>
                <a href="#" class="list-group-item">
                  <div class="row g-0 align-items-center">
                    <div class="col-2">
                      <i class="text-warning" data-feather="bell"></i>
                    </div>
                    <div class="col-10">
                      <div class="text-dark">Lorem ipsum</div>
                      <div class="text-muted small mt-1">
                        Aliquam ex eros, imperdiet vulputate hendrerit et.
                      </div>
                      <div class="text-muted small mt-1">2h ago</div>
                    </div>
                  </div>
                </a>
                <a href="#" class="list-group-item">
                  <div class="row g-0 align-items-center">
                    <div class="col-2">
                      <i class="text-primary" data-feather="home"></i>
                    </div>
                    <div class="col-10">
                      <div class="text-dark">Login from 192.186.1.8</div>
                      <div class="text-muted small mt-1">5h ago</div>
                    </div>
                  </div>
                </a>
                <a href="#" class="list-group-item">
                  <div class="row g-0 align-items-center">
                    <div class="col-2">
                      <i class="text-success" data-feather="user-plus"></i>
                    </div>
                    <div class="col-10">
                      <div class="text-dark">New connection</div>
                      <div class="text-muted small mt-1">Christina accepted your request.
                      </div>
                      <div class="text-muted small mt-1">14h ago</div>
                    </div>
                  </div>
                </a>
              </div>
              <div class="dropdown-menu-footer">
                <a href="#" class="text-muted">Show all notifications</a>
              </div>
            </div>
          </li>
          <li class="nav-item dropdown">
            <a class="nav-icon dropdown-toggle" href="#" id="messagesDropdown" data-bs-toggle="dropdown">
              <div class="position-relative">
                <i class="align-middle" data-feather="message-square"></i>
              </div>
            </a>
            <div class="dropdown-menu dropdown-menu-lg dropdown-menu-end py-0"
              aria-labelledby="messagesDropdown">
              <div class="dropdown-menu-header">
                <div class="position-relative">
                  4 New Messages
                </div>
              </div>
              <div class="list-group">
                <a href="#" class="list-group-item">
                  <div class="row g-0 align-items-center">
                    <div class="col-2">
                      <img src="<?= base_url('public/admin_assets/img/avatars/avatar-5.jpg');?>" class="avatar img-fluid rounded-circle" alt="Vanessa Tucker">
                    </div>
                    <div class="col-10 ps-2">
                      <div class="text-dark">Vanessa Tucker</div>
                      <div class="text-muted small mt-1">Nam pretium turpis et arcu. Duis arcu tortor.</div>
                      <div class="text-muted small mt-1">15m ago</div>
                    </div>
                  </div>
                </a>
                <a href="#" class="list-group-item">
                  <div class="row g-0 align-items-center">
                    <div class="col-2">
                      <img src="<?= base_url('public/admin_assets/img/avatars/avatar-2.jpg');?>" class="avatar img-fluid rounded-circle" alt="William Harris">
                    </div>
                    <div class="col-10 ps-2">
                      <div class="text-dark">William Harris</div>
                      <div class="text-muted small mt-1">Curabitur ligula sapien euismod vitae.</div>
                      <div class="text-muted small mt-1">2h ago</div>
                    </div>
                  </div>
                </a>
              </div>
              <div class="dropdown-menu-footer">
                <a href="#" class="text-muted">Show all messages</a>
              </div>
            </div>
          </li>
          <li class="nav-item dropdown">
            <a class="nav-icon dropdown-toggle d-inline-block d-sm-none" href="#" data-bs-toggle="dropdown">
              <i class="align-middle" data-feather="settings"></i>
            </a>

            <a class="nav-link dropdown-toggle d-none d-sm-inline-block" href="#" data-bs-toggle="dropdown">
              <img src="<?= base_url('public/admin_assets/img/avatars/avatar.jpg');?>" class="avatar img-fluid rounded me-1" alt="User Logo" /> <span class="text-dark"><?= $session->get('username') ?></span>
            </a>
            <div class="dropdown-menu dropdown-menu-end">
              <a class="dropdown-item" href="<?= base_url('profile');?>"><i class="align-middle me-1" data-feather="user"></i> Profile</a>
              <a class="dropdown-item" href=""><i class="align-middle me-1" data-feather="pie-chart"></i> Analytics</a>
              <div class="dropdown-divider"></div>
              <a class="dropdown-item" href="#"><i class="align-middle me-1" data-feather="settings"></i> Settings & Privacy</a>
              <a class="dropdown-item" href="#"><i class="align-middle me-1" data-feather="help-circle"></i> Help Center</a>
              <div class="dropdown-divider"></div>
              <a class="dropdown-item" href="<?= base_url('logout');?>">Log out</a>
            </div>
          </li>
        </ul>
      </div>
    </nav>