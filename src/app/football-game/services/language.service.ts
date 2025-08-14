import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { LanguageData } from '../interfaces/game.interfaces';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private readonly LOCAL_STORAGE_KEY = 'kick_the_soccer_ball_langCur';
  
  private currentLanguage = new BehaviorSubject<string>('en');
  private availableLanguages = [
    'en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'ar', 'cn', 'hi', 'jp', 'kr', 'pl', 'tr', 'uk'
  ];
  
  private languages: LanguageData = {
    en: {
      loading: "Loading",
      score: "Score",
      best_score: "Best Score",
      share: "I scored",
      play: "Play",
      game_over: "Game Over",
      restart: "Restart",
      menu: "Menu",
      settings: "Settings",
      sound: "Sound",
      fullscreen: "Fullscreen",
      language: "Language"
    },
    es: {
      loading: "Cargando",
      score: "Puntuación",
      best_score: "Mejor Puntuación",
      share: "He marcado",
      play: "Jugar",
      game_over: "Juego Terminado",
      restart: "Reiniciar",
      menu: "Menú",
      settings: "Configuración",
      sound: "Sonido",
      fullscreen: "Pantalla Completa",
      language: "Idioma"
    },
    fr: {
      loading: "Chargement",
      score: "Score",
      best_score: "Meilleur Score",
      share: "J'ai marqué",
      play: "Jouer",
      game_over: "Jeu Terminé",
      restart: "Redémarrer",
      menu: "Menu",
      settings: "Paramètres",
      sound: "Son",
      fullscreen: "Plein Écran",
      language: "Langue"
    },
    de: {
      loading: "Laden",
      score: "Punkte",
      best_score: "Bester Score",
      share: "Ich habe Punkte gemacht",
      play: "Spielen",
      game_over: "Spiel Beendet",
      restart: "Neustarten",
      menu: "Menü",
      settings: "Einstellungen",
      sound: "Ton",
      fullscreen: "Vollbild",
      language: "Sprache"
    },
    it: {
      loading: "Caricamento",
      score: "Punteggio",
      best_score: "Miglior Punteggio",
      share: "Ho segnato",
      play: "Gioca",
      game_over: "Gioco Finito",
      restart: "Riavvia",
      menu: "Menu",
      settings: "Impostazioni",
      sound: "Suono",
      fullscreen: "Schermo Intero",
      language: "Lingua"
    },
    pt: {
      loading: "Carregando",
      score: "Pontuação",
      best_score: "Melhor Pontuação",
      share: "Eu marquei",
      play: "Jogar",
      game_over: "Jogo Terminado",
      restart: "Reiniciar",
      menu: "Menu",
      settings: "Configurações",
      sound: "Som",
      fullscreen: "Tela Cheia",
      language: "Idioma"
    },
    ru: {
      loading: "Загрузка",
      score: "Очки",
      best_score: "Лучший Результат",
      share: "Я забил",
      play: "Играть",
      game_over: "Игра Окончена",
      restart: "Перезапуск",
      menu: "Меню",
      settings: "Настройки",
      sound: "Звук",
      fullscreen: "Полный Экран",
      language: "Язык"
    },
    ar: {
      loading: "جاري التحميل",
      score: "النقاط",
      best_score: "أفضل نتيجة",
      share: "لقد سجلت",
      play: "العب",
      game_over: "انتهت اللعبة",
      restart: "إعادة التشغيل",
      menu: "القائمة",
      settings: "الإعدادات",
      sound: "الصوت",
      fullscreen: "ملء الشاشة",
      language: "اللغة"
    },
    cn: {
      loading: "加载中",
      score: "得分",
      best_score: "最高分",
      share: "我得分了",
      play: "开始",
      game_over: "游戏结束",
      restart: "重新开始",
      menu: "菜单",
      settings: "设置",
      sound: "声音",
      fullscreen: "全屏",
      language: "语言"
    },
    hi: {
      loading: "लोड हो रहा है",
      score: "स्कोर",
      best_score: "सर्वश्रेष्ठ स्कोर",
      share: "मैंने स्कोर किया",
      play: "खेलें",
      game_over: "खेल समाप्त",
      restart: "फिर से शुरू करें",
      menu: "मेनू",
      settings: "सेटिंग्स",
      sound: "ध्वनि",
      fullscreen: "पूर्ण स्क्रीन",
      language: "भाषा"
    },
    jp: {
      loading: "読み込み中",
      score: "スコア",
      best_score: "ベストスコア",
      share: "得点しました",
      play: "プレイ",
      game_over: "ゲームオーバー",
      restart: "リスタート",
      menu: "メニュー",
      settings: "設定",
      sound: "音",
      fullscreen: "フルスクリーン",
      language: "言語"
    },
    kr: {
      loading: "로딩 중",
      score: "점수",
      best_score: "최고 점수",
      share: "득점했습니다",
      play: "플레이",
      game_over: "게임 오버",
      restart: "재시작",
      menu: "메뉴",
      settings: "설정",
      sound: "사운드",
      fullscreen: "전체 화면",
      language: "언어"
    },
    pl: {
      loading: "Ładowanie",
      score: "Wynik",
      best_score: "Najlepszy Wynik",
      share: "Zdobyłem punkty",
      play: "Graj",
      game_over: "Koniec Gry",
      restart: "Restart",
      menu: "Menu",
      settings: "Ustawienia",
      sound: "Dźwięk",
      fullscreen: "Pełny Ekran",
      language: "Język"
    },
    tr: {
      loading: "Yükleniyor",
      score: "Puan",
      best_score: "En İyi Puan",
      share: "Gol attım",
      play: "Oyna",
      game_over: "Oyun Bitti",
      restart: "Yeniden Başla",
      menu: "Menü",
      settings: "Ayarlar",
      sound: "Ses",
      fullscreen: "Tam Ekran",
      language: "Dil"
    },
    uk: {
      loading: "Завантаження",
      score: "Рахунок",
      best_score: "Найкращий Результат",
      share: "Я забив",
      play: "Грати",
      game_over: "Гра Закінчена",
      restart: "Перезапуск",
      menu: "Меню",
      settings: "Налаштування",
      sound: "Звук",
      fullscreen: "Повний Екран",
      language: "Мова"
    }
  };
  
  public currentLanguage$ = this.currentLanguage.asObservable();
  
  constructor() {
    this.loadLanguage();
  }
  
  public translate(key: string): string {
    const currentLang = this.currentLanguage.value;
    if (this.languages[currentLang] && this.languages[currentLang][key]) {
      return this.languages[currentLang][key];
    }
    
    // Fallback to English if translation not found
    if (this.languages['en'] && this.languages['en'][key]) {
      return this.languages['en'][key];
    }
    
    return key; // Return key if no translation found
  }
  
  public setLanguage(language: string): void {
    if (this.availableLanguages.includes(language)) {
      this.currentLanguage.next(language);
      this.saveLanguage();
    }
  }
  
  public getCurrentLanguage(): string {
    return this.currentLanguage.value;
  }
  
  public getAvailableLanguages(): string[] {
    return [...this.availableLanguages];
  }
  
  public nextLanguage(): void {
    const currentIndex = this.availableLanguages.indexOf(this.currentLanguage.value);
    const nextIndex = (currentIndex + 1) % this.availableLanguages.length;
    this.setLanguage(this.availableLanguages[nextIndex]);
  }
  
  public previousLanguage(): void {
    const currentIndex = this.availableLanguages.indexOf(this.currentLanguage.value);
    const prevIndex = currentIndex === 0 ? this.availableLanguages.length - 1 : currentIndex - 1;
    this.setLanguage(this.availableLanguages[prevIndex]);
  }
  
  public isLanguageAvailable(language: string): boolean {
    return this.availableLanguages.includes(language);
  }
  
  public detectBrowserLanguage(): string {
    const nav = window.navigator;
    const browserLanguagePropertyKeys = ['language', 'browserLanguage', 'systemLanguage', 'userLanguage'];
    
    if (Array.isArray(nav.languages)) {
      for (let i = 0; i < nav.languages.length; i++) {
        const language = nav.languages[i];
        if (language && language.length) {
          const normalizedLang = this.normalizeLanguageCode(language);
          if (this.isLanguageAvailable(normalizedLang)) {
            return normalizedLang;
          }
        }
      }
    }
    
    for (let i = 0; i < browserLanguagePropertyKeys.length; i++) {
      const language = (nav as any)[browserLanguagePropertyKeys[i]];
      if (language && language.length) {
        const normalizedLang = this.normalizeLanguageCode(language);
        if (this.isLanguageAvailable(normalizedLang)) {
          return normalizedLang;
        }
      }
    }
    
    return 'en'; // Default to English
  }
  
  private normalizeLanguageCode(languageCode: string): string {
    // Handle special cases
    if (languageCode === "pt-BR" || languageCode === "pt-PT") {
      return "pt";
    }
    if (languageCode === "zh-CN") {
      return "cn";
    }
    
    // Extract language code (first 2 characters)
    return languageCode.length > 2 ? languageCode.slice(0, 2) : languageCode;
  }
  
  private saveLanguage(): void {
    localStorage.setItem(this.LOCAL_STORAGE_KEY, this.currentLanguage.value);
  }
  
  private loadLanguage(): void {
    const saved = localStorage.getItem(this.LOCAL_STORAGE_KEY);
    if (saved && this.isLanguageAvailable(saved)) {
      this.currentLanguage.next(saved);
    } else {
      const browserLang = this.detectBrowserLanguage();
      this.currentLanguage.next(browserLang);
    }
  }
  
  public addLanguage(languageCode: string, translations: { [key: string]: string }): void {
    this.languages[languageCode] = translations;
    if (!this.availableLanguages.includes(languageCode)) {
      this.availableLanguages.push(languageCode);
    }
  }
  
  public removeLanguage(languageCode: string): void {
    if (languageCode !== 'en') { // Don't remove English as it's the fallback
      delete this.languages[languageCode];
      this.availableLanguages = this.availableLanguages.filter(lang => lang !== languageCode);
      
      // Switch to English if current language is removed
      if (this.currentLanguage.value === languageCode) {
        this.setLanguage('en');
      }
    }
  }
  
  public getAllTranslations(): LanguageData {
    return { ...this.languages };
  }
  
  public getLanguageTranslations(languageCode: string): { [key: string]: string } | undefined {
    return this.languages[languageCode] ? { ...this.languages[languageCode] } : undefined;
  }
}
