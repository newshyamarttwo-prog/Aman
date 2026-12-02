import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateAccruedInterest,
  calculateDashboardMetrics,
  calculateNetInterestDue,
  formatNpr,
  SEED_COOPERATIVE_STATE,
  validateContactForm,
  validateRegistrationForm,
} from './banking';

test('formatNpr formats numbers with two decimals and thousands separators', () => {
  assert.equal(formatNpr(5000), '5,000.00');
  assert.equal(formatNpr(0.16), '0.16');
  assert.equal(formatNpr(0), '0.00');
});

test('calculateAccruedInterest computes daily interest accurately', () => {
  // Rs. 500 at 12% for 1 day = 500 * 0.12 / 365 = 0.16438 -> 0.16
  assert.equal(calculateAccruedInterest(500, 12, 1), 0.16);
  assert.equal(calculateAccruedInterest(10000, 12, 365), 1200);
  assert.equal(calculateAccruedInterest(0, 12, 10), 0);
});

test('calculateNetInterestDue applies discounts and subtracts paid amounts', () => {
  assert.equal(calculateNetInterestDue(100, 25, 0), 75);
  assert.equal(calculateNetInterestDue(100, 20, 10), 70);
  assert.equal(calculateNetInterestDue(50, 80, 0), 0);
});

test('calculateDashboardMetrics matches seed cooperative numbers', () => {
  const metrics = calculateDashboardMetrics(SEED_COOPERATIVE_STATE);
  assert.equal(metrics.netBalance, 5000);
  assert.equal(metrics.totalDeposits, 5000);
  assert.equal(metrics.totalInvestments, 500);
  assert.equal(metrics.totalAmountRemaining, 4500);
  assert.equal(metrics.amountPerShare, 1000);
  assert.equal(metrics.activeMembers, 2);
  assert.equal(metrics.totalShares, 5);
  assert.equal(metrics.interestGain, 0);
});

test('validateContactForm rejects invalid email and empty fields', () => {
  const invalid = validateContactForm({
    name: '',
    email: 'not-an-email',
    mobile: '123',
    address: '',
    message: 'hi',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.mobile);
  assert.ok(invalid.errors.address);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Aman',
    email: 'ay9701066@gmail.com',
    mobile: '+977-9801065996',
    address: 'Kalaiya, Bara',
    message: 'Interested in opening a group cooperative account.',
  });
  assert.equal(valid.valid, true);
});

test('validateRegistrationForm verifies all group registration fields', () => {
  const invalid = validateRegistrationForm({
    groupName: '',
    contactName: '',
    mobile: '12',
    email: 'bad',
    address: '',
    joinDate: '',
    username: 'ab',
    password: '12',
  });
  assert.equal(invalid.valid, false);
  assert.equal(Object.keys(invalid.errors).length, 8);

  const valid = validateRegistrationForm({
    groupName: 'Kalaiya Youth Cooperative',
    contactName: 'Aman',
    mobile: '+9779801065996',
    email: 'ay9701066@gmail.com',
    address: 'Kalaiya, Bara',
    joinDate: '2026-12-02',
    username: 'kalaiya_coop',
    password: 'securepassword',
  });
  assert.equal(valid.valid, true);
});
