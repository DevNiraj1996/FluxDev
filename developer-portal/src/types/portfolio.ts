export type PortfolioProject = {
  id: string;
  ownerId: string;
  title: string;
  description: string;
  githubUrl: string;
  liveUrl: string;
  status: "published" | "draft";
  createdAt: string;
  updatedAt: string;
};

export type PortfolioProjectInput = {
  title: string;
  description: string;
  githubUrl: string;
  liveUrl: string;
};
