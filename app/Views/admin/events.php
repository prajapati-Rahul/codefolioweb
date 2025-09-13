<main class="content py-4">
  <div class="container-fluid">
    <h1 class="mb-4"><strong>Analytics</strong> Events</h1>

    <div class="card">
      <div class="card-header">
        <h5 class="mb-0">Events List</h5>
      </div>
      <div class="card-body">
        <table id="employeeTable" class="table table-striped" style="width:100% ; font-size:14px;">
          <thead>
            <tr>
              <th>Title</th>
              <th>Code</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Status</th>
              <th>Event Status</th>
              <th>Created By</th>
            </tr>
          </thead>
        </table>
      </div>
    </div>

  </div>
</main>


<script>

 let dummyData = <?php echo $events; ?>;

  $(document).ready(function () {
    $('#employeeTable').DataTable({
      data: dummyData,
      columns: [
        { data: 'title' },
        { data: 'code' },
        { data: 'start' },
        { data: 'end' },
        { data: 'status' },
        { data: 'event_status' },
        { data: 'created_by' }
      ]
    });
  });
</script>
