/* ==========================================================================
   PROJECT REGISTRY
   --------------------------------------------------------------------------
   Single source of truth for every project on the site.
   - The home page builds its project grid from this list.
   - Each project page pulls its header (title, status, stack, links)
     and the prev/next navigation from here, using <body data-project="id">.

   To add a project:
     1. Copy projects/_template.html  ->  projects/<id>.html
     2. Set <body data-project="<id>"> in the new file
     3. Add an entry below (order here = order on the home page)
     4. Put images in images/<id>/

   status: "online"  -> finished / shipped
           "dev"     -> in development
           "planned" -> future project (card shown, page optional)
   ========================================================================== */

window.PROJECTS = [
  {
    id: "bme",
    title: "Hodgkin-Huxley Simulator on CUDA",
    codename: "NEURON//GPU",
    summary:
      "MATLAB simulation of the Hodgkin-Huxley neuron model, accelerated with a custom CUDA kernel exposed to MATLAB as a MEX function.",
    status: "online",
    year: "2025",
    tags: ["CUDA", "MATLAB", "MEX", "HPC"],
    cover: "images/BME/BME-design.png",
    page: "projects/bme.html",
    repo: "https://github.com/verethragna111/BME-Educational-Software",
  },

  // Example of a future project — uncomment and edit when ready:
  // {
  //   id: "my-next-project",
  //   title: "My Next Project",
  //   codename: "PROJECT//NAME",
  //   summary: "One or two lines describing it.",
  //   status: "planned",
  //   year: "2026",
  //   tags: ["LLM", "Python"],
  //   cover: "",                      // optional
  //   page: "projects/my-next-project.html", // optional for planned projects
  //   repo: "",                       // optional
  // },
];
