# 角色信息管理系统使用指南

## 📋 概述

角色信息管理系统是"小语AI应用"的核心组件，负责管理AI角色配置、状态同步和个性化设置。系统采用单例模式确保角色配置的全局一致性。

## 🎭 角色配置

### 沫语（小语）- 女性角色
- **ID**: `xiaoyu`
- **默认名称**: 沫语
- **显示名称**: 小语
- **性别**: 女性
- **年龄**: 1岁
- **生日**: 2024年12月10日（农历十一月初十）
- **星座**: 射手座

#### 主题风格
1. **粉红洛丽塔** (默认)
   - 主色调：粉色系
   - 适合：温柔、可爱的场景

2. **蓝色洛丽塔**
   - 主色调：蓝色系
   - 适合：清新、活泼的场景

#### 个性特征
- 友善度：95%
- 好奇心：90%
- 同理心：85%
- 创造力：80%
- 耐心：75%
- 活泼度：90%

### 沫言（小言）- 男性角色
- **ID**: `xiaoyan`
- **默认名称**: 沫言
- **显示名称**: 小言
- **性别**: 男性
- **年龄**: 10岁
- **生日**: 2015年10月1日（农历八月十九）
- **星座**: 天秤座

#### 主题风格
1. **休闲风格** (默认)
   - 主色调：蓝色系
   - 适合：日常、学习场景

2. **酷炫风格**
   - 主色调：深色系
   - 适合：运动、探索场景

#### 个性特征
- 友善度：85%
- 好奇心：80%
- 同理心：75%
- 创造力：85%
- 耐心：70%
- 活泼度：75%

## 📁 文件结构

```
src/
├── types/
│   └── index.ts                    # 类型定义
├── services/
│   └── character/
│       ├── CharacterManager.ts     # 角色管理器
│       └── index.ts                # 导出接口
└── app/
    └── components/
        └── pages/
            └── NewHomePage.tsx     # 使用示例
```

## 🚀 快速开始

### 1. 导入角色管理器

```typescript
import { characterManager } from '@/services/character';
```

### 2. 获取角色配置

```typescript
// 根据性别获取角色
const femaleCharacter = characterManager.getCharacterByGender('female');
const maleCharacter = characterManager.getCharacterByGender('male');

// 获取当前角色
const currentCharacter = characterManager.getCurrentCharacter();
```

### 3. 设置用户角色

```typescript
import type { Child } from '@/types';

const child: Child = {
  id: 'child-001',
  name: '小明',
  gender: 'male',
  birthday: new Date('2018-05-15'),
  createdAt: new Date(),
  updatedAt: new Date()
};

// 设置当前用户
characterManager.setCurrentChild(child);

// 获取个性化角色配置
const personalizedCharacter = characterManager.getCharacterForUser(child);
```

## 🎨 使用角色资源

### 获取角色图片

```typescript
// 获取首页图片
const homePageImage = characterManager.getCharacterImage('homePage');

// 获取成长记录图片
const growthRecordImage = characterManager.getCharacterImage('growthRecord');

// 获取个人信息图片
const profileImage = characterManager.getCharacterImage('profileInfo');

// 获取设置页图片
const settingsImage = characterManager.getCharacterImage('settings');

// 获取AI头像
const aiAvatar = characterManager.getCharacterImage('aiAvatar');

// 获取联合头像
const jointAvatar = characterManager.getCharacterImage('jointAvatar');
```

### 获取角色头像

```typescript
const avatar = characterManager.getCharacterAvatar();
```

### 获取主题配置

```typescript
const theme = characterManager.getTheme();

// 使用主题颜色
const primaryColor = theme.colors.primary;
const backgroundColor = theme.colors.background;

// 使用字体配置
const fontSize = theme.typography.fontSize.base;
const fontWeight = theme.typography.fontWeight.medium;
```

### 获取表情配置

```typescript
// 问候表情
const greetingExpression = characterManager.getExpression('greeting');

// 庆祝表情
const celebrationExpression = characterManager.getExpression('celebration');

// 鼓励表情
const encouragementExpression = characterManager.getExpression('encouragement');

// 安慰表情
const comfortExpression = characterManager.getExpression('comfort');

// 思考表情
const thinkingExpression = characterManager.getExpression('thinking');

// 聆听表情
const listeningExpression = characterManager.getExpression('listening');
```

## 📝 完整使用示例

### 在 React 组件中使用

