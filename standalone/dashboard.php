<?php
require_once __DIR__ . '/config.php';

if (empty($_SESSION['user'])) {
    header('Location: login.php');
    exit;
}

$user = $_SESSION['user'];
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Dashboard — <?php echo e(SITE_NAME); ?></title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>

  <header class="navbar">
    <div class="container nav-inner">
      <a href="index.php" class="brand"><?php echo e(SITE_NAME); ?> Dashboard</a>
      <div class="nav-actions">
        <a href="index.php" class="btn btn-outline">Home</a>
        <a href="logout.php" class="btn btn-dark">Logout</a>
      </div>
    </div>
  </header>

  <main class="section">
    <div class="container">
      <p class="eyebrow">Signed in as <?php echo e($user['name']); ?> · <?php echo e($user['address']); ?></p>
      <h2>Cooperative Financial Summary</h2>

      <div class="grid-4 mt-20">
        <?php foreach ($STATS as $stat): ?>
          <div class="card">
            <span class="hint"><?php echo e($stat['label']); ?></span>
            <h3 class="mt-10"><?php echo e($stat['value']); ?></h3>
          </div>
        <?php endforeach; ?>
      </div>

      <div class="card mt-40">
        <h3>Active Cooperative Members</h3>
        <div class="table-wrap mt-10">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Mobile</th>
                <th>Address</th>
                <th>Shares</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>#138</td>
                <td><?php echo e(OWNER_NAME); ?></td>
                <td><?php echo e(CONTACT_PHONE_RAW); ?></td>
                <td><?php echo e(CONTACT_ADDRESS); ?></td>
                <td>3</td>
              </tr>
              <tr>
                <td>#139</td>
                <td>—</td>
                <td>—</td>
                <td><?php echo e(CONTACT_ADDRESS); ?></td>
                <td>2</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </main>

</body>
</html>
