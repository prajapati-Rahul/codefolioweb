<main class="content py-4">
  <div class="container-fluid">
    <h1 class="mb-4"><strong>Analytics</strong> Dashboard</h1>

    <div class="card">
      <div class="card-header">
        <h5 class="mb-0">Employee List</h5>
      </div>
      <div class="card-body">
        <table id="employeeTable" class="table table-striped" style="width:100%">
          <thead>
            <tr>
              <th>Full_name</th>
              <th>Title</th>
              <th>Code</th>
              <th>Company</th>
              <th>Email</th>
              <th>Created</th>
              <th>Modified</th>
            </tr>
          </thead>
        </table>
      </div>
    </div>

  </div>
</main>

<script>
 let dummyData = <?php echo $speakers; ?>;

  $(document).ready(function () {
    $('#employeeTable').DataTable({
      data: dummyData,
      columns: [
        { data: 'full_name' },
        { data: 'title' },
        { data: 'code' },
        { data: 'company' },
        { data: 'email' },
        { data: 'created_at' },
        { data: 'modified_at' }
      ]
    });
  });
</script>
