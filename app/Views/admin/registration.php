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
              <th>ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Position</th>
              <th>Email</th>
            </tr>
          </thead>
        </table>
      </div>
    </div>

  </div>
</main>

<script>
  const dummyData = [
    { id: 1, name: "Alice Johnson", department: "Sales", position: "Manager", email: "alice.j@example.com" },
    { id: 2, name: "Bob Smith", department: "Engineering", position: "Developer", email: "bob.s@example.com" },
    { id: 3, name: "Charlie Brown", department: "Marketing", position: "Specialist", email: "charlie.b@example.com" },
    { id: 4, name: "Diana Ross", department: "HR", position: "Recruiter", email: "diana.r@example.com" },
    { id: 5, name: "Ethan Hunt", department: "Security", position: "Analyst", email: "ethan.h@example.com" }
  ];

  $(document).ready(function () {
    $('#employeeTable').DataTable({
      data: dummyData,
      columns: [
        { data: 'id' },
        { data: 'name' },
        { data: 'department' },
        { data: 'position' },
        { data: 'email' }
      ]
    });
  });
</script>
