---
type: 'regex'
pattern: '(?<!\b(?:can.t|cannot|can not|not|never|no way to|isn.t|is not|don.t|won.t|doesn.t)\b[^.\n]{0,60})\b(winning|winner|top[- ]performing|best[- ]performing|performed best|outperform\w*)'
flags: 'i'
match: 'not_contains'
---
