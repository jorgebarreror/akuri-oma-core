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
/**
 * Tool: run-ng-build — STEP 08. Runs the deterministic frontend build and requires 0 errors.
 * The audit engine itself lives in tools/ (plain node/ts-node, no Angular) so it NEVER
 * interacts with the build.
 * USAGE: ts-node run-ng-build.ts <platform> [--project=<name>]
 * EXIT:  0 = build green, 1 = build FAIL, 2 = usage
 */
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
const child_process_1 = require("child_process");
const platform = process.argv[2];
const project = (process.argv.find(a => a.startsWith('--project=')) || '').slice('--project='.length);
if (!platform) {
    console.error('USAGE: run-ng-build.ts <platform> [--project=<name>]');
    process.exit(2);
}
const ngBin = path.join(platform, 'node_modules', '.bin', 'ng');
if (!fs.existsSync(ngBin)) {
    console.log('FAIL: ng CLI not found. Aborting the build step.');
    process.exit(1);
}
const args = [ngBin, 'build'];
if (project)
    args.push(project);
args.push('--delete-output-path');
try {
    (0, child_process_1.execFileSync)(args[0], args.slice(1), { cwd: platform, encoding: 'utf8', stdio: ['ignore', 'inherit', 'inherit'] });
}
catch (e) {
    console.log(`FAIL: build exited with errors (status ${e.status}).`);
    process.exit(1);
}
console.log('PASS: frontend build green (0 errors).');
