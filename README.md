# tharangarathnayaka.info

Personal website and blog, built with [Hugo](https://gohugo.io/) and the
[PaperMod](https://github.com/adityatelange/hugo-PaperMod) theme.

## Run locally

```bash
git submodule update --init
hugo server
```

## Write a post

Add a Markdown file to `content/blog/` with a `title`, `date` and `description`.

## Add photos to the album

Put JPEG files in `content/hobbies/photos/`, named like `12-red-sunset.jpg`.
This repository is public, so remove location data from photos first.

Pushing to `main` publishes the site through GitHub Actions.
