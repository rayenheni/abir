-- Add French and English translation columns plus soft-delete tombstone
-- for curated static articles managed via the admin panel.
ALTER TABLE blog_posts ADD COLUMN title_fr TEXT;
ALTER TABLE blog_posts ADD COLUMN excerpt_fr TEXT;
ALTER TABLE blog_posts ADD COLUMN category_fr TEXT;
ALTER TABLE blog_posts ADD COLUMN content_fr TEXT;

ALTER TABLE blog_posts ADD COLUMN title_en TEXT;
ALTER TABLE blog_posts ADD COLUMN excerpt_en TEXT;
ALTER TABLE blog_posts ADD COLUMN category_en TEXT;
ALTER TABLE blog_posts ADD COLUMN content_en TEXT;

ALTER TABLE blog_posts ADD COLUMN deleted INTEGER NOT NULL DEFAULT 0 CHECK (deleted IN (0, 1));
