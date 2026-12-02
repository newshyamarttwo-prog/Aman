<?php
require_once __DIR__ . '/config.php';

$contactSuccess = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['contact_submit'])) {
    $senderName = trim($_POST['name'] ?? '');
    if ($senderName !== '') {
        $contactSuccess = 'Thank you, ' . e($senderName) . '! Your message has been received by ' . e(SITE_NAME) . ' (' . e(CONTACT_ADDRESS) . ').';
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title><?php echo e(SITE_NAME); ?> — Community Banking</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>

  <!-- Top Navigation -->
  <header class="navbar">
    <div class="container nav-inner">
      <a href="#top" class="brand"><?php echo e(SITE_NAME); ?></a>
      <nav class="nav-links" aria-label="Primary navigation">
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#plans">Plans</a>
        <a href="#gallery">Gallery</a>
        <a href="#contact">Contact</a>
      </nav>
      <div class="nav-actions">
        <?php if (!empty($_SESSION['user'])): ?>
          <a href="dashboard.php" class="btn btn-primary">Dashboard</a>
        <?php else: ?>
          <a href="login.php" class="btn btn-primary">Login</a>
        <?php endif; ?>
        <button type="button" class="menu-btn" onclick="toggleMobileMenu()">Menu</button>
      </div>
    </div>
    <div id="mobileMenu" class="mobile-menu">
      <a href="#about" onclick="toggleMobileMenu()">About</a>
      <a href="#services" onclick="toggleMobileMenu()">Services</a>
      <a href="#plans" onclick="toggleMobileMenu()">Plans</a>
      <a href="#gallery" onclick="toggleMobileMenu()">Gallery</a>
      <a href="#contact" onclick="toggleMobileMenu()">Contact</a>
    </div>
  </header>

  <!-- Hero Section -->
  <section id="top" class="hero">
    <div class="container hero-grid">
      <div>
        <p class="eyebrow"><?php echo e(SITE_NAME); ?> · <?php echo e(SITE_TAGLINE); ?> · <?php echo e(CONTACT_ADDRESS); ?></p>
        <h1>Welcome to Community Banking</h1>
        <p class="lead">
          A cooperative banking initiative built to empower communities with transparent records,
          affordable loans, safe deposits, and member-owned digital access.
        </p>
        <div class="hero-actions">
          <a href="login.php" class="btn btn-primary">Login</a>
          <a href="login.php?tab=register" class="btn btn-outline">Register</a>
          <button type="button" class="btn btn-dark" onclick="openModal('appModal')">Download App</button>
        </div>
      </div>

      <div class="hero-card">
        <h3><?php echo e(SITE_NAME); ?> Cooperative Ledger</h3>
        <div class="stat-grid">
          <?php foreach ($STATS as $stat): ?>
            <div class="stat-box">
              <span><?php echo e($stat['label']); ?></span>
              <strong><?php echo e($stat['value']); ?></strong>
            </div>
          <?php endforeach; ?>
        </div>
      </div>
    </div>
  </section>

  <!-- About Us -->
  <section id="about" class="section section-alt">
    <div class="container">
      <p class="eyebrow">Cooperative Initiative</p>
      <h2>About Us</h2>
      <p>
        Welcome to <strong><?php echo e(SITE_NAME); ?></strong>, a cooperative banking initiative built to empower our
        community. We believe in transparent, secure, and people-focused financial services that help
        members save, invest, and grow together.
      </p>
      <p class="mt-10">
        Our mission is to provide affordable loans, safe deposit options, and fair investment
        opportunities for individuals and groups. By pooling resources, we ensure that every member
        benefits from collective strength and shared prosperity.
      </p>

      <h3 class="mt-20">What makes us different?</h3>
      <div class="grid-2 mt-10">
        <div class="card"><strong>Community-driven:</strong> owned and managed by members</div>
        <div class="card"><strong>Transparent records:</strong> every transaction is logged and accessible</div>
        <div class="card"><strong>Fair interest rates:</strong> designed to support growth, not burden</div>
        <div class="card"><strong>Digital access:</strong> simple dashboards, reports, and secure online services</div>
      </div>
    </div>
  </section>

  <!-- Vision, Mission & Core Values -->
  <section id="vision" class="section">
    <div class="container">
      <p class="eyebrow">Purpose &amp; Direction</p>
      <h2>Vision &amp; Mission</h2>
      <div class="grid-2">
        <div class="card">
          <h3>Our Vision</h3>
          <p>To be the most trusted community-driven cooperative bank, enabling financial independence and prosperity for every member.</p>
        </div>
        <div class="card">
          <h3>Our Mission</h3>
          <p>To deliver accessible, transparent, and affordable banking services that empower individuals and groups to save, invest, and grow together.</p>
        </div>
      </div>

      <h2 class="mt-40">Our Core Values</h2>
      <div class="grid-4">
        <div class="card"><span class="num">01.</span><h3>Integrity</h3><p>We uphold honesty and fairness in every transaction.</p></div>
        <div class="card"><span class="num">02.</span><h3>Transparency</h3><p>Clear records and open communication build trust with our members.</p></div>
        <div class="card"><span class="num">03.</span><h3>Growth</h3><p>We empower members to achieve financial independence and prosperity.</p></div>
        <div class="card"><span class="num">04.</span><h3>Community</h3><p>Our strength lies in collective effort and shared success.</p></div>
      </div>
    </div>
  </section>

  <!-- Services -->
  <section id="services" class="section section-alt">
    <div class="container">
      <p class="eyebrow">Cooperative Offerings</p>
      <h2>Our Services</h2>
      <div class="grid-2">
        <?php foreach ($SERVICES as $service): ?>
          <div class="card">
            <span class="num"><?php echo e($service['num']); ?></span>
            <h3><?php echo e($service['title']); ?></h3>
            <p><?php echo e($service['desc']); ?></p>
          </div>
        <?php endforeach; ?>
      </div>
    </div>
  </section>

  <!-- Service Plans -->
  <section id="plans" class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow">Flexible Group Tiers</p>
          <h2>Service Plans</h2>
        </div>
        <div class="billing-toggle" role="group" aria-label="Billing interval">
          <button type="button" id="monthlyBtn" class="active" onclick="setBilling('monthly')">Monthly</button>
          <button type="button" id="annualBtn" onclick="setBilling('annual')">Annual</button>
        </div>
      </div>

      <div class="grid-4">
        <?php foreach ($PLANS as $plan): ?>
          <div class="card plan-card <?php echo $plan['featured'] ? 'featured' : ''; ?>">
            <h3><?php echo e($plan['name']); ?></h3>
            <p><?php echo e($plan['desc']); ?></p>
            <div class="price" data-monthly="<?php echo e($plan['monthly']); ?>" data-annual="<?php echo e($plan['annual']); ?>">
              <?php echo e($plan['monthly']); ?>
            </div>
            <ul>
              <?php foreach ($plan['features'] as $feat): ?>
                <li><?php echo e($feat); ?></li>
              <?php endforeach; ?>
            </ul>
            <button
              type="button"
              class="btn <?php echo $plan['featured'] ? 'btn-primary' : 'btn-outline'; ?> full"
              onclick="openPlanModal('<?php echo e($plan['name']); ?>')"
            >Buy Now</button>
          </div>
        <?php endforeach; ?>
      </div>
    </div>
  </section>

  <!-- Gallery -->
  <section id="gallery" class="section section-alt">
    <div class="container">
      <p class="eyebrow">Platform Previews</p>
      <h2>Gallery</h2>
      <div class="grid-3">
        <?php foreach ($GALLERY as $item): ?>
          <button
            type="button"
            class="card gallery-item"
            onclick="openGallery('<?php echo e($item['modal']); ?>', '<?php echo e($item['details']); ?>')"
          >
            <h3><?php echo e($item['title']); ?></h3>
            <p><?php echo e($item['desc']); ?></p>
          </button>
        <?php endforeach; ?>
      </div>
    </div>
  </section>

  <!-- Contact Section -->
  <section id="contact" class="section">
    <div class="container">
      <p class="eyebrow">Get in Touch</p>
      <h2>Contact Us</h2>
      <div class="contact-grid">
        <form method="post" action="#contact" class="card form-stack">
          <div class="grid-2">
            <label>Name <input type="text" name="name" placeholder="Name" required /></label>
            <label>Email <input type="email" name="email" placeholder="Email Id" required /></label>
          </div>
          <div class="grid-2">
            <label>Mobile Number <input type="text" name="mobile" placeholder="Mobile Number" required /></label>
            <label>Address <input type="text" name="address" placeholder="Address" required /></label>
          </div>
          <label>Message <textarea name="message" rows="4" placeholder="Type your message here." required></textarea></label>
          <?php if ($contactSuccess !== ''): ?>
            <div class="status-msg"><?php echo $contactSuccess; ?></div>
          <?php endif; ?>
          <div class="form-actions">
            <button type="reset" class="btn btn-outline">Reset</button>
            <button type="submit" name="contact_submit" value="1" class="btn btn-primary">Submit</button>
          </div>
        </form>

        <div class="card">
          <h3>Contact Details</h3>
          <dl class="details-list">
            <div><dt>Name</dt><dd><?php echo e(OWNER_NAME); ?></dd></div>
            <div><dt>Contact Number</dt><dd><a href="tel:<?php echo e(CONTACT_PHONE); ?>"><?php echo e(CONTACT_PHONE); ?></a></dd></div>
            <div><dt>Email</dt><dd><a href="mailto:<?php echo e(CONTACT_EMAIL); ?>"><?php echo e(CONTACT_EMAIL); ?></a></dd></div>
            <div><dt>WhatsApp</dt><dd><a href="<?php echo e(WHATSAPP_URL); ?>" target="_blank" rel="noreferrer">Chat on WhatsApp</a></dd></div>
            <div><dt>Address</dt><dd><?php echo e(CONTACT_ADDRESS); ?></dd></div>
          </dl>
        </div>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="footer">
    <div class="container footer-inner">
      <span><strong><?php echo e(SITE_NAME); ?></strong> · <?php echo e(SITE_TAGLINE); ?></span>
      <span><a href="portfolio.php">Design by <strong><?php echo e(OWNER_NAME); ?></strong></a> · <?php echo e(CONTACT_ADDRESS); ?></span>
    </div>
  </footer>

  <!-- Plans Coming Soon Modal -->
  <div id="planModal" class="modal" hidden>
    <div class="modal-box">
      <div class="modal-head">
        <h3 id="planModalTitle">Service Plans — Coming Soon</h3>
        <button type="button" class="close-btn" onclick="closeModal('planModal')">&times;</button>
      </div>
      <p>Our service plans are under development. Stay tuned for exciting features and group packages.</p>
      <p class="mt-10"><strong>Enjoy our Free Plan for now — available to all members!</strong></p>
      <div class="form-actions mt-20">
        <button type="button" class="btn btn-outline" onclick="closeModal('planModal')">Back to Home</button>
        <a href="login.php?tab=register" class="btn btn-primary">Start Free Plan</a>
      </div>
    </div>
  </div>

  <!-- App Download Modal -->
  <div id="appModal" class="modal" hidden>
    <div class="modal-box">
      <div class="modal-head">
        <h3>Download <?php echo e(SITE_NAME); ?> App</h3>
        <button type="button" class="close-btn" onclick="closeModal('appModal')">&times;</button>
      </div>
      <p>Package: Aman_AI.apk · Support: <?php echo e(CONTACT_EMAIL); ?> | <?php echo e(CONTACT_PHONE); ?> | <?php echo e(CONTACT_ADDRESS); ?></p>
      <div class="form-actions mt-20">
        <button type="button" class="btn btn-primary" onclick="closeModal('appModal')">Close</button>
      </div>
    </div>
  </div>

  <!-- Gallery Lightbox Modal -->
  <div id="galleryModal" class="modal" hidden>
    <div class="modal-box">
      <div class="modal-head">
        <h3 id="galleryTitle">Preview</h3>
        <button type="button" class="close-btn" onclick="closeModal('galleryModal')">&times;</button>
      </div>
      <p id="galleryDetails"></p>
      <div class="form-actions mt-20">
        <button type="button" class="btn btn-primary" onclick="closeModal('galleryModal')">Close</button>
      </div>
    </div>
  </div>

  <script src="script.js"></script>
</body>
</html>
