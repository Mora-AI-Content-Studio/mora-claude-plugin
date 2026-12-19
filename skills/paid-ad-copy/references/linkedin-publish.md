# Publish one LinkedIn text post now

Use this only when the author asks to publish an existing LinkedIn text draft immediately, to their personal profile. It needs the `mora.publish.linkedin` approval for the workspace.

1. The draft must already exist. If it doesn't, save the exact words with `prepare_linkedin_post` first.
2. Call `prepare_linkedin_publication` with the workspace and `post_id`, without `connection_id`. It lists the personal profiles the author can post to. Ask which one.
3. Call it again with the chosen `connection_id`. It returns an approval link that expires. Give the author the link and say what they will check there: the exact words, the profile, public visibility, and that it posts now.
4. Wait until the author says they approved it. Then call `submit_approved_linkedin_publication` with only the `approval_id`.
5. Read the result with `get_linkedin_post_receipt`. Say the post is live only when the receipt records delivery.

Never change the words after approval; a changed draft needs a new approval. If a result is unknown, read the receipt instead of submitting again. Scheduling for later, pictures and company pages are done in Mora's own editor.
