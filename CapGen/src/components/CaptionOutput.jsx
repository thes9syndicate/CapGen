import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, RefreshCw, Share2, Check, Sparkles, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import LoadingSpinner from './LoadingSpinner';

const CaptionOutput = ({ caption, isLoading, formData, setCaption, setIsLoading }) => {
  const navigate = useNavigate();
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(caption);
      setCopied(true);
      toast.success('Caption copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error('Failed to copy caption');
    }
  };

  const handleRegenerate = () => {
    setIsLoading(true);
    setTimeout(() => {
      // Simulate regeneration
      const newCaption = `${caption}\n\n🌟 Regenerated with extra sparkle!`;
      setCaption(newCaption);
      setIsLoading(false);
      toast.success('New caption generated!');
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto p-4">
      {/* Back Button */}
      <button
        onClick={() => navigate('/generate')}
        className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Edit
      </button>

      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-20"
          >
            <LoadingSpinner />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-lg text-gray-600 dark:text-gray-400 mt-6"
            >
              Crafting your perfect caption...
            </motion.p>
          </motion.div>
        ) : (
          <motion.div
            key="caption"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Header */}
            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="inline-block p-3 bg-primary-100 dark:bg-primary-900/30 rounded-full mb-4"
              >
                <Sparkles className="w-8 h-8 text-primary-500" />
              </motion.div>
              <h2 className="text-3xl font-bold mb-2">Your Perfect Caption</h2>
              <p className="text-gray-600 dark:text-gray-400">
                Generated for {formData.name}'s {formData.type.toLowerCase()}
              </p>
            </div>

            {/* Caption Card */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              className="caption-card"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-cyan rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">
                      {formData.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold">{formData.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {formData.type} • {formData.tone} Tone
                    </p>
                  </div>
                </div>
                <div className="px-4 py-2 bg-primary-50 dark:bg-primary-900/30 rounded-full">
                  <span className="text-primary-600 dark:text-primary-400 font-medium">
                    {formData.relationship}
                  </span>
                </div>
              </div>

              {/* Caption Text */}
              <div className="prose dark:prose-invert max-w-none">
                {caption.split('\n\n').map((paragraph, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="text-lg leading-relaxed mb-4 text-gray-700 dark:text-gray-300"
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>

              {/* Generated Info */}
              <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    AI-generated
                  </span>
                  <span>•</span>
                  <span>Perfect for {formData.tone.toLowerCase()} posts</span>
                  <span>•</span>
                  <span>Ready to share</span>
                </div>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCopy}
                className="btn-secondary flex items-center justify-center gap-2"
              >
                {copied ? (
                  <>
                    <Check className="w-5 h-5" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-5 h-5" />
                    Copy Caption
                  </>
                )}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleRegenerate}
                className="btn-secondary flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-5 h-5" />
                Regenerate
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: `Caption for ${formData.name}`,
                      text: caption,
                    });
                  } else {
                    handleCopy();
                  }
                }}
                className="btn-primary flex items-center justify-center gap-2"
              >
                <Share2 className="w-5 h-5" />
                Share
              </motion.button>
            </div>

            {/* Tips */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="glass-card p-6 rounded-2xl"
            >
              <h4 className="font-semibold text-lg mb-3">💡 Pro Tips</h4>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mt-2"></div>
                  <span>Add a personal photo to make it even more special</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mt-2"></div>
                  <span>Tag the person for better engagement</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mt-2"></div>
                  <span>Post during peak hours (9 AM - 11 AM or 7 PM - 9 PM)</span>
                </li>
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CaptionOutput;