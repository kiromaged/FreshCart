#!/usr/bin/env node

/**
 * Automated Next.js Memory Leak Detector
 * Captures heap snapshots while the dev server runs
 */

const { spawn } = require('child_process');
const http = require('http');
const MemoryProfiler = require('./memory-profiler');

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

class LeakDetector {
  constructor() {
    this.profiler = new MemoryProfiler();
    this.devServer = null;
    this.snapshotInterval = null;
    this.isRunning = false;
  }

  /**
   * Check if server is ready
   */
  async waitForServer(port = 3000, maxAttempts = 30) {
    for (let i = 0; i < maxAttempts; i++) {
      try {
        await new Promise((resolve, reject) => {
          const req = http.get(`http://localhost:${port}`, (res) => {
            if (res.statusCode === 200 || res.statusCode === 404) {
              resolve();
            } else {
              reject();
            }
          });
          req.on('error', reject);
          req.setTimeout(1000);
        });
        return true;
      } catch (e) {
        await new Promise(r => setTimeout(r, 1000));
      }
    }
    return false;
  }

  /**
   * Start the dev server
   */
  startDevServer() {
    return new Promise((resolve, reject) => {
      log('\n🚀 Starting Next.js dev server...', 'cyan');
      
      this.devServer = spawn('npm', ['run', 'dev'], {
        stdio: ['ignore', 'pipe', 'pipe'],
        shell: true,
      });

      let output = '';
      this.devServer.stdout.on('data', (data) => {
        output += data.toString();
        if (output.includes('ready') || output.includes('compiled')) {
          log('✅ Dev server ready!', 'green');
          resolve();
        }
      });

      this.devServer.stderr.on('data', (data) => {
        console.error(data.toString());
      });

      this.devServer.on('error', reject);
      
      // Timeout after 30 seconds
      setTimeout(() => {
        if (!output.includes('ready')) {
          reject(new Error('Dev server startup timeout'));
        }
      }, 30000);
    });
  }

  /**
   * Start periodic snapshots
   */
  startSnapshots(intervalSeconds = 60) {
    log(`\n📸 Taking snapshots every ${intervalSeconds} seconds`, 'cyan');
    log('💡 Open http://localhost:3000 and use your app', 'yellow');
    log('💡 Press Ctrl+C to stop and generate report', 'yellow');

    let snapshotCount = 0;

    this.snapshotInterval = setInterval(() => {
      snapshotCount++;
      const filepath = this.profiler.takeSnapshot(`interval-${snapshotCount}`);
      this.profiler.recordMemory(`Snapshot ${snapshotCount}`);
      
      const usage = process.memoryUsage();
      const heapMB = Math.round(usage.heapUsed / 1024 / 1024);
      const rssMB = Math.round(usage.rss / 1024 / 1024);
      
      log(`📸 Snapshot ${snapshotCount}: Heap ${heapMB}MB, RSS ${rssMB}MB`, 'blue');
    }, intervalSeconds * 1000);
  }

  /**
   * Stop detection and generate report
   */
  async stop() {
    log('\n\n⏹️  Stopping leak detector...', 'cyan');

    if (this.snapshotInterval) {
      clearInterval(this.snapshotInterval);
    }

    if (this.devServer) {
      this.devServer.kill();
      await new Promise(r => setTimeout(r, 1000));
    }

    // Generate final report
    const report = this.profiler.generateReport();
    this.profiler.printReadings();

    log('\n📊 ANALYSIS COMPLETE', 'green');
    log(`📁 Snapshots saved to: ./memory-snapshots/`, 'green');
    log(`📄 Report saved to: ./memory-snapshots/memory-report.json`, 'green');

    log('\n📈 NEXT STEPS:', 'cyan');
    log('1. Analyze snapshots with: node leak-pattern-analyzer.js', 'cyan');
    log('2. Or open snapshots in Chrome DevTools:', 'cyan');
    log('   - DevTools > Memory > Load heap snapshot', 'cyan');
    log('   - Compare snapshots to find growing objects', 'cyan');

    process.exit(0);
  }

  /**
   * Run the detector
   */
  async run() {
    this.isRunning = true;

    // Handle Ctrl+C
    process.on('SIGINT', () => this.stop());

    try {
      log('\n🔍 NEXT.JS MEMORY LEAK DETECTOR', 'blue');
      log('='.repeat(60), 'blue');

      // Take baseline snapshot
      log('\n📸 Taking baseline snapshot...', 'cyan');
      this.profiler.takeSnapshot('baseline');
      this.profiler.recordMemory('Baseline');

      // Start dev server
      await this.startDevServer();
      await this.waitForServer();

      // Start periodic snapshots
      this.startSnapshots(60);

    } catch (error) {
      log(`\n❌ Error: ${error.message}`, 'red');
      process.exit(1);
    }
  }
}

// Run detector
const detector = new LeakDetector();
detector.run();
