import { Injectable, NotFoundException } from "@nestjs/common";
import {
  DeveloperProfileRepository,
  ProjectRepository,
  ResumeRepository,
  UserRepository,
} from "../database/repositories";
import { UserRole } from "../database/entities";
import { SearchDevelopersDto } from "./dto/search-developers.dto";
import { GetDeveloperProfileDto } from "./dto/get-developer-profile.dto";
import { UpdateRecruiterProfileDto } from "./dto/update-recruiter-profile.dto";
import { UsersService } from "../users/users.service";

@Injectable()
export class RecruiterService {
  constructor(
    private readonly usersService: UsersService,
    private readonly userRepository: UserRepository,
    private readonly developerProfileRepository: DeveloperProfileRepository,
    private readonly projectRepository: ProjectRepository,
    private readonly resumeRepository: ResumeRepository,
  ) {}

  async getRecruiterOverview(userId: string) {
    const [recruiter, roleCounts] = await Promise.all([
      this.usersService.findById(userId),
      this.usersService.getRoleCounts(),
    ]);

    return {
      recruiter: recruiter
        ? {
            id: recruiter.id,
            name: recruiter.name,
            email: recruiter.email,
            role: recruiter.role,
          }
        : null,
      totals: {
        developers: roleCounts.developer,
        recruiters: roleCounts.recruiter,
        admins: roleCounts.admin,
        users: roleCounts.total,
      },
      generatedAt: new Date().toISOString(),
    };
  }

  async getRecruiterProfile(userId: string) {
    return this.usersService.findById(userId);
  }

  async updateRecruiterProfile(userId: string, payload: UpdateRecruiterProfileDto) {
    return this.usersService.updateBasicProfile(userId, {
      name: payload.name,
    });
  }

  async searchDevelopers(query: SearchDevelopersDto) {
    return this.usersService.searchDevelopers({
      q: query.q,
      name: query.name,
      email: query.email,
      limit: query.limit,
      offset: query.offset,
      sortBy: query.sortBy,
      sortOrder: query.sortOrder,
    });
  }

  async getDeveloperProfile(
    developerId: string,
    query: GetDeveloperProfileDto,
  ) {
    const limit = query.limit ?? 12;
    const offset = query.offset ?? 0;

    const user = await this.userRepository.findById(developerId);

    if (!user || user.role !== UserRole.DEVELOPER) {
      throw new NotFoundException("Developer not found.");
    }

    const [developerProfile, pagedProjects, publishedProjects, resume, totalProjects] =
      await Promise.all([
        this.developerProfileRepository.findByUserId(developerId),
        this.projectRepository.findByOwnerId(developerId, offset, limit),
        this.projectRepository.findPublishedByOwnerId(developerId),
        this.resumeRepository.findByOwnerId(developerId),
        this.projectRepository.countByOwnerId(developerId),
      ]);

    return {
      developer: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        publicSlug: user.publicSlug,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
      developerProfile: developerProfile
        ? {
            id: developerProfile.id,
            bio: developerProfile.bio ?? null,
            skills: developerProfile.skills ?? [],
            portfolio: developerProfile.portfolio ?? null,
            linkedIn: developerProfile.linkedIn ?? null,
            github: developerProfile.github ?? null,
            createdAt: developerProfile.createdAt,
            updatedAt: developerProfile.updatedAt,
          }
        : null,
      resume: resume
        ? {
            id: resume.id,
            ownerId: resume.ownerId,
            selectedThemeId: resume.selectedThemeId,
            personalInfo: resume.personalInfo,
            educationEntries: resume.educationEntries,
            experienceEntries: resume.experienceEntries,
            isPublished: resume.isPublished,
            completedStep: resume.completedStep,
            createdAt: resume.createdAt,
            updatedAt: resume.updatedAt,
          }
        : null,
      projects: {
        items: pagedProjects.items.map((project) => ({
          id: project.id,
          ownerId: project.ownerId,
          title: project.title,
          description: project.description,
          githubUrl: project.githubUrl,
          liveUrl: project.liveUrl,
          status: project.status,
          createdAt: project.createdAt,
          updatedAt: project.updatedAt,
        })),
        total: totalProjects,
        limit,
        offset,
        publishedTotal: publishedProjects.length,
      },
    };
  }
}