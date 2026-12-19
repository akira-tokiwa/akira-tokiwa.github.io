import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/**
 * Slim the @fontsource stylesheet:
 * - drop legacy .woff fallbacks (every modern browser supports woff2), halving font CSS
 * - keep font-display: optional/swap clean while fonts load asynchronously via src/fonts.ts
 */
function slimFontsource(): Plugin {
  return {
    name: 'slim-fontsource',
    enforce: 'pre',
    transform(code, id) {
      if (!id.includes('@fontsource') || !id.endsWith('.css')) return null
      return code
        .replace(/,\s*url\([^)]+\.woff\)\s*format\(['"]woff['"]\)/g, '')
        .replace(/font-display:\s*swap/g, 'font-display: optional')
    },
  }
}

/**
 * Replace Emscripten embind's two `new Function(...)` JIT thunks in `mujoco-js`
 * with equivalent static closures (matching `-sDYNAMIC_EXECUTION=0`) so MuJoCo WASM
 * runs under strict Content-Security-Policy (`'wasm-unsafe-eval'` without `'unsafe-eval'`).
 */
function cspSafeMujoco(): Plugin {
  return {
    name: 'csp-safe-mujoco',
    enforce: 'pre',
    transform(code, id) {
      if (!id.includes('mujoco_wasm.js')) return null
      const patched = code
        .replace(
          /let \[args, invokerFnBody\] = createJsInvoker\(argTypes, isClassMethodFunc, returns, isAsync\);\s*var invokerFn = new Function\(\.\.\.args, invokerFnBody\)\(\.\.\.closureArgs\);/,
          `var invokerFn = function(...jsArgs) {
            checkArgCount(jsArgs.length, minArgs, expectedArgCount, humanName, throwBindingError);
            var destructors = needsDestructorStack ? [] : null;
            var wired = [cppTargetFunc];
            if (isClassMethodFunc) wired.push(argTypes[1]['toWireType'](destructors, this));
            for (var i = 0; i < expectedArgCount; ++i) wired.push(argTypes[i + 2]['toWireType'](destructors, jsArgs[i]));
            var rv = cppInvokerFunc.apply(null, wired);
            if (needsDestructorStack) { runDestructors(destructors); }
            else {
              for (var j = isClassMethodFunc ? 1 : 2; j < argTypes.length; ++j) {
                var w = j === 1 ? wired[1] : wired[(isClassMethodFunc ? 2 : 1) + (j - 2)];
                if (argTypes[j].destructorFunction !== null) argTypes[j].destructorFunction(w);
              }
            }
            if (returns) return argTypes[0]['fromWireType'](rv);
          };`,
        )
        .replace(
          /var invokerFunction = new Function\(\.\.\.params, functionBody\)\(\.\.\.args\);/,
          `var invokerFunction = function(obj, func, destructorsRef, rawArgs) {
            var off = 0, callArgs = [];
            for (var i = 0; i < argCount; ++i) {
              callArgs.push(types[i].readValueFromPointer(rawArgs + off));
              off += types[i].argPackAdvance;
            }
            var rv = kind === 1 ? new func(...callArgs) : func.apply(obj, callArgs);
            if (!retType.isVoid) return emval_returnValue(retType, destructorsRef, rv);
          };`,
        )
      if (patched === code) throw new Error('cspSafeMujoco: expected embind patterns not found')
      return patched
    },
  }
}

// Served from the root of https://atokiwa-tech.github.io/
// (override via VITE_BASE_PATH='/<repo>/' for subpath staging).
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [slimFontsource(), cspSafeMujoco(), react()],
  build: {
    // Never base64-inline font subsets into CSS; keep heavy 3D/WASM simulator in its own lazy chunk.
    assetsInlineLimit: (file) => (/\.woff2?$/.test(file) ? false : undefined),
    chunkSizeWarningLimit: 12000,
  },
})
