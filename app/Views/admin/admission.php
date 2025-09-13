<main class="content py-4">
  <div class="container-fluid">
    <h1 class="mb-4"><strong>Analytics</strong> Admissions</h1>

    <div class="card">
      <div class="card-header">
        <h5 class="mb-0">Admissions List</h5>
      </div>
      <div class="card-body">
        <table id="employeeTable" class="table table-striped" style="width:100%; font-size:14px;">
          <thead>
            <tr>
              <th>Name</th>
              <th>Code</th>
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
  let dummyData = <?php echo $admission; ?>;

  $(document).ready(function () {
    $('#employeeTable').DataTable({
      data: dummyData,
      columns: [
        { data: 'name' },
        { data: 'code' },
        { data: 'created_at' },
        { data: 'modified_at' },
      ]
    });
  });
</script>
