# Build an email signup landing page with Codex

Use this starter to build a custom page that gives your audience one clear reason to join your email list. You'll make a private copy on GitHub, turn rough ideas into a build plan with Codex, and review the page on desktop and mobile. The recommended launch setup uses **Kit** for subscribers and **Cloudflare Pages** for hosting.

## Before you start

- **ChatGPT Pro with access to Codex.** This guide assumes you're using the Codex CLI and signing in with the ChatGPT account that has your subscription. [Install and sign in to the Codex CLI](https://learn.chatgpt.com/docs/codex/cli).
- **A GitHub account you control.** Install Git and the GitHub CLI (`gh`) so Codex can make and push your private copy. [Install Git](https://git-scm.com/install/) · [Install the GitHub CLI](https://cli.github.com/).
- **A terminal and a little practice.** You should be comfortable opening a terminal, changing folders with `cd`, and running a command. Codex can explain the Git steps as you go.
- **Kit and Cloudflare accounts when you're ready to launch.** You can design and test a local preview before connecting either service.

## 1. Ask Codex to set up your own GitHub repo

Open a terminal in the folder where you keep projects. Run `codex` and sign in if prompted. Paste the block below into the **Codex conversation inside your terminal**. Use its regular coding mode for setup so it can run commands.

```text
Set up my own copy of https://github.com/elmercodes/EmailList so I can build an email
signup landing page with Codex.

1. Check that Git and the GitHub CLI are installed and tell me which GitHub username is
   active. Ask me to confirm the account and choose a repo name, such as
   email-signup-page. If I need to sign in, walk me through the GitHub CLI browser login
   in a separate terminal. Use the browser sign-in flow and keep credentials out of this
   chat.
2. Use a regular Git clone of elmercodes/EmailList in a new local folder and check
   out main. If the folder or destination repo already exists, ask me which name to
   use. Create a new, standalone private repo under my confirmed GitHub account. Use
   the public starter as the source only. Point origin at my new repo and push main
   there.
3. Create and push a branch named landing-page in my new repo. Leave the local copy on
   that branch with its tracking branch set to origin/landing-page.
4. Verify on GitHub that the repo belongs to me, is private, and has both main and
   landing-page. Give me the GitHub URL, the local folder path, and the exact command to
   reopen Codex in that folder. Finish the GitHub setup before starting any page work.
```

If Codex asks you to sign in to GitHub, run `gh auth login` in a separate terminal, complete the browser flow, and then tell Codex to continue. [GitHub CLI login instructions](https://cli.github.com/manual/gh_auth_login).

## 2. Verify that your copy is private

Open the GitHub URL Codex gives you. Check that the owner is **your GitHub username** and that the repository has a **Private** badge. Use the branch dropdown to confirm that `main` and `landing-page` are both there. Privacy applies to the whole repo. Cloudflare Pages supports private GitHub repos when you give its GitHub app access to your copy. [Cloudflare Pages Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/).

If your new repo still shows **Public**, paste this into Codex before adding your artwork or project details.

```text
Verify the GitHub owner and visibility of the repository my local origin points to. If
it is the standalone copy under my GitHub account and is public, make it private and
verify the change on GitHub. If I made a public fork by mistake, help me move my work to
a new standalone private copy and point origin to it. Leave the original
elmercodes/EmailList repo alone. Give me the verified private repo URL and confirm the
landing-page branch is available there.
```

Once the private repo is verified, open Codex in the local project folder from Step 1.

## 3. Sketch the page, then let Codex interview you

Write a few rough notes about **who should sign up**, **what they get**, and **what the page should feel like**. Sketch what visitors see from the headline to the signup button and what happens after they click it. A screenshot, a hand-drawn sketch, or a mockup made with Gemini, ChatGPT, or another image generator is enough. Include colors, headlines, button text, logos, or artwork if you have them. Save the references locally and give Codex their file paths or attach them to the conversation.

My starting point for the interview is **GPT-6.2 Sol with High reasoning in Plan mode**. In Codex, use `/model` to pick the model and reasoning effort, then enter `/plan`. If Sol is missing, use the default coding model and select High if available. Astra is an option for more complex work. [Codex commands](https://learn.chatgpt.com/docs/developer-commands?surface=cli) · [Codex model guide](https://learn.chatgpt.com/docs/models).

Paste the prompt below with your notes and reference files.

```text
Interview me, the owner, and turn my answers into a plan for a custom landing page with
one goal: get the right people to join my email list. Use the notes and visual
references I give you. Ask a few focused questions at a time and follow up on missing
details that would change the result.

Find out who the ideal subscriber is, why they would sign up, what I can promise them,
what they receive, and how and when they receive it. Help me define the headline, button
text, order of sections, and what visitors see after submitting. Use claims I can
support.

Ask what I want to borrow from the references and what should be different. Ask for
colors (including hex codes if I have them), fonts, logos, artwork, and the look on
phones. If I only have a rough idea or something is missing, suggest concrete options or
ask whether to use an editable placeholder.

Ask about the signup form, consent or privacy link, Kit form or list setup, confirmation
email, and any download or welcome email. Ask whether I have a domain and want to host
on Cloudflare Pages. Use a mock signup for local previews when the live integration is
pending. Ask for configuration names or public form details. Keep secret values out of
the conversation and source code.

Read AGENTS.md and the project docs. The starter uses King of Weebs as an example. Use
my answers to adapt that guidance to my project, including the signup offer, visual
direction, and browser checks. Keep one primary signup action, editable copy and art,
and accessible form feedback.

Recommend a Codex model, reasoning effort, and mode for this job. When you have enough
to build, show me the agreed brief and plan. Include desktop and mobile layouts, signup
behavior, test steps, and a Kit and Cloudflare handoff if applicable. Explain what I can
review locally and which decisions are still open.
```

When the plan matches what you want, choose Codex's **Implement** option. If your client doesn't offer it, switch out of Plan mode and ask Codex to build the agreed plan on `landing-page`, start the local preview, and give you the browser URL.

## 4. Review the page and give screenshot feedback

Open the local preview on desktop and at a phone width. Try the signup form with a test address. Take a screenshot of anything you want changed, including the whole section so Codex can see the surrounding layout. Give it the screenshot path, the screen size, what you see, and what you want instead.

```text
Update the landing page on my landing-page branch. The screenshot is [file path]. I took
it at [screen size or device] and the issue is in [section or element].

What I see now: [describe the issue]
What I want: [give the exact wording or describe the change]
Where it should apply: [mobile, desktop, or both]

Make the change, verify it in the browser at that size, check the other layout for side
effects, and show me a fresh screenshot or preview.
```

For example, “On a 390 px phone, the first signup button sits below a tall hero image. Crop the image so the headline, offer, and signup button fit on the first screen. Keep the current desktop crop.”

### Save your progress like you would before a boss fight

A **commit** is a save point. A **branch** lets you try changes without touching the version you plan to publish. **Push** sends your commits to GitHub so you have a copy outside your computer. **Merge** brings the changes you reviewed into `main`, the branch you'll use for the live site.

When a version looks good, ask Codex to **review the changes, commit them on `landing-page` with a clear message, and push the branch to your private repo**. Do this before a big redesign or signup change. If the next round goes sideways, Codex can compare it with the last working commit or restore the files you choose. Without a recent commit, you may have to piece together what used to work.

## Launch with Kit and Cloudflare Pages

1. **Set up a Kit form.** Create the form, configure the thank-you or confirmation message, and set up delivery for any promised download. Give Codex the public embed code if you're using a Kit embed. For a custom form that uses a Kit API key, ask Codex to use server-side code such as a Pages Function and tell you the exact secret name to set. [Kit form embeds](https://help.kit.com/en/articles/4009572-form-embedding-basics) · [Kit confirmation emails](https://help.kit.com/en/articles/2502655-the-confirmation-email).
2. **Deploy the reviewed page.** When you're ready to go live, merge `landing-page` into `main`. In Cloudflare **Workers & Pages**, create a Pages project from an existing Git repository and grant the Cloudflare app access to your private copy. Select `main` as the production branch. Use the build command and output folder Codex verified for your project. [Connect GitHub to Pages](https://developers.cloudflare.com/pages/get-started/git-integration/).
3. **Configure secrets and test the live form.** If you're using an API key, enter it in the Pages project's **Variables and Secrets** settings and redeploy. Open the live URL and submit a new test address you control. Verify that the address appears in the intended Kit form and that confirmation and delivery work if configured. If you connect a custom domain, repeat the test there before sharing the link. [Configure Pages secrets](https://developers.cloudflare.com/pages/functions/bindings/#secrets) · [Cloudflare Pages custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/).

The starter includes [project instructions](AGENTS.md), a [design workflow](docs/DESIGN-WORKFLOW.md), and a [browser testing strategy](docs/TESTING-STRATEGY.md).
