#!/usr/bin/env npx ts-node

/**
 * Manual test script for Zaya Monitor
 *
 * Loads `.env.local` then `.env` (same idea as Next.js). Put your real
 * `TEAMS_WEBHOOK_URL` from Teams in `.env.local` — it is gitignored.
 *
 * Usage:
 *   pnpm test:zaya-monitor
 */

import './load-env';
import { runZayaMonitor } from '../lib/zaya-monitor';

async function main() {
  console.log('🚀 Starting Zaya Monitor Test...\n');
  console.log('📋 Configuration:');
  console.log(`   Email: ${process.env.ZAYA_EMAIL || 'NOT SET'}`);
  console.log(`   Password: ${process.env.ZAYA_PASSWORD ? '***SET***' : 'NOT SET'}`);
  console.log(`   Teams Webhook: ${process.env.TEAMS_WEBHOOK_URL ? '***SET***' : 'NOT SET'}`);
  console.log('\n');

  const startTime = Date.now();

  try {
    const result = await runZayaMonitor();

    const duration = ((Date.now() - startTime) / 1000).toFixed(2);

    console.log('\n✅ Test completed in ' + duration + 's\n');
    console.log('📊 Results:');
    console.log(`   Success: ${result.success ? '✓ Yes' : '✗ No'}`);
    console.log(`   Timestamp: ${result.timestamp}`);
    console.log(`   Errors: ${result.errors.length}`);

    if (result.errors.length > 0) {
      console.log('\n   Error Details:');
      result.errors.forEach((error, index) => {
        console.log(`   ${index + 1}. ${error}`);
      });
    }

    console.log('\n📝 Details:');
    Object.entries(result.details).forEach(([key, value]) => {
      console.log(`   ${key}: ${value}`);
    });

    console.log('\n');
    process.exit(result.success ? 0 : 1);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error('\n❌ Test failed with error:');
    console.error('   ' + errorMessage);
    console.error('\n');
    process.exit(1);
  }
}

main();
