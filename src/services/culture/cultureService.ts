// Culture Content Service
// Manages culture exploration content

import { CultureContent, CultureProgress, CultureCategory } from '@/types/culture';

class CultureService {
  private favoritesKey = 'xiaoyu_culture_favorites';
  private progressKey = 'xiaoyu_culture_progress';

  /**
   * 获取文化内容列表
   */
  async getCultureList(): Promise<CultureContent[]> {
    return this.getMockCultureContent();
  }

  /**
   * 获取文化内容详情
   */
  async getCultureDetail(id: string): Promise<CultureContent> {
    const allContent = await this.getCultureList();
    const content = allContent.find(c => c.id === id);
    
    if (!content) {
      throw new Error('Culture content not found');
    }
    
    // 获取用户进度
    const progress = await this.getUserProgress(id);
    
    return {
      ...content,
      ...progress,
    };
  }

  /**
   * 搜索文化内容
   */
  async searchCulture(query: string): Promise<CultureContent[]> {
    const allContent = await this.getCultureList();
    const lowerQuery = query.toLowerCase();
    
    return allContent.filter(content =>
      content.title.toLowerCase().includes(lowerQuery) ||
      content.description.toLowerCase().includes(lowerQuery) ||
      content.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
    );
  }

  /**
   * 按类型筛选
   */
  async getCultureByType(type: string): Promise<CultureContent[]> {
    const allContent = await this.getCultureList();
    return allContent.filter(c => c.type === type);
  }

  /**
   * 获取用户收藏
   */
  async getUserFavorites(): Promise<string[]> {
    const stored = localStorage.getItem(this.favoritesKey);
    return stored ? JSON.parse(stored) : [];
  }

  /**
   * 添加收藏
   */
  async addFavorite(id: string): Promise<void> {
    const favorites = await this.getUserFavorites();
    if (!favorites.includes(id)) {
      favorites.push(id);
      localStorage.setItem(this.favoritesKey, JSON.stringify(favorites));
    }
  }

  /**
   * 取消收藏
   */
  async removeFavorite(id: string): Promise<void> {
    const favorites = await this.getUserFavorites();
    const newFavorites = favorites.filter(fid => fid !== id);
    localStorage.setItem(this.favoritesKey, JSON.stringify(newFavorites));
  }

