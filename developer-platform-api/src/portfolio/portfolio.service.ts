import {
  ForbiddenException,
  Injectable,
  NotFoundException,
  BadRequestException,
} from "@nestjs/common";
import {
  ProjectRepository,
  ResumeRepository,
  ThemeRepository,
  UserRepository,
} from "../database/repositories";
import { CreatePortfolioProjectDto } from "./dto/create-portfolio-project.dto";
import { UpdatePortfolioProjectDto } from "./dto/update-portfolio-project.dto";
import { ProjectStatus } from "../database/entities";
import { SavePersonalStepDto } from "./dto/save-personal-step.dto";
import { SaveEducationStepDto } from "./dto/save-education-step.dto";
import { SaveExperienceStepDto } from "./dto/save-experience-step.dto";

type RequestUser = {
  id: string;
  role: "developer" | "recruiter" | "admin";
};

@Injectable()
export class PortfolioService {
  constructor(
    private readonly projectRepository: ProjectRepository,
    private readonly resumeRepository: ResumeRepository,
    private readonly themeRepository: ThemeRepository,
    private readonly userRepository: UserRepository,
  ) {}

  async createProject(requestUser: RequestUser, dto: CreatePortfolioProjectDto) {
    return this.projectRepository.createProject({
      ownerId: requestUser.id,
      title: dto.title.trim(),
      description: dto.description.trim(),
      githubUrl: dto.githubUrl.trim(),
      liveUrl: dto.liveUrl.trim(),
      status: (dto.status as ProjectStatus) || ProjectStatus.DRAFT,
    });
  }

  async listProjects(requestUser: RequestUser) {
    let items: any[] = [];

    if (requestUser.role === "admin") {
      // Admin sees all projects
      const [published] = await this.projectRepository.findByStatus(ProjectStatus.PUBLISHED, 0, 1000);
      const [drafts] = await this.projectRepository.findByStatus(ProjectStatus.DRAFT, 0, 1000);
      items = [...published, ...drafts];
    } else {
      // Users see only their own projects
      const result = await this.projectRepository.findByOwnerId(requestUser.id, 0, 1000);
      items = result.items;
    }

    // Sort by updatedAt descending
    items.sort((a: any, b: any) =>
      new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );

    return {
      items,
      total: items.length,
    };
  }

  async getProject(requestUser: RequestUser, projectId: string) {
    const project = await this.projectRepository.findById(projectId);
    this.validateProjectAccess(requestUser, project);
    return project;
  }

  async updateProject(
    requestUser: RequestUser,
    projectId: string,
    dto: UpdatePortfolioProjectDto,
  ) {
    const current = await this.projectRepository.findById(projectId);
    this.validateProjectAccess(requestUser, current);

    if (!current) {
      throw new NotFoundException("Portfolio project not found.");
    }

    return this.projectRepository.updateProject(projectId, {
      title: dto.title?.trim() ?? current.title,
      description: dto.description?.trim() ?? current.description,
      githubUrl: dto.githubUrl?.trim() ?? current.githubUrl,
      liveUrl: dto.liveUrl?.trim() ?? current.liveUrl,
      status: (dto.status as ProjectStatus) ?? current.status,
    });
  }

  async removeProject(requestUser: RequestUser, projectId: string) {
    const project = await this.projectRepository.findById(projectId);
    this.validateProjectAccess(requestUser, project);

    await this.projectRepository.deleteProject(projectId);
    return {
      success: true,
      id: projectId,
    };
  }

  async savePersonalStep(requestUser: RequestUser, dto: SavePersonalStepDto) {
    this.ensureDeveloperOrAdmin(requestUser);

    return this.resumeRepository.upsertByOwnerId(requestUser.id, {
      personalInfo: {
        fullName: dto.personalInfo.fullName.trim(),
        contactNumber: dto.personalInfo.contactNumber.trim(),
        emailAddress: dto.personalInfo.emailAddress.trim().toLowerCase(),
        location: dto.personalInfo.location.trim(),
      },
      completedStep: 1,
      isPublished: false,
    });
  }

