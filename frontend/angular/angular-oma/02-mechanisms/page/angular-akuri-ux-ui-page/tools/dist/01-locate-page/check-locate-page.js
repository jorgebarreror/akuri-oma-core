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
/** Tool: check-locate-page — STEP 01 (ux/ui). Verifies the page orchestrator exists, the page
 *  is non-empty, and the page's UX/UI SPEC exists (docs/testing/ui-ux/spec.md → the scenarios
 *  that Stage-2 evaluates). No spec → nothing to evaluate at UX/UI level → ABORT.
 *  EXIT 0=PASS, 1=FAIL, 2=usage. */
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const common_1 = require("../lib/common");
const pageRoot = process.argv[2];
if (!pageRoot) {
    console.error('USAGE: check-locate-page.ts <pageRoot>');
    process.exit(2);
}
const stem = path.basename(pageRoot);
const orchestrator = path.join(pageRoot, stem + '.page.ts');
let failed = false;
if (!fs.existsSync(orchestrator)) {
    console.log(`FAIL: page orchestrator missing: ${orchestrator}`);
    failed = true;
}
if (fs.readdirSync(pageRoot).length === 0) {
    console.log(`FAIL: ${pageRoot} is empty. Nothing to evaluate.`);
    failed = true;
}
const spec = (0, common_1.uxuiSpec)(pageRoot);
if (!fs.existsSync(spec)) {
    console.log(`FAIL: UX/UI spec not found: ${spec} — nothing to evaluate at UX/UI level. ABORT.`);
    failed = true;
}
else {
    console.log(`PASS: UX/UI spec present (${spec}).`);
}
if (failed)
    process.exit(1);
console.log(`PASS: page '${stem}' located with a UX/UI spec to evaluate.`);
process.exit(0);
