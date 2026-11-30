# funground-count

One cookie-free count of how often each learning path page is opened.

## What is counted

When someone opens one of the five path pages (`learn`, `learn/code`, `learn/creative`, `learn/ml`, `learn/make`), the page sends the path's name. The Worker keeps three things: the day (UTC), the path's name and a number. That is all.

## What is never read

The visitor's address, where Cloudflare thinks they are, their browser's name, cookies, and every header except `Origin`. Nothing is logged. The page does not send the count when the browser asks not to be tracked (Global Privacy Control or Do Not Track).

Anyone can add to a count by sending the same request. The numbers are a rough guide, not proof.

## Deploy (the maintainer, once)

Use funground's own Wrangler, never another login. In a Windows command prompt:

```
set XDG_CONFIG_HOME=%APPDATA%\funground\wrangler-home
set WR=%APPDATA%\funground\wrangler-cli\node_modules\.bin\wrangler.cmd
cd workers\count
%WR% d1 create funground-count
```

Put the `database_id` it prints in `wrangler.jsonc`, in place of `SET-AT-DEPLOY`. Then:

```
%WR% d1 execute funground-count --remote --file schema.sql
%WR% deploy
```

The address is `https://funground-count.samir-01a.workers.dev/open`. The page script `site_src/javascripts/count.js` has the same address.

## Read the counts

```
%WR% d1 execute funground-count --remote --command "SELECT day, path, n FROM opens ORDER BY day DESC, path"
```

## Test

```
node --test workers/count/test.mjs
node tools/test_count.mjs
```
