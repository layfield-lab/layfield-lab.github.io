![Lab website · Layfield Lab at the University of St. Thomas](.github/cover.png)

[Visit the site](https://layfield-lab.github.io/) &nbsp; · &nbsp; [Research](https://layfield-lab.github.io/research.html) &nbsp; · &nbsp; [Publications](https://layfield-lab.github.io/publications.html) &nbsp; · &nbsp; [Join the lab](https://layfield-lab.github.io/join.html) &nbsp; · &nbsp; [Layfield Lab](https://layfield-lab.github.io/)

**Explore undergraduate computational chemistry at the University of St. Thomas.** Read about peptide folding, PFAS adsorption, catalysis and ion transfer. Each project connects a chemical question to the methods our students use to investigate it.

New to the field? Browse the [illustrated glossary](https://layfield-lab.github.io/glossary.html) or try the [lab notebooks](https://github.com/layfield-lab/chem-lab-tutorials). For tools you can use in your own research, visit the [software catalog](https://layfield-lab.github.io/software.html).

## Maintaining the site

Edit glossary entries in [the glossary source](pages/glossary.json). The build generates the glossary page and its hover definitions.

- Edit page content in `pages/*.html` and styles in `assets/site.css`.
- Run `python3 build.py` to regenerate the top-level `*.html` files with the shared header and footer.
- While the `DRAFT` file exists, every page shows a "Draft for review" banner. Delete `DRAFT` and rebuild before publishing.
- Keep internal material off this site: funding, lab log, unpublished numbers, cluster details, and student names or positions without their consent.