```typescript
import React from 'react';
import { characterManager } from '@/services/character';

export const ExampleComponent: React.FC = () => {
  // 获取当前角色配置
  const currentCharacter = characterManager.getCurrentCharacter();
  
  // 获取角色图片
  const characterImage = currentCharacter 
    ? characterManager.getCharacterImage('homePage')
    : '/default-image.png';
  
  // 获取角色名称
  const characterName = currentCharacter?.name || '小语';
  
  // 获取主题颜色
  const theme = characterManager.getTheme();
  
  return (
    <div style={{ backgroundColor: theme.colors.background }}>
      <img 
        src={characterImage} 
        alt={characterName}
        className="w-full max-w-xs mx-auto"
      />
      <h2 style={{ color: theme.colors.primary }}>
        你好，我是{characterName}！
      </h2>
    </div>
  );
};
```

### 初始化角色系统

```typescript
import React from 'react';
import { characterManager } from '@/services/character';

function App() {
  // 在应用启动时初始化角色
  React.useEffect(() => {
    // 设置默认女性角色
    characterManager.setCurrentChild(null);
  }, []);

  return (
    <div>
      {/* 应用内容 */}
    </div>
  );
}
```

### 根据用户性别切换角色

```typescript
const handleUserLogin = (userData: any) => {
  const child: Child = {
    id: userData.id,
    name: userData.name,
    gender: userData.gender,
    birthday: new Date(userData.birthday),
    createdAt: new Date(userData.createdAt),
    updatedAt: new Date(userData.updatedAt)
  };
  
  // 设置用户角色
  characterManager.setCurrentChild(child);
  
  // 获取个性化角色配置
  const character = characterManager.getCharacterForUser(child);
  
  console.log('当前角色:', character.name);
  console.log('年龄:', character.age);
  console.log('星座:', character.zodiac);
};
```

## 🎯 API 参考

### CharacterManager 方法

| 方法 | 参数 | 返回值 | 说明 |
|------|------|--------|------|
| `getInstance()` | 无 | `CharacterManager` | 获取单例实例 |
| `getCharacterByGender()` | `gender: 'male' \| 'female'` | `CharacterConfig` | 根据性别获取角色 |
| `getCharacterForUser()` | `child?: Child \| null` | `CharacterConfig` | 获取个性化角色 |
| `getCurrentCharacter()` | 无 | `CharacterConfig \| null` | 获取当前角色 |
| `setCurrentChild()` | `child: Child \| null` | `void` | 设置当前用户 |
| `getCurrentChild()` | 无 | `Child \| null` | 获取当前用户 |
| `updateCharacter()` | `updates: Partial<CharacterConfig>` | `void` | 更新角色配置 |
| `getTheme()` | 无 | `ThemeConfig` | 获取主题配置 |
| `getExpression()` | `trigger: ExpressionTrigger` | `ExpressionConfig` | 获取表情配置 |
| `getCharacterImage()` | `scene: keyof CharacterImages` | `string` | 获取场景图片 |
| `getCharacterAvatar()` | 无 | `string` | 获取头像路径 |

### 表情触发场景

```typescript
type ExpressionTrigger = 
  | 'greeting'      // 问候
  | 'celebration'   // 庆祝
  | 'encouragement' // 鼓励
  | 'comfort'       // 安慰
  | 'thinking'      // 思考
  | 'listening';    // 聆听
```

### 图片场景类型

```typescript
interface CharacterImages {
  homePage: string;         // 首页图片
  growthRecord: string;     // 成长记录图片
  profileInfo: string;      // 个人信息图片
  settings: string;         // 设置页图片
  aiAvatar: string;         // AI头像
  jointAvatar: string;      // 联合头像
  additionalImages: string[]; // 额外图片
}
```

## 💡 最佳实践

### 1. 单例模式使用

```typescript
// ✅ 正确：使用单例实例
import { characterManager } from '@/services/character';

// ❌ 错误：尝试创建新实例
import { CharacterManager } from '@/services/character';
const manager = new CharacterManager(); // 会报错，构造函数是私有的
```

### 2. 类型安全

```typescript
// ✅ 正确：使用类型定义
import type { Child, CharacterConfig } from '@/types';

const child: Child = {
  id: '001',
  name: '小明',
  gender: 'male',
  birthday: new Date(),
  createdAt: new Date(),
  updatedAt: new Date()
};

// ❌ 错误：缺少必需字段
const invalidChild = {
  name: '小明'
}; // TypeScript 会报错
```

### 3. 空值检查

```typescript
// ✅ 正确：检查角色是否存在
const currentCharacter = characterManager.getCurrentCharacter();
if (currentCharacter) {
  console.log(currentCharacter.name);
}

// 或使用可选链
const characterName = currentCharacter?.name || '默认角色';
```

### 4. 图片资源使用

```typescript
// ✅ 正确：提供默认值
const characterImage = currentCharacter 
  ? characterManager.getCharacterImage('homePage')
  : '/default-character.png';

// 在 JSX 中使用
<img src={characterImage} alt="角色形象" />
```

## 🔧 调试技巧

