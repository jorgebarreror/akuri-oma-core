#!/usr/bin/env python3
"""Deterministic CHECKER for how-to-write-module-docs.

Validates the module documentation triplet (01-purpose, 02-strategies, 03-capabilities)
and the construction record (README.md).

Exit codes:
  0 = PASS (all checks pass)
  1 = FAIL (any check fails)
  2 = INVALID USAGE
"""
import argparse, os, re, sys, json

REQUIRED_01 = ['Problem', 'User', 'Value Proposition', 'Success Metrics']
REQUIRED_02 = ['Architecture', 'Port Contracts', 'Data Ownership', 'Lifecycle Policies', 'Cross-Module Walls', 'Non-Goals']
REQUIRED_03 = ['Capabilities']
REQUIRED_README = ['Construction Record']

CAP_TABLE_HEADER = re.compile(r'\|\s*ID\s*\|\s*Capability\s*\|\s*Input Contract\s*\|\s*Output Contract\s*\|\s*Business Rules\s*\|\s*Vertical Ref\s*\|')
README_TABLE_HEADER = re.compile(r'\|\s*Capability\s*\|\s*Status\s*\|\s*Use-Case\(s\)\s*\|\s*Port\(s\)\s*\|\s*Controller\(s\)\s*\|\s*Tests\s*\|\s*Gaps')

def read_file(path):
    try:
        with open(path, 'r', encoding='utf-8') as f:
            return f.read()
    except FileNotFoundError:
        return None

def check_sections(content, required, label):
    missing = []
    for sec in required:
        # Check for ## Section or # Section
        if not re.search(rf'^#+\s*{re.escape(sec)}\b', content, re.MULTILINE | re.IGNORECASE):
            missing.append(sec)
    return missing

def check_01_purpose(path):
    content = read_file(path)
    if content is None:
        return [f"MISSING: {path}"]
    missing = check_sections(content, REQUIRED_01, '01-purpose')
    # Check Success Metrics table exists
    if 'Success Metrics' not in missing:
        if not re.search(r'\|\s*Metric\s*\|\s*Target\s*\|\s*Measurement\s*\|', content):
            missing.append('Success Metrics table')
    return [f"01-purpose: missing {m}" for m in missing]

def check_02_strategies(path):
    content = read_file(path)
    if content is None:
        return [f"MISSING: {path}"]
    missing = check_sections(content, REQUIRED_02, '02-strategies')
    # Check Port Contracts table
    if 'Port Contracts' not in missing:
        if not re.search(r'\|\s*Port Symbol\s*\|\s*Direction\s*\|\s*Consumer\s*\|\s*Description\s*\|', content):
            missing.append('Port Contracts table')
    # Check Lifecycle Policies table
    if 'Lifecycle Policies' not in missing:
        if not re.search(r'\|\s*Entity\s*\|\s*RecordStatus Flow\s*\|\s*Soft-Delete\s*\|\s*Archive\s*\|\s*Purge Rules\s*\|', content):
            missing.append('Lifecycle Policies table')
    return [f"02-strategies: missing {m}" for m in missing]

def check_03_capabilities(path):
    content = read_file(path)
    if content is None:
        return [f"MISSING: {path}"]
    missing = check_sections(content, REQUIRED_03, '03-capabilities')
    errors = []
    if 'Capabilities' not in missing:
        if not CAP_TABLE_HEADER.search(content):
            errors.append('03-capabilities: missing Capabilities table with required columns')
        # Extract capability IDs (matches | C1 | or | C1 — ... | formats)
        cap_ids = re.findall(r'\|\s*(C\d+)\s*(?:\||—)', content)
        if not cap_ids:
            errors.append('03-capabilities: no capability rows (C1, C2, ...) found')
    return [f"03-capabilities: {e}" for e in errors] + [f"03-capabilities: missing {m}" for m in missing]

def check_readme(path, cap_ids):
    content = read_file(path)
    if content is None:
        return [f"MISSING: {path}"]
    missing = check_sections(content, REQUIRED_README, 'README')
    errors = []
    if 'Construction Record' not in missing:
        if not README_TABLE_HEADER.search(content):
            errors.append('README: missing Construction Record table with required columns')
        else:
            # Check each capability has a row (matches | C1 — ... | or | C1 | ... |)
            for cid in cap_ids:
                if not re.search(rf'\|\s*{re.escape(cid)}\s*(?:\||—)', content):
                    errors.append(f'README: capability {cid} missing from Construction Record')
    return [f"README: {e}" for e in errors] + [f"README: missing {m}" for m in missing]

def check_orphan_artifacts(module_dir, cap_ids):
    """Check for use-cases/ports/controllers not referenced in capabilities."""
    errors = []
    uc_dir = os.path.join(module_dir, 'application', 'use-cases')
    if os.path.isdir(uc_dir):
        for root, dirs, files in os.walk(uc_dir):
            for f in files:
                if f.endswith('.use-case.ts'):
                    # Check if referenced in any capability detail
                    pass  # Would need to parse 03-capabilities for use-case refs
    return errors

