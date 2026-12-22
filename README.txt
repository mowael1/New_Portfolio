MOHAMED WAEL — FINAL PORTFOLIO REFINEMENT

DESIGN
- Preserves the original homepage identity: near-black background, mint accents, hero layout, particle animation and minimalist navigation.
- Reduces headline and body type sizes across the homepage.
- Project detail pages are redesigned to match the homepage, not copied from the previous standalone theme.
- Project detail pages retain the useful information structure: project overview, architecture/workflow, engineering decisions or validation results, project snapshot and next-project navigation.
- Responsive layouts and mobile navigation are included.

CV DOWNLOAD
- All Download CV links point directly to assets/Mohamed_Wael_CV.pdf.
- The links use the HTML download attribute and save as Mohamed_Wael_CV.pdf (application/pdf).
- The included file is a valid two-page PDF CV.

PROJECT LINKS
Edit assets/project-links.js and add the actual URLs for github, linkedin and live for each project. A button stays hidden until its corresponding URL is supplied.

OPEN
Extract this ZIP and open index.html. Keep assets/ and projects/ beside index.html.

DEPLOYMENT AND UPDATES
Publish index.html, assets/ and projects/ together. Keep the PDF on the same
origin and serve it as application/pdf. The production links use the PDF directly.
For file:// previews, browsers may open the PDF viewer. The offline helper loads
an exact copy of the PDF as a Blob to support downloading from a local folder.
Whenever you replace assets/Mohamed_Wael_CV.pdf, run .\refresh-offline-cv.ps1
from PowerShell to update assets/cv-offline.js before sharing an offline copy.
The project links file accepts full URLs. Empty values hide individual links.
Keep screenshots, backups and test files out of the public site.

PORTFOLIO FOCUS
The main audience is a hiring team considering Mohamed for his first Junior AI
Engineer position. Keep the introduction clear for nontechnical recruiters.
Give each project card a data-category attribute in index.html. The filters
are generated from the categories of the cards currently on the page.

MINI-RAG FOLLOW-UP
When ready, add a real bilingual question and answer, a Swagger UI screenshot,
an example API response, a technical challenge and how it was solved, a public
repository URL and a short demo video. Leave unavailable links empty.
