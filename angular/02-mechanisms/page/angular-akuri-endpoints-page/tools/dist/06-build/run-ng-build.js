#!/usr/bin/env ts-node
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
/** Tool: run-ng-build — STEP 06 (build probe, non-blocking). Compiles the Angular workspace and
 *  requires 0 errors. The audit engine lives in tools/ and is excluded from the app tsconfig.
 *  EXIT 0=build green, 1=build errors, 2=usage/error. */
const child_process_1 = require("child_process");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const platform = process.argv[2];
if (!platform) {
    console.error('USAGE: run-ng-build.ts <platformRoot> [--project=<angularProject>]');
    process.exit(2);
}
const projectArg = process.argv.find(a => a.startsWith('--project='));
const ng = path.join(platform, 'node_modules', '.bin', 'ng');
if (!fs.existsSync(ng)) {
    console.log('FAIL: ng not found at ' + ng + ' — platform not installed. ABORT.');
    process.exit(1);
}
const args = ['build'];
if (projectArg)
    args.push(projectArg.slice('--project='.length));
args.push('--delete-output-path');
try {
    const out = String((0, child_process_1.execFileSync)(ng, args, { cwd: platform, encoding: 'utf8' }));
    process.stdout.write(out + '\n');
    console.log('PASS: build green.');
    process.exit(0);
}
catch (e) {
    process.stdout.write(((e.stdout || '') + (e.stderr || '') + '\n'));
    console.log('FAIL: build errors.');
    process.exit(1);
}
