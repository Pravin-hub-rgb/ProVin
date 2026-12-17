-- Offset pagination: simple, but slow for deep pages and unstable
SELECT * FROM posts ORDER BY id DESC LIMIT 20 OFFSET 100000;

-- Cursor (keyset) pagination: fast and stable
-- First page
SELECT * FROM posts ORDER BY id DESC LIMIT 20;
-- Next page: use the last id from the previous page (say, 98765) as the cursor
SELECT * FROM posts WHERE id < 98765 ORDER BY id DESC LIMIT 20;