def check_cross_module_ports(module_dir):
    """Verify OUTBOUND port symbols in 02-strategies exist in code.
    Only ports with Direction=outbound in the Port Contracts table are checked."""
    strategies_path = os.path.join(module_dir, 'docs', 'info', '02-strategies.md')
    content = read_file(strategies_path)
    if not content:
        return []
    
    # Parse Port Contracts table to find outbound ports
    # Table format: | Port Symbol | Direction | Consumer | Description |
    outbound_ports = []
    lines = content.split('\n')
    in_table = False
    for line in lines:
        if 'Port Symbol' in line and 'Direction' in line and 'Consumer' in line:
            in_table = True
            continue
        if in_table:
            if not line.strip().startswith('|'):
                break
            # Parse row: | `COMMERCIAL_REPOSITORY` | outbound | this module | ... |
            m = re.match(r'\|\s*`([A-Z_]+_(?:REPOSITORY|PORT))`\s*\|\s*(outbound|inbound)\s*\|', line)
            if m:
                port, direction = m.group(1), m.group(2)
                if direction == 'outbound':
                    outbound_ports.append(port)
    
    errors = []
    for port in outbound_ports:
        # Search in domain/ports/ — the symbol may live in a file whose NAME differs
        # (e.g. MATERIAL_ALLOCATION_REPOSITORY in project-allocation.repository.port.ts).
        # Accept two signals: symbol in file CONTENT, or normalized symbol in file NAME.
        port_normalized = port.lower().replace('_', '-')
        port_parts = port.lower().split('_')
        found = False
        for root, dirs, files in os.walk(os.path.join(module_dir, 'domain', 'ports')):
            for f in files:
                if not f.endswith('.ts'):
                    continue
                # Signal 1: the exact symbol appears in the file content
                txt = read_file(os.path.join(root, f)) or ''
                if port in txt:
                    found = True
                    break
                # Signal 2: normalized symbol in the file name
                f_lower = f.lower()
                if (port_normalized in f_lower or
                    '-'.join(port_parts) in f_lower or
                    '.'.join(port_parts) in f_lower or
                    all(part in f_lower for part in port_parts)):
                    found = True
                    break
        if not found:
            errors.append(f'Outbound port symbol `{port}` declared in 02-strategies but no port file found in domain/ports/')
    return errors

def scaffold(module_dir):
    """Create template files."""
    info_dir = os.path.join(module_dir, 'docs', 'info')
    os.makedirs(info_dir, exist_ok=True)
    
    templates = {
        '01-purpose.md': read_file(os.path.join(os.path.dirname(__file__), '..', 'how-to-write-module-docs.template.md')).split('## 01-purpose.md Template')[1].split('## 02-strategies.md Template')[0].strip(),
        '02-strategies.md': read_file(os.path.join(os.path.dirname(__file__), '..', 'how-to-write-module-docs.template.md')).split('## 02-strategies.md Template')[1].split('## 03-capabilities.md Template')[0].strip(),
        '03-capabilities.md': read_file(os.path.join(os.path.dirname(__file__), '..', 'how-to-write-module-docs.template.md')).split('## 03-capabilities.md Template')[1].split('## README.md Template')[0].strip(),
        'README.md': read_file(os.path.join(os.path.dirname(__file__), '..', 'how-to-write-module-docs.template.md')).split('## README.md Template')[1].strip(),
    }
    
    for name, content in templates.items():
        dest = os.path.join(info_dir if name != 'README.md' else module_dir, name)
        if not os.path.exists(dest):
            with open(dest, 'w') as f:
                f.write(content)
            print(f"Created: {dest}")
        else:
            print(f"Exists (skipped): {dest}")
    return 0

def verify(module_dir):
    errors = []
    info_dir = os.path.join(module_dir, 'docs', 'info')
    
    errors += check_01_purpose(os.path.join(info_dir, '01-purpose.md'))
    errors += check_02_strategies(os.path.join(info_dir, '02-strategies.md'))
    cap_errors = check_03_capabilities(os.path.join(info_dir, '03-capabilities.md'))
    errors += cap_errors
    
    # Extract capability IDs from 03-capabilities
    cap_ids = []
    content_03 = read_file(os.path.join(info_dir, '03-capabilities.md'))
    if content_03:
        cap_ids = re.findall(r'\|\s*(C\d+)\s*\|', content_03)
    
    errors += check_readme(os.path.join(module_dir, 'README.md'), cap_ids)
    errors += check_cross_module_ports(module_dir)
    
    if errors:
        for e in errors:
            print(f"FAIL: {e}", file=sys.stderr)
        return 1
    print("PASS: all module documentation checks passed")
    return 0

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--module-dir', required=True, help='Absolute path to module directory (e.g. .../src/modules/business/commercial)')
    ap.add_argument('--action', choices=['scaffold', 'verify'], required=True)
    args = ap.parse_args()
    
    if not os.path.isdir(args.module_dir):
        print(f"ERROR: module directory not found: {args.module_dir}", file=sys.stderr)
        return 2
    
    if args.action == 'scaffold':
        return scaffold(args.module_dir)
    else:
        return verify(args.module_dir)

if __name__ == '__main__':
    sys.exit(main())