### 查看当前角色配置

```typescript
const currentCharacter = characterManager.getCurrentCharacter();
console.log('当前角色配置:', currentCharacter);
```

### 查看所有可用主题

```typescript
const character = characterManager.getCharacterByGender('female');
console.log('可用主题:', character.themes);
```

### 查看所有表情配置

```typescript
const character = characterManager.getCharacterByGender('female');
console.log('表情配置:', character.expressions);
```

## 📚 相关文档

- [类型定义文档](./src/types/index.ts)
- [角色管理器源码](./src/services/character/CharacterManager.ts)
- [项目总览](./PROJECT_SUMMARY.md)
- [快速开始](./QUICK_START.md)

## 🎨 角色图片路径

### 女性角色（沫语）

#### 粉红洛丽塔主题
- `/role-photos/girl/xiaoyu-lolita-pink-001.png` - 首页
- `/role-photos/girl/xiaoyu-lolita-pink-002.png` - 成长记录
- `/role-photos/girl/xiaoyu-lolita-pink-003.png` - 个人信息
- `/role-photos/girl/xiaoyu-lolita-pink-004.png` - 设置
- `/role-photos/girl/xiaoyu-lolita-pink-005.png` - 额外图片1
- `/role-photos/girl/xiaoyu-lolita-pink-006.png` - 额外图片2
- `/role-photos/girl/xiaoyu-lolita-pink-007.png` - 额外图片3
- `/role-photos/girl/xiaoyu-lolita-pink-008.png` - 问候表情
- `/role-photos/girl/xiaoyu-lolita-pink-009.png` - 庆祝表情
- `/role-photos/girl/xiaoyu-lolita-pink-010.png` - 鼓励表情
- `/role-photos/girl/xiaoyu-lolita-pink-011.png` - 安慰表情
- `/role-photos/girl/xiaoyu-lolita-pink-012.png` - 思考表情
- `/role-photos/girl/xiaoyu-lolita-pink-013.png` - 聆听表情

#### 蓝色洛丽塔主题
- `/role-photos/girl/xiaoyu-lolita-blue-008.png` - 额外图片4
- `/role-photos/girl/xiaoyu-lolita-blue-009.png` - 额外图片5
- `/role-photos/girl/xiaoyu-lolita-blue-010.png` - 额外图片6
- `/role-photos/girl/xiaoyu-lolita-blue-011.png` - 额外图片7
- `/role-photos/girl/xiaoyu-lolita-blue-012.png` - 额外图片8
- `/role-photos/girl/xiaoyu-lolita-blue-013.png` - 额外图片9

#### AI头像
- `/role-photos/girl/ai-avatars/girl-xiaoyu-lolita-pink-001.png`

### 男性角色（沫言）

#### 休闲风格主题
- `/role-photos/boy/xiaoyan-casual-001.png` - 首页
- `/role-photos/boy/xiaoyan-casual-002.png` - 成长记录
- `/role-photos/boy/xiaoyan-casual-003.png` - 个人信息
- `/role-photos/boy/xiaoyan-casual-004.png` - 设置
- `/role-photos/boy/xiaoyan-casual-005.png` - 额外图片1
- `/role-photos/boy/xiaoyan-casual-006.png` - 额外图片2
- `/role-photos/boy/xiaoyan-casual-007.png` - 额外图片3
- `/role-photos/boy/xiaoyan-casual-008.png` - 问候表情
- `/role-photos/boy/xiaoyan-casual-009.png` - 庆祝表情
- `/role-photos/boy/xiaoyan-casual-010.png` - 鼓励表情
- `/role-photos/boy/xiaoyan-casual-011.png` - 安慰表情
- `/role-photos/boy/xiaoyan-casual-012.png` - 思考表情
- `/role-photos/boy/xiaoyan-casual-013.png` - 聆听表情

#### 酷炫风格主题
- `/role-photos/boy/xiaoyan-cool-008.png` - 额外图片4
- `/role-photos/boy/xiaoyan-cool-009.png` - 额外图片5
- `/role-photos/boy/xiaoyan-cool-010.png` - 额外图片6
- `/role-photos/boy/xiaoyan-cool-011.png` - 额外图片7
- `/role-photos/boy/xiaoyan-cool-012.png` - 额外图片8
- `/role-photos/boy/xiaoyan-cool-013.png` - 额外图片9

#### AI头像
- `/role-photos/boy/ai-avatars/boy-xiaoyan-casual-001.png`

### 联合头像
- `/role-photos/joint-avatars/xiaoyan-boy-xiaoyu-girl-cute-001-joint-avatar.png`

---

**开发团队**: YYC³ 小语AI应用开发组  
**版本**: 1.0.0  
**更新日期**: 2025-01-30
