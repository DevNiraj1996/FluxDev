import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Theme } from '../entities';

@Injectable()
export class ThemeRepository extends Repository<Theme> {
  constructor(private readonly dataSource: DataSource) {
    super(Theme, dataSource.createEntityManager());
  }

  async findById(id: string): Promise<Theme | null> {
    return this.findOne({ where: { id } });
  }

  async findByKey(key: string): Promise<Theme | null> {
    return this.findOne({ where: { key } });
  }

  async listActive() {
    const items = await this.find({
      where: { isActive: true },
      order: { name: 'ASC' },
    });

    return {
      items,
      total: items.length,
    } as const;
  }

  async listAll() {
    const items = await this.find({ order: { name: 'ASC' } });

    return {
      items,
      total: items.length,
    } as const;
  }

  async upsertTheme(data: {
    key: string;
    name: string;
    primaryColor: string;
    accentColor: string;
    backgroundColor: string;
  }) {
    const existing = await this.findByKey(data.key);

    if (existing) {
      await this.update(existing.id, data);
      const updated = await this.findById(existing.id);
      return updated!;
    }

    const theme = this.create({
      ...data,
      isActive: true,
    });

    return this.save(theme);
  }
}
