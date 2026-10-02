# modules — the feature modules

Each module is a folder (`welcome`, `auth`, …); inside it, `pages/` holds one folder per
page (`pages/<page>/`). A module may carry a `layout.tsx` (the shell) that wraps its pages.
URL = location: `modules/<module>/pages/<page>`.
