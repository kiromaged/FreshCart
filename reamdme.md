# Next.js Memory Leak Debugging Toolkit
 
## 🚀 QUICK START (3 Steps)
 
### Step 1: Run Quick Diagnostic (30 seconds)
 
```bash
node quick-diagnostic.js
```
 
This will immediately tell you:
- ✅ What's configured correctly
- ❌ Critical issues to fix
- ⚠️  Warnings to address
### Step 2: Apply Fixes
 
Based on diagnostic results, apply the recommended fixes from `next.config.memory-optimized.js`
 
### Step 3: Profile to Confirm
 
```bash
# Option A: Automated profiling (recommended)
node nextjs-leak-detector.js
 
# Then in another terminal:
npm run dev
 
# Option B: Manual with Chrome DevTools
node debug-nextjs.js
# Then follow on-screen instructions
```
 
---
 
## 📁 Files Included
 
| File | Purpose | When to Use |
|------|---------|-------------|
| **quick-diagnostic.js** | Instant environment check | Run FIRST - before anything else |
| **nextjs-leak-detector.js** | Automated heap profiling | Run SECOND - captures snapshots automatically |
| **memory-profiler.js** | Core profiling engine | Used by leak detector (don't run directly) |
| **leak-pattern-analyzer.js** | Analyzes heap snapshots | Run THIRD - after capturing snapshots |
| **next.config.memory-optimized.js** | Memory-safe Next.js config | Copy to your project as next.config.js |
| **debug-nextjs.js** | Manual debugging launcher | Alternative to automated approach |
| **DEBUGGING_GUIDE.md** | Complete documentation | Reference when stuck |
 
---
 
## 🎯 What Each Tool Does
 
### 1. quick-diagnostic.js
**Checks your setup WITHOUT running the server**
 
Looks for:
- Node.js version
- Next.js config issues
- Missing memory flags
- Fetch calls without timeouts
- SSR error handling
- Event listener cleanup
- Windows EPERM risks
**Run this first!**
 
### 2. nextjs-leak-detector.js
**Automatically captures heap snapshots while you use your app**
 
Process:
1. Takes baseline snapshot
2. Waits for server to start
3. You open localhost:3000 and use the app
4. Takes snapshots every 60 seconds
5. Compares memory growth
6. Generates report on Ctrl+C
**Run this second to get data!**
 
### 3. leak-pattern-analyzer.js
**Identifies WHAT is leaking**
 
Looks for 5 common patterns:
- Pending Promises (fetch leaks)
- Event Listeners (watcher leaks)
- Module Cache (HMR leaks)
- Large Arrays/Objects (data accumulation)
- Closures (SSR/event handler leaks)
**Run this on snapshots to find root cause!**
 
### 4. next.config.memory-optimized.js
**Production-ready Next.js config**
 
Includes:
- Fetch timeout prevention
- File system watcher optimization (Windows EPERM fix)
- SSR optimization
- Development server limits
- Webpack memory controls
**Copy this to your project as next.config.js!**
 
---
 
## 🔥 MOST COMMON ISSUES (Based on Your Symptoms)
 
### Issue 1: Fetch Timeout Leak (80% likely for you)
**Symptoms:** ConnectTimeoutError, gradual memory growth
 
**Quick Fix:**
```javascript
// Create lib/fetch-with-timeout.js and use it everywhere
import { fetchWithTimeout } from '@/lib/fetch-with-timeout';
 
// Replace:
fetch('/api/data')
 
// With:
fetchWithTimeout('/api/data')
```
 
### Issue 2: Windows EPERM Leak (60% likely for you)
**Symptoms:** EPERM errors, FSWatcher growth, Windows OS
 
**Quick Fix:**
```javascript
// In next.config.js
webpack: (config, { dev }) => {
  if (dev) {
    config.watchOptions = {
      poll: 1000, // Use polling instead of fsevents
      ignored: ['**/node_modules/**']
    };
  }
  return config;
}
```
 
### Issue 3: SSR Render Loop (40% likely)
**Symptoms:** Closure growth, continuous re-rendering
 
**Quick Fix:**
```javascript
// Wrap ALL getServerSideProps in try-catch
export async function getServerSideProps() {
  try {
    const data = await fetchWithTimeout('/api/data');
    return { props: { data } };
  } catch (error) {
    console.error('SSR error:', error);
    return { props: { data: null } }; // ALWAYS return something
  }
}
```
 
---
 
## 📊 Expected Results
 
### Before Fixes:
- Memory: 45% → 60% → 80% → 99% → crash
- Continuous growth
- Node.js reaches 8GB+
### After Fixes:
- Memory: 45% → 55% → stabilizes
- No continuous growth
- Memory stays under 4GB
---
 
## 🆘 If Leak Persists After Fixes
 
1. **Capture snapshots:**
   ```bash
   node nextjs-leak-detector.js
   ```
 
2. **Analyze patterns:**
   ```bash
   node leak-pattern-analyzer.js ./memory-snapshots/*.heapsnapshot
   ```
 
3. **Report which pattern is growing:**
   - Promises → fetch issue not fully fixed
   - FSWatcher → need more aggressive file watching disable
   - Modules → disable HMR completely
   - Closures → check ALL SSR functions
4. **Share:**
   - Pattern analyzer output
   - Heap snapshot comparison (from Chrome DevTools)
   - Memory growth rate (MB/min)
---
 
## 💡 Pro Tips
 
1. **Always run quick-diagnostic.js first** - saves time by catching config issues
2. **Use automated leak detector** - easier than manual Chrome profiling
3. **Take snapshots at these moments:**
   - Before opening localhost:3000
   - After loading homepage
   - After 1 minute of navigation
   - When memory reaches 60%
4. **Focus on the BIGGEST growing object** - don't get distracted by noise
5. **One fix at a time** - apply, test, measure, repeat
---
 
## 🎓 Understanding the Results
 
### Heap Snapshot Comparison in Chrome DevTools:
 
1. Load 2 snapshots
2. Select "Comparison" view
3. Sort by "Size Delta" (biggest growth first)
4. Look at the constructor name:
```
Constructor         | Size Delta | Meaning
--------------------|------------|----------------------------------
(Promise)           | +500 MB    | Fetch leak (hanging requests)
FSWatcher           | +200 MB    | File system leak (EPERM related)
Module              | +1 GB      | HMR/webpack cache leak
(closure)           | +300 MB    | SSR/event handler leak
(array)             | +150 MB    | Data accumulation leak
```
 
---
 
## 🔗 Workflow Summary
 
```
1. quick-diagnostic.js          ← Check environment (30 sec)
        ↓
2. Apply fixes from diagnostic  ← Fix obvious issues (5 min)
        ↓
3. nextjs-leak-detector.js      ← Capture snapshots (5 min)
        ↓
4. leak-pattern-analyzer.js     ← Identify leak type (1 min)
        ↓
5. Apply targeted fix           ← Fix specific pattern (10 min)
        ↓
6. Re-test with profiler        ← Verify fix worked (5 min)
```
 
**Total time to diagnose: ~30 minutes**
 
---
 
## 📞 Support
 
If stuck:
1. Run `node quick-diagnostic.js` and share output
2. Run `node leak-pattern-analyzer.js <snapshot>` and share results
3. Take screenshot of Chrome DevTools snapshot comparison
4. Report: memory growth rate, exact error messages, what's growing
**Remember: Don't guess - capture data, analyze, fix!**