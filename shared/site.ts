export const siteUrl = "https://fujianmian.com";
export const propEaseCaseStudyPath = "/projects/easeprop";
export const studyHubCaseStudyPath = "/projects/studyhub";
export const quietlyCaseStudyPath = "/projects/quietly";
export const devmatchCaseStudyPath = "/projects/devmatch";

export const navigation = [
  { path: "/", label: "Home" },
  { path: "/projects", label: "Projects" },
  { path: "/resume", label: "Resume" },
  { path: "/timeline", label: "Timeline" },
] as const;

export const publicPagePaths = [
  ...navigation.map(({ path }) => path),
  propEaseCaseStudyPath,
  studyHubCaseStudyPath,
  quietlyCaseStudyPath,
  devmatchCaseStudyPath,
];
