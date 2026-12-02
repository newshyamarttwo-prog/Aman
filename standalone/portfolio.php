<?php
require_once __DIR__ . '/config.php';
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title><?php echo e(OWNER_NAME); ?> — <?php echo e(SITE_NAME); ?> Profile</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>

  <header class="navbar">
    <div class="container nav-inner">
      <a href="index.php" class="brand"><?php echo e(SITE_NAME); ?></a>
      <a href="index.php" class="btn btn-outline">Back to Home</a>
    </div>
  </header>

  <main class="section">
    <div class="container container-md">
      <div class="card">
        <p class="eyebrow">Creator &amp; Coordinator</p>
        <h1><?php echo e(OWNER_NAME); ?></h1>
        <p class="lead"><?php echo e(SITE_NAME); ?> · <?php echo e(CONTACT_ADDRESS); ?></p>

        <dl class="details-list mt-20">
          <div><dt>Name</dt><dd><?php echo e(OWNER_NAME); ?></dd></div>
          <div><dt>Phone</dt><dd><a href="tel:<?php echo e(CONTACT_PHONE); ?>"><?php echo e(CONTACT_PHONE); ?></a></dd></div>
          <div><dt>Email</dt><dd><a href="mailto:<?php echo e(CONTACT_EMAIL); ?>"><?php echo e(CONTACT_EMAIL); ?></a></dd></div>
          <div><dt>Address</dt><dd><?php echo e(CONTACT_ADDRESS); ?></dd></div>
          <div><dt>Other Details</dt><dd>—</dd></div>
        </dl>
      </div>
    </div>
  </main>

</body>
</html>
