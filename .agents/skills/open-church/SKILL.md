---
name: open-church
description: Turn the sample church site into the owner's own church site. Fits the name, logo, colors, copy, service times, pastor, contact details, tab titles and share image to the church, connects database and storage, copies the sermons, bulletins, news, albums, service times and church details into them, prepares the admin and switches the site to live data. Use when the user sends the setup message with their church details, asks to fit the site to their church, connect a database or storage ("DB 연동해줘"), edit the site in the admin, receive newcomer or prayer requests, or asks why the admin does not open or a request was not received.
---

# Open the church site

The tables, migrations and admin already exist; only the database and storage are
not connected. What visitors see now is a sample from `src/lib/sample-church`, and
newcomer and prayer forms stay in their own browser. This skill makes that sample the owner's
site, then moves it into the database so the owner edits it in the admin.

Run it from start to finish.

- The setup message with details filled in, or "우리 교회에 맞게 바꿔 줘": fit the site first
  (steps 1 to 3), then connect.
- "DB 연동해줘" or "스토리지 연동해줘" alone: start at step 4 with the sample as it is.
  Copying needs both resources, so say in one sentence that you will connect both.

## Check what is already done

Run only the missing steps. Never print environment values.

| Step | Done when |
| --- | --- |
| Database, storage | `list_cloud_resources` shows both `ready`, and `.env` has `DATABASE_URL` and `COMWIT_STORAGE_PUBLIC_BASE_URL` |
| Tables and sample | `pnpm seed:church` succeeds and reports 0 new items (safe to rerun) |
| Admin account | The owner can sign in |
| Live | `list_envs` has `NEXT_PUBLIC_SITE_MODE` and the last deployment is newer |

## Steps

1. **Check what was given.** Read the message, any attached files and
   `src/lib/sample-church/items.ts`. Note what is filled in, what is blank and what
   still says 한빛언덕교회 or a placeholder. If the site is already live, change it in the admin
   instead of the sample files and skip to what is missing.
2. **Ask for the blanks once.** One message with everything you still need: the blank
   lines, the pastor's greeting, office hours, registration number, who a first-time
   visitor meets and where to enter, the children's and youth groups, recent sermons and news, a logo and photos if
   they have any, and the admin email and password (step 9). Do not ask again for what was
   given. If the owner says to decide or leaves something open, keep the sample there and
   list it at the end. Keep working on what is already known.
3. **Fit the site to the church.** Change every place in the table below, then open
   the home, `/welcome`, `/worship`, `/sermons`, `/bulletins`, `/news`,
   `/next-generation`, `/gallery` and `/location` at 1440px and 390px.
   `grep -rn "한빛언덕교회" src public docs/brand` must find nothing.
4. **Say what will happen.** A database and a public file storage will be created, the
   site copied in, and switched to the real one at the end. The setup message or a request
   to connect is the approval for the remaining steps, migration included: go on without
   asking again. When you are the one suggesting it, wait for a yes.
5. **Connect.** Call `setup_database`, then `setup_storage` with `"public": true`, and run
   every returned `nextSteps`. Keep the existing schema, `src/server/db/index.ts`,
   `src/server/storage/index.ts` and `src/lib/image.ts`; do not install a generic
   scaffold over them.
6. **Create the tables.** Summarize `migrations/`, then run `pnpm drizzle-kit migrate`.
   If the database already holds other tables, stop and ask.
7. **Copy the site.** Run `pnpm seed:church`. It uploads the files and registers the
   sermons, bulletins, news, albums and the church details.
   It takes a few minutes and never overwrites what the owner edited.
8. **Settings.** Put these in the local `.env` and in `upsert_envs`:
   `NEXT_PUBLIC_SITE_MODE=live`, a long random `ADMIN_AUTH_SECRET` if missing, and
   `APP_URL` (the deployed address in `upsert_envs`, `http://localhost:<PORT>` in `.env`).
   Put `SITE_URL` (the deployed address) in `upsert_envs` only. Set the admin path with
   `pnpm admin:path` and register `NEXT_PUBLIC_ADMIN_BASE_PATH` too. Keep an existing
   secret, since changing it signs everyone out.
