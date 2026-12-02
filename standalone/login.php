<?php
require_once __DIR__ . '/config.php';

$activeTab = ($_GET['tab'] ?? '') === 'register' ? 'register' : 'login';
$error = '';
$success = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['action']) && $_POST['action'] === 'login') {
        $username = trim($_POST['username'] ?? '');
        $password = $_POST['password'] ?? '';

        if ($username === DEMO_USERNAME && hash_equals(DEMO_PASSWORD, $password)) {
            session_regenerate_id(true);
            $_SESSION['user'] = [
                'name'     => OWNER_NAME,
                'username' => $username,
                'address'  => CONTACT_ADDRESS,
            ];
            header('Location: dashboard.php');
            exit;
        }
        $error = 'Invalid credentials. Demo login: ' . e(DEMO_USERNAME) . ' / ' . e(DEMO_PASSWORD);
        $activeTab = 'login';
    } elseif (isset($_POST['action']) && $_POST['action'] === 'register') {
        $groupName = trim($_POST['group_name'] ?? '');
        $success = 'Community group "' . e($groupName ?: 'New Group') . '" registered! You can now sign in.';
        $activeTab = 'register';
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Login — <?php echo e(SITE_NAME); ?></title>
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
    <div class="container container-sm">
      <div class="card">
        <h2><?php echo $activeTab === 'register' ? 'Community Registration' : 'Welcome — Sign in'; ?></h2>

        <div class="tabs">
          <a href="login.php?tab=login" class="btn <?php echo $activeTab === 'login' ? 'btn-primary' : 'btn-outline'; ?>">Login</a>
          <a href="login.php?tab=register" class="btn <?php echo $activeTab === 'register' ? 'btn-primary' : 'btn-outline'; ?>">Join Group</a>
        </div>

        <?php if ($error !== ''): ?>
          <div class="error-msg mt-10"><?php echo $error; ?></div>
        <?php endif; ?>
        <?php if ($success !== ''): ?>
          <div class="status-msg mt-10"><?php echo $success; ?></div>
        <?php endif; ?>

        <?php if ($activeTab === 'login'): ?>
          <form method="post" class="form-stack mt-20">
            <input type="hidden" name="action" value="login" />
            <label>Username <input type="text" name="username" placeholder="<?php echo e(DEMO_USERNAME); ?>" required /></label>
            <label>Password <input type="password" name="password" placeholder="<?php echo e(DEMO_PASSWORD); ?>" required /></label>
            <p class="hint">Demo account: <?php echo e(DEMO_USERNAME); ?> / <?php echo e(DEMO_PASSWORD); ?> · Ask Admin to reset forgotten password.</p>
            <button type="submit" class="btn btn-primary full">Login</button>
          </form>
        <?php else: ?>
          <form method="post" class="form-stack mt-20">
            <input type="hidden" name="action" value="register" />
            <div class="grid-2">
              <label>Group Name <input type="text" name="group_name" required /></label>
              <label>Contact Person <input type="text" name="contact_person" required /></label>
            </div>
            <div class="grid-2">
              <label>Mobile <input type="text" name="mobile" required /></label>
              <label>Email <input type="email" name="email" required /></label>
            </div>
            <div class="grid-2">
              <label>Address <input type="text" name="address" required /></label>
              <label>Join Date <input type="date" name="join_date" required /></label>
            </div>
            <div class="grid-2">
              <label>Username <input type="text" name="new_username" required /></label>
              <label>Password <input type="password" name="new_password" required /></label>
            </div>
            <button type="submit" class="btn btn-primary full">Add Group</button>
          </form>
        <?php endif; ?>
      </div>
    </div>
  </main>

</body>
</html>