  /**
   * 记录学习进度
   */
  async updateProgress(id: string, progressData: Partial<CultureContent>): Promise<void> {
    const allProgress = this.getAllProgress();
    allProgress[id] = {
      ...allProgress[id],
      ...progressData,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(this.progressKey, JSON.stringify(allProgress));
  }

  /**
   * 获取用户进度
   */
  private async getUserProgress(id: string): Promise<Partial<CultureContent>> {
    const allProgress = this.getAllProgress();
    return allProgress[id] || {};
  }

  /**
   * 获取所有进度
   */
  private getAllProgress(): Record<string, Partial<CultureContent>> {
    const stored = localStorage.getItem(this.progressKey);
    return stored ? JSON.parse(stored) : {};
  }

  /**
   * 获取总体进度统计
   */
  async getCultureProgress(): Promise<CultureProgress> {
    const allContent = await this.getCultureList();
    const allProgress = this.getAllProgress();
    const favorites = await this.getUserFavorites();
    
    const learnedCount = Object.values(allProgress).filter(p => p.learned).length;
    const quizCount = Object.values(allProgress).filter(p => p.quizCompleted).length;
    
    return {
      totalItems: allContent.length,
      learnedItems: learnedCount,
      favoriteItems: favorites.length,
      completedQuizzes: quizCount,
      earnedBadges: 0, // 需要与badge系统集成
    };
  }

  /**
   * 获取文化分类
   */
  async getCultureCategories(): Promise<CultureCategory[]> {
    const allContent = await this.getCultureList();
    
    const categories: CultureCategory[] = [
      {
        id: 'site',
        name: '历史遗迹',
        description: '探索洛阳著名历史遗迹',
        icon: '🏛️',
        count: allContent.filter(c => c.type === 'site').length,
      },
      {
        id: 'food',
        name: '特色美食',
        description: '品味洛阳传统美食',
        icon: '🍜',
        count: allContent.filter(c => c.type === 'food').length,
      },
      {
        id: 'festival',
        name: '传统节日',
        description: '了解河洛传统节日',
        icon: '🎊',
        count: allContent.filter(c => c.type === 'festival').length,
      },
      {
        id: 'story',
        name: '历史故事',
        description: '聆听古都历史传说',
        icon: '📖',
        count: allContent.filter(c => c.type === 'story').length,
      },
    ];
    
    return categories;
  }

  /**
   * Mock数据 - 实际应从API获取
   */
  private getMockCultureContent(): CultureContent[] {
    return [
      {
        id: 'culture-longmen',
        title: '龙门石窟',
        description: '龙门石窟是中国四大石窟之一，始建于北魏时期，拥有丰富的佛教艺术珍品。',
        detailedContent: `
          <h2>龙门石窟简介</h2>
          <p>龙门石窟位于河南省洛阳市南郊，是中国著名的石窟艺术宝库之一。</p>
          <h3>历史背景</h3>
          <p>龙门石窟始凿于北魏孝文帝迁都洛阳（公元494年）前后，历经东魏、西魏、北齐、隋、唐、五代、宋等朝代连续大规模营造达400余年之久。</p>
          <h3>艺术价值</h3>
          <p>现存窟龛2345个，造像10万余尊，碑刻题记2800余品，其中"龙门二十品"是书法魏碑精华。</p>
        `,
        type: 'site',
        category: '历史遗迹',
        tags: ['历史', '艺术', '佛教', '世界遗产'],
        difficultyLevel: 3,
        suitableAgeRange: [7, 18],
        location: '洛阳市龙门石窟景区',
        multimedia: {
          images: [
            'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?w=800',
            'https://images.unsplash.com/photo-1548013146-72479768bada?w=800',
          ],
          videos: ['https://example.com/video/longmen.mp4'],
          audio: ['https://example.com/audio/longmen-guide.mp3'],
        },
        interactiveElements: [
          {
            id: 'int-001',
            type: 'quiz',
            title: '龙门知识问答',
            description: '测试你对龙门石窟的了解程度',
            difficulty: 2,
            duration: 10,
          },
          {
            id: 'int-002',
            type: 'game',
            title: '石窟探险',
            description: '在游戏中探索龙门石窟',
            difficulty: 3,
            duration: 15,
          },
        ],
        knowledgePoints: [
          {
            id: 'kp-001',
            question: '龙门石窟始建于哪个朝代？',
            answer: '北魏',
            explanation: '龙门石窟始凿于北魏孝文帝时期（公元493-534年）',
            difficulty: 1,
          },
          {
            id: 'kp-002',
            question: '龙门石窟中最著名的佛像是什么？',
            answer: '卢舍那大佛',
            explanation: '卢舍那大佛是龙门石窟最大的佛像，高17.14米',
            difficulty: 2,
          },
        ],
        relatedContent: ['culture-baimasi', 'culture-peony'],
      },
      {
        id: 'culture-baimasi',
        title: '白马寺',
        description: '白马寺是中国第一座官办佛教寺院，被誉为"中国佛教的祖庭"。',
        detailedContent: `
          <h2>白马寺简介</h2>
          <p>白马寺位于河南省洛阳市老城东约12公里处，创建于东汉永平十一年（公元68年）。</p>
          <h3>历史地位</h3>
          <p>白马寺是佛教传入中国后兴建的第一座官办寺院，有"中国第一古刹"之称。</p>
        `,
        type: 'site',
        category: '宗教建筑',
        tags: ['宗教', '历史', '建筑', '佛教'],
        difficultyLevel: 2,
        suitableAgeRange: [8, 18],
        location: '洛阳市白马寺',
        multimedia: {
          images: [
            'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800',
          ],
        },
        interactiveElements: [
          {
            id: 'int-003',
            type: 'quiz',
            title: '白马寺历史问答',
            description: '了解白马寺的历史渊源',
            difficulty: 2,
            duration: 8,
          },
        ],
        knowledgePoints: [
          {
            id: 'kp-003',
            question: '白马寺为什么叫"白马寺"？',
            answer: '因为佛经是用白马驮来的',
            explanation: '相传是为了纪念白马驮经而建',
            difficulty: 1,
          },
        ],
        relatedContent: ['culture-longmen'],
      },
      {
        id: 'culture-peony',
        title: '洛阳牡丹',
        description: '洛阳牡丹甲天下，每年春季牡丹花会吸引无数游客前来观赏。',
        detailedContent: `
          <h2>洛阳牡丹</h2>
          <p>洛阳是牡丹的故乡，有"洛阳牡丹甲天下"的美誉。</p>
          <h3>牡丹品种</h3>
          <p>洛阳牡丹有九大色系、十大花型、1000多个品种。</p>
        `,
        type: 'festival',
        category: '民俗活动',
        tags: ['花卉', '民俗', '春季', '文化'],
        difficultyLevel: 1,
        suitableAgeRange: [5, 18],
        location: '洛阳市各大牡丹园',
        multimedia: {
          images: [
            'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800',
            'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?w=800',
          ],
        },
        interactiveElements: [
          {
            id: 'int-004',
            type: 'craft',
            title: '牡丹绘画',
            description: '学习绘制牡丹花',
            difficulty: 2,
            duration: 20,
          },
        ],
        knowledgePoints: [
          {
            id: 'kp-004',
            question: '牡丹花的花期是什么时候？',
            answer: '每年4-5月',
            explanation: '洛阳牡丹通常在每年4月中旬至5月初盛开',
            difficulty: 1,
          },
        ],
        relatedContent: ['culture-longmen'],
      },
      {
        id: 'culture-shuixi',
        title: '洛阳水席',
        description: '洛阳水席是洛阳传统美食，有24道菜肴，道道有汤。',
        detailedContent: `
          <h2>洛阳水席</h2>
          <p>洛阳水席始于唐代，已有1000多年的历史。</p>
          <h3>特色</h3>
          <p>水席以汤水见长，吃一道上一道，如行云流水。</p>
        `,
        type: 'food',
        category: '传统美食',
        tags: ['美食', '传统', '文化'],
        difficultyLevel: 2,
        suitableAgeRange: [6, 18],
        location: '洛阳各大餐馆',
        multimedia: {
          images: [
            'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800',
          ],
        },
        interactiveElements: [
          {
            id: 'int-005',
            type: 'quiz',
            title: '水席知识',
            description: '了解洛阳水席文化',
            difficulty: 1,
            duration: 5,
          },
        ],
        knowledgePoints: [
          {
            id: 'kp-005',
            question: '洛阳水席有多少道菜？',
            answer: '24道',
            explanation: '洛阳水席共有24道菜，包括8个冷盘、16个热菜',
            difficulty: 1,
          },
        ],
        relatedContent: [],
      },
    ];
  }
}

export const cultureService = new CultureService();
