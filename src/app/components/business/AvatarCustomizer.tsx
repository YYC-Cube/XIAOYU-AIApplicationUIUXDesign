import React, { useState } from 'react';
import { Button } from '../foundation/Button';
import { Card } from '../foundation/Card';
import { 
  avatarSystemManager, 
  AvatarType, 
  CustomizationOption,
  GlobalAvatar 
} from '@/services/avatar/avatarSystem';
import { AvatarCustomization } from '@/services/userProfile/userInformationManager';

export interface AvatarCustomizerProps {
  userId: string;
  currentAvatar?: GlobalAvatar;
  onSave: (avatar: GlobalAvatar) => void;
  onCancel: () => void;
}

export const AvatarCustomizer: React.FC<AvatarCustomizerProps> = ({
  userId,
  currentAvatar,
  onSave,
  onCancel,
}) => {
  const [selectedType, setSelectedType] = useState<string>(currentAvatar?.avatarType || '2d');
  const [customization, setCustomization] = useState<AvatarCustomization>(
    currentAvatar?.customization || {}
  );

  const avatarTypes = avatarSystemManager.getAvatarTypes();
  const customizationOptions = avatarSystemManager.getCustomizationOptions();

  const handleCustomizationChange = (category: string, value: string) => {
    setCustomization({
      ...customization,
      [category]: value,
    });
  };

  const handleSave = async () => {
    try {
      const newAvatar = await avatarSystemManager.createCustomAvatar(
        userId,
        selectedType,
        customization
      );
      onSave(newAvatar);
    } catch (error) {
      console.error('Failed to save avatar:', error);
    }
  };

  return (
    <div className="avatar-customizer bg-white rounded-xl shadow-lg p-6 max-w-4xl mx-auto">
      <h2 className="text-gray-900 mb-6">自定义头像</h2>

      {/* Avatar Type Selection */}
      <div className="mb-8">
        <h3 className="mb-4">选择头像类型</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {avatarTypes.map((type) => (
            <Card
              key={type.id}
              className={`cursor-pointer transition-all ${
                selectedType === type.id
                  ? 'ring-2 ring-purple-500 shadow-lg'
                  : 'hover:shadow-md'
              }`}
              onClick={() => setSelectedType(type.id)}
            >
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-3 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center text-4xl">
                  {type.type === 'emoji' ? '😊' : '🎨'}
                </div>
                <h4>{type.name}</h4>
                <p className="text-gray-600 text-sm mt-1">{type.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Customization Options */}
      <div className="mb-8">
        <h3 className="mb-4">自定义选项</h3>
        <div className="space-y-6">
          {customizationOptions.map((option) => (
            <div key={option.category}>
              <label className="block mb-2 font-medium text-gray-700">
                {option.name}
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {option.options.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleCustomizationChange(option.category, item.value)}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      customization[option.category as keyof AvatarCustomization] === item.value
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {option.category === 'hairColor' || option.category === 'skinColor' || option.category === 'eyeColor' ? (
                      <div className="flex items-center gap-2">
                        <div
                          className="w-6 h-6 rounded-full border border-gray-300"
                          style={{ backgroundColor: item.value }}
                        />
                        <span className="text-sm">{item.name}</span>
                      </div>
                    ) : (
                      <span className="text-sm">{item.name}</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Preview */}
      <div className="mb-8">
        <h3 className="mb-4">预览</h3>
        <div className="flex justify-center">
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-6xl shadow-lg">
            {currentAvatar?.avatarImage || '👦'}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4 justify-end">
        <Button variant="ghost" onClick={onCancel}>
          取消
        </Button>
        <Button variant="primary" onClick={handleSave}>
          保存头像
        </Button>
      </div>
    </div>
  );
};
