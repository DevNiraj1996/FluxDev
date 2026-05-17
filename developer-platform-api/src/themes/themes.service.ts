import { Injectable } from '@nestjs/common';
import { ThemeRepository } from '../database/repositories';

@Injectable()
export class ThemesService {
  constructor(private readonly themeRepository: ThemeRepository) {}

  async listThemes() {
    await this.ensureMinimumThemes();
    return this.themeRepository.listActive();
  }

  private async ensureMinimumThemes() {
    const defaults = [
      {
        key: 'aurora',
        name: 'Aurora Horizon',
        primaryColor: '#0F766E',
        accentColor: '#14B8A6',
        backgroundColor: '#F0FDFA',
      },
      {
        key: 'ember',
        name: 'Ember Canvas',
        primaryColor: '#9A3412',
        accentColor: '#F97316',
        backgroundColor: '#FFF7ED',
      },
      {
        key: 'midnight',
        name: 'Midnight Ink',
        primaryColor: '#1E3A8A',
        accentColor: '#2563EB',
        backgroundColor: '#EFF6FF',
      },
      {
        key: 'sage',
        name: 'Sage Ledger',
        primaryColor: '#365314',
        accentColor: '#84CC16',
        backgroundColor: '#F7FEE7',
      },
      {
        key: 'cocoa',
        name: 'Cocoa Memoir',
        primaryColor: '#7C2D12',
        accentColor: '#EA580C',
        backgroundColor: '#FFFBEB',
      },
    ];

    for (const item of defaults) {
      const existing = await this.themeRepository.findByKey(item.key);
      if (!existing) {
        await this.themeRepository.upsertTheme(item);
      }
    }
  }
}
