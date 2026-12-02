<?php
/**
 * Aman AI — Easy Customization Config File
 * Edit any value below to customize the entire PHP website.
 */

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// 1. Site & Owner Details
define('SITE_NAME', 'Aman AI');
define('SITE_TAGLINE', 'Community Cooperative Banking');
define('OWNER_NAME', 'Aman');
define('CONTACT_PHONE', '+977-9801065996');
define('CONTACT_PHONE_RAW', '9801065996');
define('WHATSAPP_URL', 'https://wa.me/9779801065996');
define('CONTACT_EMAIL', 'ay9701066@gmail.com');
define('CONTACT_ADDRESS', 'Kalaiya, Bara');

// 2. Demo Login (Change before live deployment)
define('DEMO_USERNAME', 'aman');
define('DEMO_PASSWORD', 'aman123');

// 3. Cooperative Summary Numbers
$STATS = [
    ['label' => 'Net Balance',       'value' => 'NPR 5,000.00'],
    ['label' => 'Total Deposits',    'value' => 'NPR 5,000.00'],
    ['label' => 'Total Investments', 'value' => 'NPR 500.00'],
    ['label' => 'Amount per Share',  'value' => 'NPR 1,000.00'],
];

// 4. Services List
$SERVICES = [
    ['num' => '01.', 'title' => 'Deposits',        'desc' => 'Secure savings accounts with fair interest rates and Nepali calendar tracking (2083).'],
    ['num' => '02.', 'title' => 'Investments',     'desc' => 'Opportunities to grow wealth through community projects with daily interest tracking.'],
    ['num' => '03.', 'title' => 'Loans',           'desc' => 'Affordable loans designed to support growth, not burden, with flexible repayment.'],
    ['num' => '04.', 'title' => 'Digital Banking', 'desc' => 'Easy dashboards, reports, and secure online services for members and admins.'],
];

// 5. Service Plans
$PLANS = [
    [
        'name'     => 'Basic Plan (Free)',
        'desc'     => 'Ideal for community groups starting out.',
        'monthly'  => 'NPR 000/mo',
        'annual'   => 'NPR 0,000/year',
        'featured' => false,
        'features' => ['Savings Account', 'Basic Loan Access', 'Online Dashboard'],
    ],
    [
        'name'     => 'Standard Plan',
        'desc'     => 'Best for growing community groups.',
        'monthly'  => 'NPR 0,000/mo',
        'annual'   => 'NPR 00,000/year',
        'featured' => true,
        'features' => ['Savings + Investment', 'Loan Discounts', 'Group Reports'],
    ],
    [
        'name'     => 'Premium Plan',
        'desc'     => 'For larger groups with advanced needs.',
        'monthly'  => 'NPR 0,000/mo',
        'annual'   => 'NPR 00,000/year',
        'featured' => false,
        'features' => ['Advanced Investment Tools', 'Higher Loan Limits', 'Priority Support'],
    ],
    [
        'name'     => 'Enterprise Plan',
        'desc'     => 'Tailored for cooperatives & institutions.',
        'monthly'  => 'NPR 0,000/mo',
        'annual'   => 'NPR 00,000/year',
        'featured' => false,
        'features' => ['Custom Solutions', 'Dedicated Manager', 'Full Digital Banking Suite'],
    ],
];

// 6. Gallery Cards
$GALLERY = [
    [
        'title'   => 'Dashboards',
        'desc'    => 'Financial overview of Net Balance, Deposits, Investments, Withdrawals, and Expenses.',
        'modal'   => 'Dashboards — Financial Summary',
        'details' => 'Net Balance: NPR 5,000.00 | Total Deposits: NPR 5,000.00 | Total Investments: NPR 500.00',
    ],
    [
        'title'   => 'Dashboards',
        'desc'    => 'Group metrics including remaining balance, share value, and active members.',
        'modal'   => 'Dashboards — Group Overview',
        'details' => 'Amount Remaining: NPR 4,500.00 | Amount per Share: NPR 1,000.00 | Active Members: 2 | Total Share: 5',
    ],
    [
        'title'   => 'Members in Action',
        'desc'    => 'Onboard members with ID, joining date, contact details, and share count.',
        'modal'   => 'Members in Action',
        'details' => 'Add Member ID #138 | Name: Aman | Mobile: 9801065996 | Shares: 1',
    ],
    [
        'title'   => 'Deposits in Action',
        'desc'    => 'Record verified savings deposits with Nepali calendar year and month tracking.',
        'modal'   => 'Deposits in Action',
        'details' => 'Deposit Year (Nepali): 2083 | Month: Shrawan | Status: Verified',
    ],
    [
        'title'   => 'Investments in Action',
        'desc'    => 'Issue community loans or investments with custom principal and interest rates.',
        'modal'   => 'Investments in Action',
        'details' => 'Principal: NPR 500.00 | Annual Interest: 12.00% | Start Date: 2026-08-07',
    ],
    [
        'title'   => 'Payments in Action',
        'desc'    => 'Calculate accrued interest, apply discounts, and settle principal or interest.',
        'modal'   => 'Payments in Action',
        'details' => 'Investment ID #4 | Principal: Rs. 500.00 | Accrued Interest: Rs. 0.16 | Discount Supported',
    ],
];

// Helper to safely escape HTML output
function e($value) {
    return htmlspecialchars((string)$value, ENT_QUOTES, 'UTF-8');
}
