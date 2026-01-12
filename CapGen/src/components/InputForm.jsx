import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Heart, Award, Calendar, Smile, Zap, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const InputForm = ({ formData, setFormData, setIsLoading, setCaption }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const relationships = ['Friend', 'Sister', 'Brother', 'Partner', 'Colleague', 'Parent', 'Family Member', 'Mentor'];
  const tones = ['Emotional', 'Funny', 'Professional', 'Romantic', 'Inspirational'];
  const captionTypes = [
    { emoji: '🎂', label: 'Birthday Caption' },
    { emoji: '🌟', label: 'Appreciation Caption' },
    { emoji: '💪', label: 'Encouragement Caption' },
    { emoji: '🎉', label: 'Celebration Caption' },
    { emoji: '❤️', label: 'Love / Care Caption' },
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.traits.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsLoading(true);
    navigate('/result');

    // Simulate AI generation with a timeout
    setTimeout(() => {
      generateAICaption();
    }, 2000);
  };

  const generateAICaption = () => {
    const prompt = `Generate a ${formData.type} caption for ${formData.name}, who is my ${formData.relationship}.
    ${formData.age ? `They are ${formData.age} years old.` : ''}
    Their personality traits are: ${formData.traits}.
    ${formData.notes ? `Special notes: ${formData.notes}` : ''}
    The tone should be ${formData.tone.toLowerCase()}.
    
    Requirements:
    - Write 2-5 short paragraphs or 3-6 impactful lines
    - Use modern, natural language
    - Include warmth and emotional depth
    - Avoid clichés and generic phrases
    - Make it sound heartfelt and personal
    - ${formData.tone === 'Funny' ? 'Include humor and wit' : 'Be sincere and meaningful'}
    - Suitable for social media sharing
    
    Format the response as a polished, ready-to-use caption.`;

    // This is where you would integrate with actual AI API
    // For demo, we'll generate a sample caption
    const sampleCaptions = {
      'Birthday Caption': `Happy Birthday, ${formData.name}! 🎂

Wishing the most incredible ${formData.age || 'day'} to someone who makes every day brighter just by being themselves. Your ${formData.traits.split(',')[0]} spirit and ${formData.traits.split(',')[1] || 'wonderful'} heart inspire everyone around you.

May this year bring you as much joy as you've given others. Here's to celebrating you today and always! ✨`,
      
      'Appreciation Caption': `To my ${formData.relationship}, ${formData.name} – I just wanted to take a moment to appreciate you. 🌟

Your ${formData.traits} nature doesn't go unnoticed. In a world where you can be anything, you choose to be kind, thoughtful, and genuinely good.

Thank you for being you. The world is better with you in it. 💫`,
      
      'Encouragement Caption': `Hey ${formData.name}, I see you. 💪

I know things might feel challenging right now, but remember your own strength. Your ${formData.traits} qualities are exactly what will carry you through this season.

Keep going. You're capable of incredible things, even when you doubt yourself. The best is yet to come. 🌈`
    };

    const generatedCaption = sampleCaptions[formData.type] || `For ${formData.name}, my ${formData.relationship} – 

Your ${formData.traits} spirit shines through in everything you do. This ${formData.type.toLowerCase()} is a reminder of how truly special you are.

${formData.notes ? `Remember: ${formData.notes}` : 'Keep being amazing!'}`;

    setCaption(generatedCaption);
    setIsLoading(false);
    toast.success('Caption generated successfully!');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-2xl mx-auto p-4"
    >
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Step {step} of 2</span>
          <span className="text-sm font-semibold text-primary-600">Personal Details</span>
        </div>
        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: step === 1 ? '50%' : '100%' }}
            className="h-full bg-gradient-to-r from-primary-500 to-accent-cyan rounded-full"
          />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Person's Name */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-6 rounded-2xl"
        >
          <label className="flex items-center gap-2 text-lg font-semibold mb-4">
            <User className="w-5 h-5 text-primary-500" />
            Person's Name *
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            placeholder="Enter their name"
            className="input-field"
            required
          />
        </motion.div>

        {/* Relationship & Age */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-6 rounded-2xl"
          >
            <label className="flex items-center gap-2 text-lg font-semibold mb-4">
              <Heart className="w-5 h-5 text-primary-500" />
              Relationship *
            </label>
            <select
              value={formData.relationship}
              onChange={(e) => handleInputChange('relationship', e.target.value)}
              className="input-field"
            >
              {relationships.map((rel) => (
                <option key={rel} value={rel}>{rel}</option>
              ))}
            </select>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-6 rounded-2xl"
          >
            <label className="flex items-center gap-2 text-lg font-semibold mb-4">
              <Calendar className="w-5 h-5 text-primary-500" />
              Age (optional)
            </label>
            <input
              type="number"
              value={formData.age}
              onChange={(e) => handleInputChange('age', e.target.value)}
              placeholder="e.g., 30"
              className="input-field"
              min="1"
              max="120"
            />
          </motion.div>
        </div>

        {/* Personality Traits */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6 rounded-2xl"
        >
          <label className="flex items-center gap-2 text-lg font-semibold mb-4">
            <Award className="w-5 h-5 text-primary-500" />
            Personality Traits *
          </label>
          <input
            type="text"
            value={formData.traits}
            onChange={(e) => handleInputChange('traits', e.target.value)}
            placeholder="e.g., kind, funny, hardworking, creative"
            className="input-field"
            required
          />
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Separate traits with commas
          </p>
        </motion.div>

        {/* Special Notes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6 rounded-2xl"
        >
          <label className="flex items-center gap-2 text-lg font-semibold mb-4">
            <Smile className="w-5 h-5 text-primary-500" />
            Special Notes (optional)
          </label>
          <textarea
            value={formData.notes}
            onChange={(e) => handleInputChange('notes', e.target.value)}
            placeholder="Achievements, memories, inside jokes..."
            className="input-field min-h-[100px] resize-none"
            rows={3}
          />
        </motion.div>

        {/* Tone Selector */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-6 rounded-2xl"
        >
          <label className="flex items-center gap-2 text-lg font-semibold mb-4">
            <Zap className="w-5 h-5 text-primary-500" />
            Select Tone
          </label>
          <div className="flex flex-wrap gap-3">
            {tones.map((tone) => (
              <button
                key={tone}
                type="button"
                onClick={() => handleInputChange('tone', tone)}
                className={`chip ${formData.tone === tone ? 'active' : ''}`}
              >
                {tone}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Caption Type Selector */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card p-6 rounded-2xl"
        >
          <label className="flex items-center gap-2 text-lg font-semibold mb-4">
            <Zap className="w-5 h-5 text-primary-500" />
            Caption Type
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {captionTypes.map((type) => (
              <button
                key={type.label}
                type="button"
                onClick={() => handleInputChange('type', type.label)}
                className={`flex items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                  formData.type === type.label
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'
                }`}
              >
                <span className="text-2xl">{type.emoji}</span>
                <span className="font-medium">{type.label}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-6">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="btn-secondary flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-primary flex-1 flex items-center justify-center gap-2"
          >
            <Zap className="w-5 h-5" />
            Generate Caption
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
};

export default InputForm;