9. **Admin account.** The owner chooses the email and password. Put them in `.env` as
   `ADMIN_INITIAL_EMAIL` and `ADMIN_INITIAL_PASSWORD`, run `pnpm admin:create`, which
   removes both lines on success. Never invent or show them.
   See `src/services/admin/.ai.md`.
10. **Check, then publish.** Locally compare the home, a sermon, the bulletin page and the admin sermon list
   with what you checked in step 3 (or the sample). Send one newcomer form, find it
   in 관리자 → 새가족·기도, then delete it. Run `pnpm run validate` and `pnpm test`, commit, push,
   publish and open the live site.

## What to change for the business

Use only what the owner gave. Never invent a denomination, history, member numbers, sermons a
real pastor did not preach or an account number; leave out what is unknown and list it at the end.

| What | Where |
| --- | --- |
| Name | `NAME` in `src/lib/sample-church/items.ts`. Header, footer, account holder and bulletin file names follow it. |
| First-screen title and photo, pastor, service times, order of worship, live channel, first visit, groups, directions, offering account, contact | `church` in the same file. `days` uses 0 for Sunday, `time` is 24-hour. |
| Tab title and search description | `src/lib/seo/site-config.ts` (also the app name), `description` in the pages under `src/app/(app)` |
| Sermons, bulletins, news, albums | `sermons`, `bulletins`, `news` and `albums` in `items.ts`, newest first. Replace the samples; do not mix them with real ones. When the church sends none yet, keep one of each as a placeholder and tell the owner to replace it in the admin before sharing the address. |
| Sample bulletin files | `public/church/bulletin-*`. They carry the sample name inside the picture and PDF: replace them with the church's bulletin. |
| Map | `public/church/map.webp` is a drawing of an invented place. Replace it, or set `mapUrl`. |
| Consent text and how long requests are kept | `src/services/app/page/register/index.tsx` and `src/services/app/page/prayer/index.tsx` |
| Colors | The `:root` block under "교회 테마" in `src/app/globals.css`, the background in `src/app/manifest.ts`. Keep text contrast at 4.5:1 or more and body text at 18px. |
| Heading font | The `@fontsource` package imported in `src/app/globals.css`, and `--display-font` |
| Photos | `public/church/`, each with a small copy named `-s`. Use the church's photos. Without photos, keep the sample ones that still fit, but not the pastor's portrait: an AI-made face must not stand for a real pastor. Give the owner the list of what to replace. |
| Mark beside the name | `src/lib/components/brand-mark.tsx` |
| Favicon, app icon | `pnpm brand:icons <square picture>` |
| Share image | Edit `docs/brand/og.html`, open it at 1200×630 and save the screenshot as `public/og.png` |

## If something fails

| Problem | Do |
| --- | --- |
| `seed:church` stops | Check that both resources are `ready` and the migration ran, then run it again. It continues where it stopped and skips uploaded files. |
| Photos point to an old storage | Remove `.agents/state/seed-files.json` and run it again before anything is registered. |
| "교회 정보가 아직 없어요" after switching | Step 7 did not finish. Take `NEXT_PUBLIC_SITE_MODE` out, publish, finish step 7, then switch again. |
| Something did not change on a rerun | Intended: items the owner edited or deleted and saved church details are never overwritten. Edit them in the admin. |
| Admin sign-in fails only on the live site | `APP_URL` must be the exact address the owner opens. |

## Tell the user

- What still uses the sample: photos, texts and details the owner did not give.
- The live site looks like the one just checked. Give the full admin address and say where things are: 설교 for
  YouTube links, 주보 for the PDF, 소식, 사진첩, 교회 정보 for service times and every guide
  text, 새가족·기도 for what visitors sent.
- Sermons, bulletins, news, people and photos that are still samples are made up, and the
  photos are AI-made. Replace or delete them, and the offering account, before telling members the address.
- Newcomer and prayer requests reveal religion, which is sensitive personal data. Only
  admins see them. They are not deleted automatically: the consent text promises one year,
  so the owner deletes old ones with 완전히 지우기.

## Do not

- Do not switch to live before step 7 succeeds.
- Do not edit `src/lib/sample-church` to change a live site. Use the admin.
- Do not delete `src/lib/sample-church` or `public/church`: stories and tests use them.
- Do not add an embed of another church's video, a real denomination logo, or long Bible
  passages. Write only the book, chapter and verse.
