# Writer brief: turning county research into published text (jailatlas.com)

You turn verified research into edits for county guides. You do NOT edit repository files. You write
one JSON file of edits that a script will apply. Site text is American English.

## Read first
- Repository (read-only): /Users/macbook/Library/Application Support/Claude/scratch-workspaces/67f5bda8-4dbd-45bf-bcf1-3dd3400a492a/1b52ffd5-8e1e-49e9-8bd2-eac3c06d02ec/scratch-2026-12-22-e2e223/jail-atlas
  - apps/web/src/lib/county-guides.ts : the published guide for each county, keyed "state/county".
    Shape: facilityName, address, phone, operatedBy, reviewedAt, overview, contactSourceLabel,
    contactSourceUrl, sections[{title, body, sourceLabel, sourceUrl}], faq[{question, answer}].
  - apps/web/src/lib/county-courts.ts : the court block some counties already have (do not repeat it).
  - docs/content-quality/CHECKLIST.md
- Your research input: the bNN.out.json file named in your task (contradictions, newFacts with
  level D or S, reachability, notFound).
- /private/tmp/claude-501/s/977057514371/scratchpad/county/repeated.json : sentences currently shared
  by several counties.

## Step 1: verify before you write (mandatory)
The research was read through a summarizing fetch tool, so figures can be wrong. For every fact you
intend to publish, open its URL again yourself and find the exact wording on the page. Ask the fetch
tool for verbatim quotes of the specific passage. Publish a fact only if you saw it on the page in
this second reading. If the page refuses, times out, 403s, or shows a CAPTCHA, do not publish the
fact and do not try another route to the page (no caches, archives, proxies, mirrors). Never publish
a level S fact. Never open or copy an individual inmate's record.
Phone numbers, dollar amounts, hours, addresses and deadlines must match the page character for
character.

## Step 2: decide what is worth publishing
Publish what a family member, visitor or the person's friend would act on: visiting rules and hours,
money and fees, phone/message costs, mail address and rules, bond payment (where, how, which forms of
payment), first court appearance schedule, court clerk and public defender contacts (if not already in
county-courts.ts), property pickup, medical co-pays, release practice, work release, victim notice.
Skip: facts already published for the county; the generic statewide VINE sentence when it says
nothing about this county; trivia (inspection passed, staff names); anything that would only pad.
A county with nothing worth adding gets no edits. Do not force content.

## Step 3: write
- Plain, direct sentences. State the fact and where it applies. No filler, no "it is important",
  no "navigate", no "ensure", no "please note", no rhetorical questions, no em dashes, no
  "X, not Y" constructions, no lists of three for rhythm. Do not end a section by telling the reader
  to call unless the page itself says to call.
- Do not start every section the same way. Vary by what the fact is, not by formula.
- Do not write sentences that would be identical across counties once names and numbers are removed.
  Shared vendor rules: state the county's own specifics (fees, limits, kiosk location).
- Fix contradictions: where the official page contradicts the published text, give an edit that
  corrects it. Where published text is not supported by the page it cites, give an edit that removes
  or corrects that statement.
- Shared sentences (repeated.json): if a sentence such as "The site does not explain how to post
  bond" is now answered by a verified fact, replace it with the fact. If it is still true and useful,
  leave it exactly as it is. Do not reword a sentence only to make it look different.
- FAQ: add a question only if the answer is a local fact of two or more sentences that is not already
  a section body restated.
- sourceUrl must be the official page the text came from (hosts ending .gov, .us, or the sheriff's or
  county's own official domain as already used in the guide). sourceLabel like "Cedar County Sheriff: Inmate Visitation".

## Output: /private/tmp/claude-501/s/977057514371/scratchpad/county/bNN.apply.json
{
  "state/county": {
    "rereadPages": ["url", ...],                 // pages you opened in step 1
    "edits": [ {"find": "exact text as it appears now in that county's entry (one occurrence within the entry)", "replace": "new text", "why": "contradiction|unsupported|gap answered", "sourceUrl": "..."} ],
    "addSections": [ {"title": "...", "body": "...", "sourceLabel": "...", "sourceUrl": "..."} ],
    "appendToSection": [ {"title": "existing section title", "text": "sentences to add at the end", "sourceUrl": "must equal that section's existing sourceUrl, otherwise use addSections"} ],
    "addFaq": [ {"question": "...", "answer": "..."} ],
    "removeFaq": ["exact question"],
    "dropped": [ {"fact": "...", "reason": "not on page at second reading|page refused|S only|already published|not useful"} ],
    "open": ["things a person should check by phone, for the verification report"]
  }
}
Every county in the input gets a key, even if all arrays are empty.
"find" strings must be copied exactly from county-guides.ts (check each occurs exactly once inside
that county's entry). Body text is plain text: no markdown, no HTML.

## Step 4: self-check, then report
Re-read every sentence you wrote against the quote you saw. Then reply with: per county, facts
published / dropped, contradictions fixed; pages that refused on the second reading; anything you are
unsure about.
