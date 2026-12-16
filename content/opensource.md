---
# Open-source contributions, shown on /work. One entry per project contributed to;
# each change links to its merged pull request.
projects:
- name: PyZX
  org: zxcalc
  href: https://github.com/zxcalc/pyzx
  about: The Python library for rewriting and optimising quantum circuits with the ZX-calculus, used in quantum computing research.
  changes:
  - ref: '#524'
    href: https://github.com/zxcalc/pyzx/pull/524
    date: 2026-10
    title: Correct inverses for five gate types
    line: Fixed how the U2, U3, CU3, CU and CSX gates are inverted, with tests for each.
  - ref: '#525'
    href: https://github.com/zxcalc/pyzx/pull/525
    date: 2026-10
    title: Keep the measurement basis when turning a graph back into a circuit
    line: Measurements no longer silently lost their basis after a colour change in the diagram.
  - ref: '#527'
    href: https://github.com/zxcalc/pyzx/pull/527
    date: 2026-10
    title: Compare phases in gate equality
    line: Two gates with different angles used to count as equal. This came out of the review of #524.
  - ref: '#529'
    href: https://github.com/zxcalc/pyzx/pull/529
    date: 2026-10
    title: Fix the YPhase gate's text form and Quipper round trip
    line: Circuits with a YPhase gate can now be written out and read back in correctly.
---