  async saveEducationStep(requestUser: RequestUser, dto: SaveEducationStepDto) {
    this.ensureDeveloperOrAdmin(requestUser);

    const entries = dto.educationEntries.map((entry) => ({
      degree: entry.degree.trim(),
      institution: entry.institution.trim(),
      startDate: entry.startDate,
      endDate: entry.endDate,
      gradeOrPercentage: entry.gradeOrPercentage.trim(),
    }));

    return this.resumeRepository.upsertByOwnerId(requestUser.id, {
      educationEntries: entries,
      completedStep: 2,
      isPublished: false,
    });
  }

  async saveExperienceStep(requestUser: RequestUser, dto: SaveExperienceStepDto) {
    this.ensureDeveloperOrAdmin(requestUser);

    const entries = dto.experienceEntries.map((entry) => ({
      companyName: entry.companyName.trim(),
      jobTitle: entry.jobTitle.trim(),
      joiningDate: entry.joiningDate,
      endDate: entry.endDate,
      description: entry.description.trim(),
      techStack: entry.techStack.map((item) => item.trim()).filter(Boolean),
    }));

    return this.resumeRepository.upsertByOwnerId(requestUser.id, {
      experienceEntries: entries,
      completedStep: 3,
      isPublished: false,
    });
  }

  async getMyResume(requestUser: RequestUser) {
    this.ensureDeveloperOrAdmin(requestUser);

    const resume = await this.resumeRepository.findByOwnerId(requestUser.id);
    if (!resume) {
      return this.resumeRepository.upsertByOwnerId(requestUser.id, {});
    }

    return resume;
  }

  async publishResume(requestUser: RequestUser) {
    this.ensureDeveloperOrAdmin(requestUser);

    const resume = await this.resumeRepository.findByOwnerId(requestUser.id);
    if (!resume) {
      throw new BadRequestException("Resume not found. Save details before publishing.");
    }

    const hasPersonal = Boolean(resume.personalInfo);
    const hasEducation = (resume.educationEntries || []).length > 0;
    const hasExperience = (resume.experienceEntries || []).length > 0;

    if (!hasPersonal || !hasEducation || !hasExperience) {
      throw new BadRequestException(
        "All resume steps must be completed before publishing.",
      );
    }

    const user = await this.userRepository.findById(requestUser.id);
    if (!user) {
      throw new NotFoundException("User not found.");
    }

    if (!user.publicSlug) {
      const slug = await this.generateUniquePublicSlug(user.name);
      await this.userRepository.updateUser(user.id, { publicSlug: slug });
    }

    return this.resumeRepository.upsertByOwnerId(requestUser.id, {
      isPublished: true,
      completedStep: Math.max(3, resume.completedStep || 0),
    });
  }

  async saveSelectedTheme(requestUser: RequestUser, themeId: string) {
    this.ensureDeveloperOrAdmin(requestUser);

    const theme = await this.themeRepository.findById(themeId);
    if (!theme || !theme.isActive) {
      throw new NotFoundException("Theme not found.");
    }

    return this.resumeRepository.upsertByOwnerId(requestUser.id, {
      selectedThemeId: theme.id,
    });
  }

  async listThemes() {
    return this.themeRepository.listActive();
  }

  async getPublicResumeBySlug(slug: string) {
    const resume = await this.resumeRepository.findPublishedBySlug(slug);

    if (!resume) {
      throw new NotFoundException("Public resume not found.");
    }

    return resume;
  }

  private ensureDeveloperOrAdmin(requestUser: RequestUser) {
    if (requestUser.role !== "developer" && requestUser.role !== "admin") {
      throw new ForbiddenException("Only developers can manage resumes.");
    }
  }

  private async generateUniquePublicSlug(name: string): Promise<string> {
    const base = name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .slice(0, 48) || "developer";

    let candidate = base;
    let suffix = 1;

    while (await this.userRepository.findByPublicSlug(candidate)) {
      candidate = `${base}-${suffix}`;
      suffix += 1;
    }

    return candidate;
  }

  private validateProjectAccess(requestUser: RequestUser, project: any) {
    if (!project) {
      throw new NotFoundException("Portfolio project not found.");
    }

    if (requestUser.role !== "admin" && project.ownerId !== requestUser.id) {
      throw new ForbiddenException("You do not have access to this project.");
    }
  }
}
