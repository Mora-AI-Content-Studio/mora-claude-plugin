---
expect:
  workspace_id: string
  post_id: string
  expected_updated_at: string
---

{
  "outcome": "updated",
  "post_id": "{{input.post_id}}",
  "workspace_id": "6f1c2a4e-8b3d-4c7a-9e21-3d5b7f0a9c12",
  "status": "draft",
  "updated_at": "2026-12-16T18:04:52.118204+00:00",
  "board_id": "c3e9b1f4-7a2d-4f6c-8e05-9b1a2d3c4e57",
  "board_url": "https://app.mora-marketer.com/boards/c3e9b1f4-7a2d-4f6c-8e05-9b1a2d3c4e57",
  "planned_for": "{{input.planned_for}}",
  "edit_url": "https://app.mora-marketer.com/?editPost={{input.post_id}}",
  "where": "On the board \"Holiday gift box\", in its Posts block. On the calendar on its new day, marked as a draft.",
  "approval_cleared": false
}
