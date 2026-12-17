-- BAD: N+1 (1 query for posts, then 1 query PER post)
SELECT * FROM posts ORDER BY created_at DESC LIMIT 100;
SELECT * FROM users WHERE id = 1;
SELECT * FROM users WHERE id = 2;
-- ...98 more

-- GOOD option 1: one JOIN query
SELECT posts.id, posts.title, users.name AS author_name
FROM posts
JOIN users ON users.id = posts.author_id
ORDER BY posts.created_at DESC
LIMIT 100;

-- GOOD option 2: two queries total
SELECT * FROM posts ORDER BY created_at DESC LIMIT 100;
SELECT * FROM users WHERE id IN (1, 2, 3 /* ...the ids from the first result */);

-- Make filtering and joining fast
CREATE INDEX idx_posts_author_id ON posts (author_id);
CREATE INDEX idx_posts_created_at ON posts (created_at);

-- See how the database will run a query
EXPLAIN SELECT * FROM posts WHERE author_id = 5;
