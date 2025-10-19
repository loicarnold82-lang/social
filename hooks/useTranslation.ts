import { useSettings } from '@/contexts/SettingsContext';

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.chat': 'Chat',
    'nav.ai_chat': 'AI Chat',
    'nav.editor': 'Editor',
    'nav.settings': 'Settings',
    
    // Settings page
    'settings.title': 'Settings',
    'settings.appearance': 'Appearance',
    'settings.theme': 'Theme',
    'settings.theme.light': 'Light',
    'settings.theme.dark': 'Dark',
    'settings.theme.system': 'System',
    'settings.color_theme': 'Color Theme',
    'settings.language': 'Language',
    'settings.language.en': 'English',
    'settings.language.fr': 'Français',
    
    // Behavior settings
    'settings.behavior': 'Behavior',
    'settings.view_mode': 'View Mode',
    'settings.view_mode.comfortable': 'Comfortable',
    'settings.view_mode.compact': 'Compact',
    'settings.auto_play_media': 'Auto-play Media',
    'settings.show_notifications': 'Show Notifications',
    'settings.enable_sounds': 'Enable Sounds',
    'settings.compact_sidebar': 'Compact Sidebar',
    
    // Actions
    'settings.reset': 'Reset to Defaults',
    'settings.save': 'Save Changes',
    'settings.cancel': 'Cancel',
    
    // Comments
    'comments.reply': 'Reply',
    'comments.award': 'Award',
    'comments.share': 'Share',
    'comments.reply_to': 'Reply to {{name}}...',
    'comments.post_reply': 'Post Reply',
    'comments.cancel': 'Cancel',
    
    // Posts
    'posts.comments': 'comments',
    'posts.views': 'views',
    'posts.share': 'Share',
    'posts.save': 'Save',
    
    // Time
    'time.hours_ago': '{{count}} hours ago',
    'time.days_ago': '{{count}} days ago',
    'time.minutes_ago': '{{count}} minutes ago',
  },
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.chat': 'Chat',
    'nav.ai_chat': 'Chat IA',
    'nav.editor': 'Éditeur',
    'nav.settings': 'Paramètres',
    
    // Settings page
    'settings.title': 'Paramètres',
    'settings.appearance': 'Apparence',
    'settings.theme': 'Thème',
    'settings.theme.light': 'Clair',
    'settings.theme.dark': 'Sombre',
    'settings.theme.system': 'Système',
    'settings.color_theme': 'Thème de couleur',
    'settings.language': 'Langue',
    'settings.language.en': 'English',
    'settings.language.fr': 'Français',
    
    // Behavior settings
    'settings.behavior': 'Comportement',
    'settings.view_mode': 'Mode d\'affichage',
    'settings.view_mode.comfortable': 'Confortable',
    'settings.view_mode.compact': 'Compact',
    'settings.auto_play_media': 'Lecture automatique des médias',
    'settings.show_notifications': 'Afficher les notifications',
    'settings.enable_sounds': 'Activer les sons',
    'settings.compact_sidebar': 'Barre latérale compacte',
    
    // Actions
    'settings.reset': 'Réinitialiser par défaut',
    'settings.save': 'Enregistrer les modifications',
    'settings.cancel': 'Annuler',
    
    // Comments
    'comments.reply': 'Répondre',
    'comments.award': 'Récompenser',
    'comments.share': 'Partager',
    'comments.reply_to': 'Répondre à {{name}}...',
    'comments.post_reply': 'Publier la réponse',
    'comments.cancel': 'Annuler',
    
    // Posts
    'posts.comments': 'commentaires',
    'posts.views': 'vues',
    'posts.share': 'Partager',
    'posts.save': 'Sauvegarder',
    
    // Time
    'time.hours_ago': 'il y a {{count}} heures',
    'time.days_ago': 'il y a {{count}} jours',
    'time.minutes_ago': 'il y a {{count}} minutes',
  }
};

export function useTranslation() {
  const { settings } = useSettings();
  
  const t = (key: string, params?: { [key: string]: string | number }) => {
    let translation = translations[settings.language][key as keyof typeof translations['en']] || key;
    
    if (params) {
      Object.entries(params).forEach(([paramKey, value]) => {
        translation = translation.replace(`{{${paramKey}}}`, String(value));
      });
    }
    
    return translation;
  };
  
  return { t, language: settings.language };
}