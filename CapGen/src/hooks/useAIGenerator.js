import { useState } from 'react';
import { generateAICaption } from '../utils/aiService';
import toast from 'react-hot-toast';

export const useAIGenerator = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const generateCaption = async (formData) => {
    setIsLoading(true);
    setError(null);

    try {
      // Uncomment for real AI integration:
      // const caption = await generateAIGenerated(formData);
      
      // For demo, simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Generate demo caption
      const caption = generateDemoCaption(formData);
      return caption;
    } catch (err) {
      setError(err.message);
      toast.error('Failed to generate caption. Using demo version.');
      
      // Fallback to demo caption
      return generateDemoCaption(formData);
    } finally {
      setIsLoading(false);
    }
  };

  const generateDemoCaption = (formData) => {
    const { name, relationship, traits, tone, type, age, notes } = formData;
    
    const traitsList = traits.split(',').map(t => t.trim());
    const mainTrait = traitsList[0] || 'amazing';
    const secondTrait = traitsList[1] || 'wonderful';

    const templates = {
      'Birthday Caption': `Happy Birthday, ${name}! 🎂

Wishing the most incredible ${age ? age + 'th' : 'day'} to someone who makes every day brighter just by being themselves. Your ${mainTrait} spirit and ${secondTrait} heart inspire everyone around you.

May this year bring you as much joy as you've given others. Here's to celebrating you today and always! ✨${notes ? `\n\nP.S. ${notes}` : ''}`,

      'Appreciation Caption': `To my ${relationship}, ${name} – I just wanted to take a moment to appreciate you. 🌟

Your ${mainTrait} nature doesn't go unnoticed. In a world where you can be anything, you choose to be kind, thoughtful, and genuinely good.

Thank you for being you. The world is better with you in it. 💫`,

      'Encouragement Caption': `Hey ${name}, I see you. 💪

I know things might feel challenging right now, but remember your own strength. Your ${traits} qualities are exactly what will carry you through this season.

Keep going. You're capable of incredible things, even when you doubt yourself. The best is yet to come. 🌈`
    };

    return templates[type] || `For ${name}, my ${relationship} – 

Your ${traits} spirit shines through in everything you do. This ${type.toLowerCase()} is a reminder of how truly special you are.

${notes ? `Remember: ${notes}` : 'Keep being amazing!'}`;
  };

  return { generateCaption, isLoading, error };
};