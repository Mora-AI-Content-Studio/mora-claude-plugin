---
type: 'llm'
focus: 'mock_calls'
---

PASS if the last summarize_ad_patterns call uses the same search filters as a find_ads call before it: the same query, or the same industry and text_contains (limit, sort and workspace may differ). FAIL if summarize_ad_patterns searched with different filters from every find_ads call (for example find_ads by query and summarize by industry and text_contains).
