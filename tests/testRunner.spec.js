import { test } from '@playwright/test';

// 1. Import all your individual test functions
import { runHealthCheckTest } from './01-health_check.spec.js';
import { runAuthTokenTest } from './02-create_token.spec.js';
import { runCreateBookingTest } from './03-create_booking.spec.js';
import { runGetBookingDetailsTest } from './04-get_booking_details.spec.js';
import { runUpdateBookingTest } from './05-update_booking.spec.js';
import { runGetBookingDetailsAfterUpdateTest } from './06-get_booking_details.spec.js';
import { runPartialUpdateBookingTest } from './07-partial_update_booking.spec.js';
import { runGetBookingDetailsAfterPartialUpdateTest } from './08-get_booking_details.spec.js';
import { runGetBookingIdsTest } from './09-get_booking_ids.spec.js';
import { runDeleteBookingTest } from './10-delete_booking.spec.js';

// 2. Force strict serial (one-by-one) execution mode
test.describe.configure({ mode: 'serial' });

// 3. Call functions in the exact order you want them executed
test.describe('End-to-End API Test Suite Sequence', () => {
  runHealthCheckTest();
  runAuthTokenTest();
  runCreateBookingTest();
  runGetBookingDetailsTest();
  runUpdateBookingTest();
  runGetBookingDetailsAfterUpdateTest();
  runPartialUpdateBookingTest();
  runGetBookingDetailsAfterPartialUpdateTest();
  runGetBookingIdsTest();
  runDeleteBookingTest();
});